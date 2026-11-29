import {
  AmbientLight, Box3, Color, DirectionalLight, DoubleSide, Mesh, MeshStandardMaterial,
  OrthographicCamera, Raycaster, Scene, Vector2, Vector3, WebGLRenderer
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import model from '../model/brain.glb';

const $ = id => document.getElementById(id);
const en = document.documentElement.lang === 'en';
const t = (fr,eng) => en ? eng : fr;
const stage = document.querySelector('.brain-stage');
const canvas = $('brain-canvas');
const inputs = [...document.querySelectorAll('[data-mesh]')];

async function start() {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  const scene = new Scene();
  const camera = new OrthographicCamera(-1,1,1,-1,0.01,2);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.minZoom = 0.65;
  controls.maxZoom = 3.2;
  const gltf = await new GLTFLoader().parseAsync(model.buffer, '');
  const root = gltf.scene;
  scene.add(root);
  const meshes = new Map();
  for (const input of inputs) {
    const mesh = root.getObjectByName(input.dataset.mesh);
    if (!mesh?.isMesh) throw new Error('Missing structure ' + input.dataset.mesh);
    mesh.material = new MeshStandardMaterial({ color: input.dataset.color, side: DoubleSide, roughness: 0.85 });
    mesh.geometry.computeVertexNormals();
    mesh.userData.label = input.nextElementSibling.textContent;
    meshes.set(mesh.name, mesh);
  }
  const center = new Box3().setFromObject(root).getCenter(new Vector3());
  controls.target.copy(center);
  camera.position.copy(center).add(new Vector3(-0.35,0.07,-0.09));
  controls.update();
  controls.saveState();
  scene.add(new AmbientLight(0xfff7ef, 1.25));
  const light = new DirectionalLight(0xfff2df, 2.4);
  light.position.set(-2,4,-1);
  const rim = new DirectionalLight(0xbbdcff, 1.65);
  rim.position.set(2,1,1);
  scene.add(light,rim);

  // A translucent second pass makes the selected deep structure visible through the surface.
  const ghost = new Mesh(undefined, new MeshStandardMaterial({ color: 0xffdd8a,
    transparent: true, opacity: 0.79, depthTest: false, depthWrite: false }));
  ghost.visible = false;
  ghost.renderOrder = 10;
  scene.add(ghost);
  const ray = new Raycaster();
  const pointer = new Vector2();
  let stack = [], layer = 0, timer, active, down, dragged = false;
  const render = () => renderer.render(scene,camera);
  function clearPick() {
    clearTimeout(timer);
    stack = [];
    if (active) active.material.emissive.set(0);
    active = null;
    ghost.visible = false;
    $('brain-label').hidden = true;
  }
  function highlight() {
    if (active) active.material.emissive.set(0);
    active = stack[layer];
    if (!active) { render(); return; }
    active.material.emissive.set(new Color(0x49321b));
    ghost.visible = layer > 0;
    if (ghost.visible) {
      ghost.geometry = active.geometry;
      ghost.matrixAutoUpdate = false;
      ghost.matrix.copy(active.matrixWorld);
      ghost.matrixWorldNeedsUpdate = true;
    }
    const label = $('brain-label');
    label.textContent = active.userData.label + (stack.length > 1 ? ` · ${layer + 1}/${stack.length}` : '');
    label.hidden = false;
    render();
  }
  function cycle() {
    layer = (layer + 1) % stack.length;
    highlight();
    timer = setTimeout(cycle, 5000);
  }
  function pick(x,y,allowCycle) {
    clearPick();
    const box = canvas.getBoundingClientRect();
    pointer.set(2*(x-box.left)/box.width-1, 1-2*(y-box.top)/box.height);
    ray.setFromCamera(pointer,camera);
    const visible = [...meshes.values()].filter(mesh => mesh.visible);
    stack = [...new Set(ray.intersectObjects(visible,false).map(hit=>hit.object))];
    layer = 0;
    highlight();
    if (allowCycle && stack.length > 1) timer = setTimeout(cycle, 5000);
  }
  function invalidate() { clearPick(); render(); }
  controls.addEventListener('change',invalidate);
  function visibility() {
    for (const input of inputs) meshes.get(input.dataset.mesh).visible = input.checked;
    const empty = inputs.every(input=>!input.checked);
    $('brain-status').textContent = empty ? t('Aucune structure visible.','All structures are hidden.') : '';
    $('brain-status').hidden = !empty;
    invalidate();
  }
  for (const input of inputs) input.onchange = visibility;
  for (const [id,value] of [['show-all',true],['hide-all',false]]) $(id).onclick = () => {
    for (const input of inputs) input.checked = value;
    visibility();
  };
  function zoom(factor) {
    camera.zoom = Math.min(controls.maxZoom,Math.max(controls.minZoom,camera.zoom*factor));
    camera.updateProjectionMatrix(); invalidate();
  }
  $('zoom-in').onclick = () => zoom(1.2);
  $('zoom-out').onclick = () => zoom(1/1.2);
  $('brain-reset').onclick = () => { controls.reset(); invalidate(); };

  canvas.addEventListener('pointermove', event => {
    if (down) {
      if (Math.hypot(event.clientX-down.x,event.clientY-down.y)>3) dragged=true;
      return;
    }
    if (event.pointerType !== 'touch') pick(event.clientX,event.clientY,true);
  });
  canvas.addEventListener('contextmenu', event => event.preventDefault());
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || down || (event.button !== 0 && event.button !== 2)) { dragged=true; return; }
    down = { x:event.clientX, y:event.clientY, mesh:active, button:event.button };
    dragged=false;
    clearTimeout(timer);
  });
  canvas.addEventListener('pointerup', event => {
    if (!down || !event.isPrimary) return;
    const { mesh:target, button } = down;
    down=null;
    if (dragged || event.button !== button) return;
    if (!target) pick(event.clientX,event.clientY,false);
    const mesh = target || active;
    if (mesh?.visible && button === 2) {
      inputs.find(input => input.dataset.mesh === mesh.name).checked = false;
      visibility();
      pick(event.clientX,event.clientY,true);
      return;
    }
    if (mesh?.visible) location.hash='anatomy-'+mesh.name;
    invalidate();
  });
  canvas.addEventListener('pointercancel', () => { down=null; invalidate(); });
  canvas.addEventListener('pointerleave', invalidate);
  window.addEventListener('blur',invalidate);
  window.addEventListener('scroll',invalidate,{passive:true});
  document.addEventListener('visibilitychange',invalidate);
  window.addEventListener('hashchange',invalidate);
  new ResizeObserver(() => {
    const w=stage.clientWidth,h=stage.clientHeight;
    if (!w || !h) return;
    const extent=Math.max(0.099,0.108*h/w);
    camera.left=-extent*w/h; camera.right=extent*w/h;
    camera.top=extent; camera.bottom=-extent;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
    invalidate();
  }).observe(stage);
  visibility();
}
start().catch(error => {
  console.error(error);
  $('brain-status').textContent=t('Vue 3D indisponible. Les structures et leurs leçons restent accessibles dans la liste.',
    '3D view unavailable. Open any structure and its lessons from the list.');
  document.querySelectorAll('.brain-tools button,.visibility button,[data-mesh]').forEach(el=>el.disabled=true);
});
