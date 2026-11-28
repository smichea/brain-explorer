"""Convert the original Brainder PLY archives to the bundled glTF model.

Usage: python scripts/prepare-model.py DIRECTORY_WITH_EXTRACTED_ARCHIVES
Requires numpy, trimesh and fast-simplification. See model/NOTICE.md.
"""
from pathlib import Path
import sys

import numpy as np
import trimesh
import fast_simplification

source = Path(sys.argv[1])
scene = trimesh.Scene()
cortex = {
    "frontal": "caudalmiddlefrontal frontalpole lateralorbitofrontal medialorbitofrontal paracentral parsopercularis parsorbitalis parstriangularis precentral rostralmiddlefrontal superiorfrontal",
    "parietal": "inferiorparietal postcentral precuneus superiorparietal supramarginal",
    "temporal": "bankssts entorhinal fusiform inferiortemporal middletemporal parahippocampal superiortemporal temporalpole transversetemporal",
    "occipital": "cuneus lateraloccipital lingual pericalcarine",
    "insula": "insula",
    "cingulate": "caudalanteriorcingulate isthmuscingulate posteriorcingulate rostralanteriorcingulate",
}
deep = {
    "hippocampus": "Hippocampus", "amygdala": "Amygdala", "thalamus": "Thalamus-Proper",
    "caudate": "Caudate", "putamen": "Putamen", "cerebellum": "Cerebellum-Cortex",
}

def add(name, paths):
    meshes = [trimesh.load_mesh(path, process=False) for path in paths]
    mesh = trimesh.util.concatenate(meshes)
    vertices, indices = np.unique(mesh.vertices, axis=0, return_inverse=True)
    faces = indices.reshape(-1)[mesh.faces]
    vertices, faces = fast_simplification.simplify(
        vertices, faces, target_count=max(180, len(faces) // 7)
    )
    # FreeSurfer RAS mm to glTF metres, Y superior and -Z anterior.
    xyz = vertices[:, [0, 2, 1]].copy() / 1000
    xyz[:, 2] *= -1
    mesh = trimesh.Trimesh(vertices=xyz, faces=faces, process=False)
    scene.add_geometry(mesh, node_name=name, geom_name=name)

for side, hemi, label in [('L', 'lh', 'Left'), ('R', 'rh', 'Right')]:
    for key, parcels in cortex.items():
        add(key + '-' + side, [source / 'pial_DK_ply' / f'{hemi}.pial.DK.{p}.ply' for p in parcels.split()])
    for key, structure in deep.items():
        add(key + '-' + side, [source / 'subcortical_ply' / f'{label}-{structure}.ply'])
add('brainstem', [source / 'subcortical_ply' / 'Brain-Stem.ply'])
scene.export(Path(__file__).resolve().parents[1] / 'model' / 'brain.glb')
print(f'{len(scene.geometry)} meshes, {sum(len(m.faces) for m in scene.geometry.values())} triangles')
