"""Rebuild the local heavy-atom models. Requires RDKit for calculated conformers."""
import json
from pathlib import Path
from time import sleep
from urllib.request import urlopen

DEST = Path(__file__).resolve().parents[1] / 'model' / 'molecules'
CIDS = {'glutamate':33032, 'gaba':119, 'glycine':750, 'acetylcholine':187,
        'dopamine':681, 'noradrenaline':439260, 'adrenaline':5816, 'serotonine':5202,
        'histamine':774, 'atp':5957, 'adenosine':60961, 'd-serine':71077,
        'anandamide':5281969, 'deux-ag':5282280, 'enkephaline':443363, 'no':145068,
        'ocytocine':439302, 'vasopressine':644077, 'substance-p':36511}

def record(cid, endpoint):
    with urlopen(f'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/{cid}/{endpoint}', timeout=30) as stream:
        return json.load(stream)

def pubchem(cid):
    mol = record(cid, 'record/JSON?record_type=3d')['PC_Compounds'][0]
    coords = mol['coords'][0]
    conf = coords['conformers'][0]
    elements = dict(zip(mol['atoms']['aid'], mol['atoms']['element']))
    atoms, indices = [], {}
    for j, ident in enumerate(coords['aid']):
        if elements[ident] != 1:
            indices[ident] = len(atoms)
            atoms.append([elements[ident], *[conf[k][j] for k in 'xyz']])
    b = mol['bonds']
    bonds = [[indices[i], indices[j], order] for i,j,order in zip(b['aid1'], b['aid2'], b['order'])
             if i in indices and j in indices]
    return {'cid':cid, 'atoms':atoms, 'bonds':bonds}

def computed(cid):
    from rdkit import Chem
    from rdkit.Chem import AllChem
    smiles = record(cid, 'property/SMILES/JSON')['PropertyTable']['Properties'][0]['SMILES']
    mol = Chem.AddHs(Chem.MolFromSmiles(smiles))
    opts = AllChem.ETKDGv3()
    opts.randomSeed = 721
    opts.useRandomCoords = cid == 36511
    if AllChem.EmbedMolecule(mol, opts) != 0:
        raise ValueError(f'Embedding failed for {cid}')
    result = AllChem.MMFFOptimizeMolecule(mol, maxIters=1000)
    if result != 0:
        raise ValueError(f'MMFF optimisation failed for {cid}')
    mol = Chem.RemoveHs(mol)
    xyz = mol.GetConformer().GetPositions()
    atoms = [[a.GetAtomicNum(), *[round(x,4) for x in xyz[a.GetIdx()]]] for a in mol.GetAtoms()]
    bonds = [[b.GetBeginAtomIdx(), b.GetEndAtomIdx(), b.GetBondTypeAsDouble()] for b in mol.GetBonds()]
    return {'cid':cid, 'method':'ETKDGv3', 'atoms':atoms, 'bonds':bonds}

if __name__ == '__main__':
    import sys
    for name in sys.argv[1:] or CIDS:
        cid = CIDS[name]
        if name == 'no':
            model = {'cid':cid, 'method':'diatomic', 'atoms':[[7,-0.575,0,0],[8,0.575,0,0]], 'bonds':[[0,1,2]]}
        elif name in ('anandamide', 'deux-ag', 'enkephaline', 'ocytocine', 'vasopressine', 'substance-p'):
            model = computed(cid)
        else:
            model = pubchem(cid)
        DEST.mkdir(exist_ok=True, parents=True)
        (DEST / f'{name}.json').write_text(json.dumps(model, separators=(',',':'))+'\n')
        sleep(0.3)
