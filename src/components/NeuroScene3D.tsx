import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import {
  ANATOMY_INFO,
  type CameraPreset,
  type SceneVisualState,
  type StructureId,
} from '../data/slidesData';
import { buildNeuroRig } from '../three/neuroGeometry';

interface NeuroScene3DProps {
  sceneState: SceneVisualState;
  cameraPreset: CameraPreset;
  onStructureSelect?: (id: StructureId) => void;
  exploreMode: boolean;
}

interface TooltipState {
  id: StructureId;
  x: number;
  y: number;
}

const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _pointer = new THREE.Vector2();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function NeuroScene3D({
  sceneState,
  cameraPreset,
  onStructureSelect,
  exploreMode,
}: NeuroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneStateRef = useRef<SceneVisualState>(sceneState);
  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
    autoRotate: boolean;
  }>({
    pos: new THREE.Vector3(...cameraPreset.position),
    target: new THREE.Vector3(...cameraPreset.target),
    active: false,
    autoRotate: Boolean(cameraPreset.autoRotate),
  });
  const onSelectRef = useRef(onStructureSelect);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  onSelectRef.current = onStructureSelect;
  sceneStateRef.current = sceneState;

  // Update camera goal whenever slide/step preset changes
  useEffect(() => {
    cameraGoalRef.current = {
      pos: new THREE.Vector3(...cameraPreset.position),
      target: new THREE.Vector3(...cameraPreset.target),
      active: true,
      autoRotate: Boolean(cameraPreset.autoRotate),
    };
  }, [
    cameraPreset.position[0],
    cameraPreset.position[1],
    cameraPreset.position[2],
    cameraPreset.target[0],
    cameraPreset.target[1],
    cameraPreset.target[2],
    cameraPreset.autoRotate,
  ]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth || window.innerWidth, mount.clientHeight || window.innerHeight);
    renderer.setClearColor(0x050914, 1);

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050914);
    scene.fog = new THREE.FogExp2(0x050914, 0.042);

    // Zero-dependency procedural studio environment map for crisp physical materials
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      40,
      (mount.clientWidth || window.innerWidth) / (mount.clientHeight || window.innerHeight),
      0.1,
      100,
    );
    camera.position.set(...cameraPreset.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...cameraPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.minDistance = 1.9;
    controls.maxDistance = 15;
    controls.autoRotate = Boolean(cameraPreset.autoRotate) && !isSoftwareGl;
    controls.autoRotateSpeed = 0.65;
    controls.update();

    // Cancel scripted camera fly-to the instant the user interacts
    const handleControlStart = () => {
      cameraGoalRef.current.active = false;
      controls.autoRotate = false;
    };
    controls.addEventListener('start', handleControlStart);

    // Studio 3-point lighting with cool/warm color contrast
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.9);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xa855f7, 0.95);
    fillLight.position.set(-6, 1.5, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.35);
    rimLight.position.set(0, 3, -6);
    scene.add(rimLight);

    // Build procedural 3D human brain, brainstem, spinal cord, nuclei & tracts
    const rig = buildNeuroRig();
    scene.add(rig.root);

    // Subtle spatial reference grid beneath spinal cord
    const gridHelper = new THREE.GridHelper(16, 20, 0x1e3a5f, 0x0f1f3a);
    gridHelper.position.y = -5.25;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.28;
    scene.add(gridHelper);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for throttled hover tooltips + click inspect
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let hoveredId: StructureId | null = null;
    let lastRaycast = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycast < 45) return;
      lastRaycast = now;

      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(rig.interactiveMeshes, false);
      const hit = hits.find((h) => {
        let cur: THREE.Object3D | null = h.object;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return true;
      });

      if (hit && hit.object.userData.structureId) {
        const id = hit.object.userData.structureId as StructureId;
        hoveredId = id;
        renderer.domElement.style.cursor = 'pointer';
        setTooltip({ id, x: e.clientX, y: e.clientY });
      } else {
        if (hoveredId !== null) {
          hoveredId = null;
          renderer.domElement.style.cursor = 'grab';
          setTooltip(null);
        }
      }
    };

    const handlePointerLeave = () => {
      hoveredId = null;
      setTooltip(null);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(rig.interactiveMeshes, false);
      const hit = hits.find((h) => {
        let cur: THREE.Object3D | null = h.object;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return true;
      });
      if (hit && hit.object.userData.structureId && onSelectRef.current) {
        onSelectRef.current(hit.object.userData.structureId as StructureId);
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop with afterDraw pacing on software WebGL
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    const setTractVisible = (key: string, visible: boolean) => {
      const tract = rig.tracts[key];
      if (!tract) return;
      tract.meshes.forEach((m) => (m.visible = visible));
      tract.particles.visible = visible;
      tract.arrows.forEach((a) => (a.visible = visible && sceneStateRef.current.showImpulseArrows));
    };

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsed += dt;

      const st = sceneStateRef.current;

      // Apply layer visibility
      rig.motorCortexGroup.visible = st.showMotorCortex;
      rig.internalCapsuleGroup.visible = st.showInternalCapsule;
      rig.thalamusGroup.visible = st.showThalamus;
      rig.basalGangliaGroup.visible = st.showBasalGanglia;
      rig.substantiaNigraGroup.visible = st.showSubstantiaNigra;
      rig.redNucleusGroup.visible = st.showRedNucleus;
      rig.reticularGroup.visible = st.showReticular;
      rig.vestibularGroup.visible = st.showVestibular;
      rig.tectumGroup.visible = st.showTectum;
      rig.cerebellumGroup.visible = st.showCerebellum;
      rig.spinalCordGroup.visible = st.showSpinalCord;
      rig.lowerMotorGroup.visible = st.showLowerMotor;
      rig.neuralArcsGroup.visible = st.showNeuralArcs;
      rig.impulseArrowsGroup.visible = st.showImpulseArrows;

      setTractVisible('corticospinal_tract', st.showPyramidal);
      setTractVisible('corticobulbar_tract', st.showCorticobulbar);
      setTractVisible('rubrospinal_tract', st.showRubrospinal);
      setTractVisible('reticulospinal_tract', st.showReticulospinal);
      setTractVisible('vestibulospinal_tract', st.showVestibulospinal);
      setTractVisible('tectospinal_tract', st.showTectospinal);

      // Smoothly damp cortical shell opacity
      for (let i = 0; i < rig.cortexMaterials.length; i++) {
        const mat = rig.cortexMaterials[i];
        mat.opacity = THREE.MathUtils.damp(mat.opacity, st.brainOpacity, 4.5, dt);
      }

      // Highlight selected or hovered anatomical structure with gentle breathing glow
      const activeId = hoveredId || st.highlightStructure || null;
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.8);
      rig.baseEmissive.forEach((base, mat) => {
        let target = base;
        if (activeId && rig.highlightMaterials[activeId]?.includes(mat)) {
          target = base * 1.65 + 0.45 + pulse * 0.35;
        }
        mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, target, 6, dt);
      });

      // Animate glowing nerve impulse particles along active tracts
      rig.updateParticles(elapsed, st.impulseSpeed);

      // Smoothly fly camera to slide/step preset
      const goal = cameraGoalRef.current;
      if (goal.active) {
        _targetCamPos.copy(goal.pos);
        _targetLookAt.copy(goal.target);

        const lambda = isSoftwareGl ? 12 : 4.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, lambda, dt);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, lambda, dt);

        if (
          camera.position.distanceTo(_targetCamPos) < 0.03 &&
          controls.target.distanceTo(_targetLookAt) < 0.03
        ) {
          goal.active = false;
          controls.autoRotate = goal.autoRotate && !isSoftwareGl;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', handleControlStart);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      rig.disposables.forEach((d) => d.dispose());
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  const handleResetView = () => {
    cameraGoalRef.current = {
      pos: new THREE.Vector3(...cameraPreset.position),
      target: new THREE.Vector3(...cameraPreset.target),
      active: true,
      autoRotate: Boolean(cameraPreset.autoRotate),
    };
  };

  const tooltipInfo = tooltip ? ANATOMY_INFO[tooltip.id] : null;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#050914]">
      {/* Dedicated WebGL canvas container */}
      <div ref={mountRef} className="w-full h-full" aria-label="Interactive 3D human brain and spinal cord model" />

      {/* Fallback message only if WebGL fails */}
      {webglFailed && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#050914] text-slate-300 p-6 text-center">
          <div className="max-w-md neuro-panel rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-2">3D Viewport Unavailable</h3>
            <p className="text-sm text-slate-400">
              Hardware or software WebGL could not initialize in this browser. All slide diagrams, notes, and quiz features remain fully interactive.
            </p>
          </div>
        </div>
      )}

      {/* Subtle edge vignette so foreground copy always passes contrast */}
      <div
        className={`pointer-events-none fixed inset-0 transition-opacity duration-500 ${
          exploreMode ? 'opacity-20' : 'opacity-100'
        } neuro-vignette`}
      />

      {/* Discreet 3D controls helper in bottom-right */}
      <div className="fixed bottom-20 right-5 z-20 hidden sm:flex items-center gap-2 pointer-events-auto">
        <span className="text-[11px] text-slate-400/90 tracking-wide">
          Drag to rotate · Scroll to zoom · Hover structures
        </span>
        <button
          type="button"
          onClick={handleResetView}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-slate-200 bg-slate-900/80 border border-slate-700/70 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors cursor-pointer"
          title="Reset 3D camera angle"
        >
          <RotateCcw className="w-3 h-3" />
          Reset view
        </button>
      </div>

      {/* Live 3D Anatomy Tooltip */}
      {tooltipInfo && tooltip && (
        <div
          className="fixed z-50 pointer-events-none max-w-[260px] neuro-panel rounded-xl px-3.5 py-2.5 transition-opacity duration-150"
          style={{
            left: Math.min(tooltip.x + 16, window.innerWidth - 280),
            top: Math.min(tooltip.y + 16, window.innerHeight - 130),
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: tooltipInfo.color }}
            />
            <span className="text-xs font-semibold text-white">{tooltipInfo.name}</span>
          </div>
          <p className="text-[11px] text-slate-300/90 leading-relaxed mb-1">
            {tooltipInfo.shortRole}
          </p>
          <span className="text-[10px] font-medium text-cyan-300/80">
            {tooltipInfo.system}
          </span>
        </div>
      )}
    </div>
  );
}
