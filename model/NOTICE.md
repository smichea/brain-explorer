# Brain for Blender

The anatomical surfaces in [brain.glb](brain.glb) are adapted from **Brain for Blender**, by Anderson M. Winkler. The original reconstruction used twelve human T1-weighted MRI acquisitions and FreeSurfer. [Original model, acquisition details and attribution](https://brainder.org/research/brain-for-blender/)

The model and these adapted meshes are licensed under [Creative Commons Attribution-ShareAlike 3.0 Unported](https://creativecommons.org/licenses/by-sa/3.0/). The original Brain Explorer application code has its own AGPL licence.

Brain Explorer groups the Desikan–Killiany pial parcels into cortical regions, omits unlabelled parcels, selects deep structures, simplifies the surfaces and converts the original coordinates to glTF. Both hemispheres retain their own geometry. Display colours and pedagogical rankings were added by Brain Explorer.

To regenerate the GLB, extract the [pial DK PLY archive](https://s3.us-east-2.amazonaws.com/brainder/software/brain4blender/smallfiles/pial_DK_ply.tar.bz2) and the [subcortical PLY archive](https://s3.us-east-2.amazonaws.com/brainder/software/brain4blender/smallfiles/subcortical_ply.tar.bz2) into one directory. Run `python scripts/prepare-model.py DIRECTORY` with NumPy, trimesh and fast-simplification. The website build uses the checked-in GLB.
