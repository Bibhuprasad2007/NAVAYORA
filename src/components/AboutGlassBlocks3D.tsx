import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  createAnalyticsPanelTexture,
  createBrowserWebsiteTexture,
  createCodeBadgeTexture,
  createCodeEditorTexture,
  createComponentCardTexture,
  createDesignWireframeTexture,
  createGlowHaloTexture,
  createMobilePreviewTexture,
  createSoftSheenTexture,
} from '../utils/workspaceTextures';
import { computeWorkspaceFraming, lerpVec3 } from '../utils/workspaceLayout';
import { useTheme } from '../context/ThemeContext';

type AccentTheme = 'purple' | 'blue' | 'cyan' | 'violet';

interface PanelConfig {
  id: string;
  size: [number, number, number];
  bevel: number;
  portraitPos: [number, number, number];
  landscapePos: [number, number, number];
  rotation: [number, number, number];
  enterOffset: [number, number, number];
  enterRotation: [number, number, number];
  delay: number;
  floatSpeed: number;
  floatAmp: number;
  floatPhase: number;
  rotAmpY: number;
  rotAmpX: number;
  accent: AccentTheme;
  screenInset: number;
}

interface GlassBlockConfig {
  id: string;
  size: [number, number, number];
  portraitPos: [number, number, number];
  landscapePos: [number, number, number];
  rotation: [number, number, number];
  enterOffset: [number, number, number];
  delay: number;
  floatSpeed: number;
  floatAmp: number;
  floatPhase: number;
  accent: AccentTheme;
}

interface FloatingAccentConfig {
  id: string;
  shape: 'cube' | 'sphere' | 'ring';
  size: number;
  portraitPos: [number, number, number];
  landscapePos: [number, number, number];
  rotation: [number, number, number];
  enterOffset: [number, number, number];
  delay: number;
  floatSpeed: number;
  floatAmp: number;
  floatPhase: number;
  accent: AccentTheme;
}

const WORKSPACE_PANELS: PanelConfig[] = [
  {
    id: 'browser-main',
    size: [2.38, 1.48, 0.11],
    bevel: 0.028,
    portraitPos: [-0.04, 0.24, 0.24],
    landscapePos: [-0.04, 0.18, 0.22],
    rotation: [0.03, -0.09, 0.008],
    enterOffset: [0.0, 0.48, -0.95],
    enterRotation: [0.16, -0.28, -0.05],
    delay: 0.0,
    floatSpeed: 0.76,
    floatAmp: 0.056,
    floatPhase: 0.2,
    rotAmpY: 0.065,
    rotAmpX: 0.032,
    accent: 'cyan',
    screenInset: 0.075,
  },
  {
    id: 'design-wireframe',
    size: [1.44, 1.00, 0.088],
    bevel: 0.024,
    portraitPos: [-0.78, 1.52, -0.06],
    landscapePos: [-1.70, 0.88, -0.06],
    rotation: [0.07, 0.22, -0.02],
    enterOffset: [-0.45, 0.52, -0.65],
    enterRotation: [0.18, 0.36, -0.08],
    delay: 0.06,
    floatSpeed: 0.92,
    floatAmp: 0.062,
    floatPhase: 1.1,
    rotAmpY: 0.045,
    rotAmpX: 0.026,
    accent: 'violet',
    screenInset: 0.06,
  },
  {
    id: 'analytics-panel',
    size: [1.34, 1.16, 0.088],
    bevel: 0.024,
    portraitPos: [0.82, 1.48, -0.04],
    landscapePos: [1.72, 0.86, -0.04],
    rotation: [0.06, -0.24, 0.02],
    enterOffset: [0.45, 0.52, -0.65],
    enterRotation: [0.18, -0.36, 0.06],
    delay: 0.1,
    floatSpeed: 0.84,
    floatAmp: 0.064,
    floatPhase: 2.3,
    rotAmpY: 0.042,
    rotAmpX: 0.025,
    accent: 'blue',
    screenInset: 0.06,
  },
  {
    id: 'code-editor',
    size: [1.82, 1.16, 0.096],
    bevel: 0.026,
    portraitPos: [-0.46, -1.24, 0.50],
    landscapePos: [-1.16, -0.82, 0.50],
    rotation: [-0.05, 0.19, 0.015],
    enterOffset: [-0.48, -0.45, 0.55],
    enterRotation: [-0.18, 0.36, -0.08],
    delay: 0.14,
    floatSpeed: 0.9,
    floatAmp: 0.064,
    floatPhase: 1.6,
    rotAmpY: 0.044,
    rotAmpX: 0.024,
    accent: 'purple',
    screenInset: 0.065,
  },
  {
    id: 'component-card',
    size: [1.26, 1.06, 0.086],
    bevel: 0.024,
    portraitPos: [0.88, -1.36, 0.42],
    landscapePos: [1.22, -0.84, 0.44],
    rotation: [-0.04, -0.2, 0.02],
    enterOffset: [0.45, -0.45, 0.55],
    enterRotation: [-0.16, -0.34, 0.08],
    delay: 0.18,
    floatSpeed: 0.98,
    floatAmp: 0.06,
    floatPhase: 3.5,
    rotAmpY: 0.04,
    rotAmpX: 0.022,
    accent: 'cyan',
    screenInset: 0.058,
  },
  {
    id: 'mobile-preview',
    size: [0.70, 1.34, 0.078],
    bevel: 0.022,
    portraitPos: [1.24, -0.06, 0.34],
    landscapePos: [2.18, -0.06, 0.30],
    rotation: [0.02, -0.30, -0.03],
    enterOffset: [0.52, 0.25, 0.45],
    enterRotation: [0.14, -0.42, -0.1],
    delay: 0.2,
    floatSpeed: 0.8,
    floatAmp: 0.062,
    floatPhase: 4.5,
    rotAmpY: 0.052,
    rotAmpX: 0.026,
    accent: 'blue',
    screenInset: 0.048,
  },
  {
    id: 'code-badge',
    size: [1.02, 0.54, 0.072],
    bevel: 0.02,
    portraitPos: [-1.12, -0.26, 0.44],
    landscapePos: [-1.98, -0.08, 0.38],
    rotation: [0.04, 0.26, -0.02],
    enterOffset: [-0.48, 0.22, 0.45],
    enterRotation: [0.14, 0.38, -0.08],
    delay: 0.16,
    floatSpeed: 1.08,
    floatAmp: 0.072,
    floatPhase: 5.2,
    rotAmpY: 0.048,
    rotAmpX: 0.028,
    accent: 'purple',
    screenInset: 0.045,
  },
];

const GLASS_SLABS: GlassBlockConfig[] = [
  {
    id: 'slab-left',
    size: [1.18, 1.85, 0.14],
    portraitPos: [-0.95, 0.52, -0.45],
    landscapePos: [-1.45, 0.28, -0.45],
    rotation: [0.05, 0.18, -0.04],
    enterOffset: [-0.9, 0.5, -0.6],
    delay: 0.04,
    floatSpeed: 0.55,
    floatAmp: 0.04,
    floatPhase: 0.4,
    accent: 'violet',
  },
  {
    id: 'slab-right',
    size: [1.15, 1.75, 0.14],
    portraitPos: [0.92, 0.38, -0.48],
    landscapePos: [1.45, 0.22, -0.48],
    rotation: [-0.04, -0.18, 0.04],
    enterOffset: [0.9, 0.4, -0.6],
    delay: 0.06,
    floatSpeed: 0.6,
    floatAmp: 0.04,
    floatPhase: 2.0,
    accent: 'blue',
  },
  {
    id: 'slab-lower',
    size: [2.1, 0.85, 0.12],
    portraitPos: [0.05, -0.82, -0.35],
    landscapePos: [0.05, -0.58, -0.35],
    rotation: [-0.06, 0.04, 0.02],
    enterOffset: [0.0, -0.75, -0.5],
    delay: 0.1,
    floatSpeed: 0.5,
    floatAmp: 0.036,
    floatPhase: 3.7,
    accent: 'cyan',
  },
];

const FLOATING_ACCENTS: FloatingAccentConfig[] = [
  {
    id: 'node-left-top',
    shape: 'cube',
    size: 0.22,
    portraitPos: [-1.52, 0.68, 0.16],
    landscapePos: [-2.36, 0.44, 0.16],
    rotation: [0.4, 0.6, 0.2],
    enterOffset: [-0.8, 0.4, -0.4],
    delay: 0.14,
    floatSpeed: 1.15,
    floatAmp: 0.09,
    floatPhase: 0.8,
    accent: 'purple',
  },
  {
    id: 'node-top-center',
    shape: 'ring',
    size: 0.20,
    portraitPos: [0.02, 1.98, 0.12],
    landscapePos: [0.02, 1.24, 0.12],
    rotation: [0.55, 0.35, 0.15],
    enterOffset: [0.0, 0.75, -0.5],
    delay: 0.22,
    floatSpeed: 0.96,
    floatAmp: 0.08,
    floatPhase: 2.1,
    accent: 'cyan',
  },
  {
    id: 'node-bottom-center',
    shape: 'sphere',
    size: 0.14,
    portraitPos: [0.16, -1.96, 0.44],
    landscapePos: [0.06, -1.22, 0.44],
    rotation: [0, 0, 0],
    enterOffset: [0.0, -0.75, 0.5],
    delay: 0.28,
    floatSpeed: 1.22,
    floatAmp: 0.075,
    floatPhase: 3.4,
    accent: 'blue',
  },
  {
    id: 'node-right-top',
    shape: 'cube',
    size: 0.20,
    portraitPos: [1.54, 0.74, 0.10],
    landscapePos: [2.40, 0.46, 0.10],
    rotation: [0.35, -0.5, 0.25],
    enterOffset: [0.8, 0.75, -0.4],
    delay: 0.3,
    floatSpeed: 1.06,
    floatAmp: 0.085,
    floatPhase: 4.4,
    accent: 'cyan',
  },
  {
    id: 'node-right-bottom',
    shape: 'ring',
    size: 0.17,
    portraitPos: [1.48, -0.96, 0.28],
    landscapePos: [2.14, -0.92, 0.28],
    rotation: [0.4, -0.4, 0.2],
    enterOffset: [0.7, -0.6, 0.4],
    delay: 0.26,
    floatSpeed: 1.0,
    floatAmp: 0.08,
    floatPhase: 1.8,
    accent: 'violet',
  },
];

const ACCENT_HEX: Record<AccentTheme, { edge: number; emissive: number; sheen: number }> = {
  purple: { edge: 0x8b5cf6, emissive: 0x8b5cf6, sheen: 0xa78bfa },
  blue: { edge: 0x3b82f6, emissive: 0x3b82f6, sheen: 0x60a5fa },
  cyan: { edge: 0x22d3ee, emissive: 0x22d3ee, sheen: 0x67e8f9 },
  violet: { edge: 0x6d28d9, emissive: 0x7c3aed, sheen: 0xa855f7 },
};

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  const probeCanvas = document.createElement('canvas');
  try {
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const rendererStr = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? '');
      if (/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr)) {
        return true;
      }
    }
    return false;
  } finally {
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

function createArchitecturalGridGeometry(): THREE.BufferGeometry {
  const cols = 10;
  const rows = 8;
  const width = 6.0;
  const height = 5.4;
  const positions: number[] = [];

  for (let i = 0; i <= cols; i++) {
    const x = -width / 2 + (i / cols) * width;
    positions.push(x, -height / 2, 0, x, height / 2, 0);
  }
  for (let j = 0; j <= rows; j++) {
    const y = -height / 2 + (j / rows) * height;
    positions.push(-width / 2, y, 0, width / 2, y, 0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geo;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function AboutGlassBlocks3D() {
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const threeRefs = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    hemiLight: THREE.HemisphereLight;
    gridMat: THREE.LineBasicMaterial;
    haloMats: THREE.MeshBasicMaterial[];
  } | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    const initialLight = themeRef.current === 'light';

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    const maxAniso = isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    if (!isSoftwareGl) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    const initialBgHex = initialLight ? 0xe9effa : 0x070812;
    renderer.setClearColor(initialBgHex, 1);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    mount.appendChild(canvas);

    // Scene & Studio Environment
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialBgHex);
    scene.fog = new THREE.FogExp2(initialBgHex, initialLight ? 0.01 : 0.014);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    scene.environment = envRT.texture;
    scene.environmentIntensity = initialLight ? 0.85 : 0.72;

    // Responsive Framing State
    const initWidth = Math.max(container.clientWidth, 300);
    const initHeight = Math.max(container.clientHeight, 340);
    const camera = new THREE.PerspectiveCamera(38, initWidth / initHeight, 0.1, 40);
    let baseCamX = 0.0;
    let baseCamY = 0.02;
    let baseCamZ = 7.2;
    let landscapeFactor = 0.0;

    const updateCameraFraming = (w: number, h: number) => {
      const framing = computeWorkspaceFraming(w, h, camera.fov);
      camera.aspect = framing.aspect;
      baseCamZ = framing.cameraZ;
      baseCamX = 0.0;
      baseCamY = 0.02;
      landscapeFactor = framing.landscapeFactor;
      camera.position.set(baseCamX, baseCamY, baseCamZ);
      camera.lookAt(0.0, 0.0, 0.0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateCameraFraming(initWidth, initHeight);

    // Vibrant Studio Lighting — Purple (#8B5CF6), Electric Blue (#3B82F6), Deep Violet (#6D28D9), Cyan (#22D3EE)
    const hemiLight = new THREE.HemisphereLight(
      initialLight ? 0xffffff : 0x6d5ce7,
      initialLight ? 0xcbd5e1 : 0x070a18,
      initialLight ? 1.35 : 0.92
    );
    scene.add(hemiLight);

    const purpleKeyLight = new THREE.DirectionalLight(0x8b5cf6, 3.8);
    purpleKeyLight.position.set(-5.5, 2.4, 3.2);
    if (!isSoftwareGl) {
      purpleKeyLight.castShadow = true;
      purpleKeyLight.shadow.mapSize.set(1024, 1024);
      purpleKeyLight.shadow.camera.near = 1;
      purpleKeyLight.shadow.camera.far = 16;
      purpleKeyLight.shadow.camera.left = -4.5;
      purpleKeyLight.shadow.camera.right = 4.5;
      purpleKeyLight.shadow.camera.top = 4.5;
      purpleKeyLight.shadow.camera.bottom = -4.5;
      purpleKeyLight.shadow.bias = -0.0005;
    }
    scene.add(purpleKeyLight);

    const blueKeyLight = new THREE.DirectionalLight(0x3b82f6, 4.0);
    blueKeyLight.position.set(5.5, 2.2, 3.2);
    if (!isSoftwareGl) {
      blueKeyLight.castShadow = true;
      blueKeyLight.shadow.mapSize.set(1024, 1024);
      blueKeyLight.shadow.camera.near = 1;
      blueKeyLight.shadow.camera.far = 16;
      blueKeyLight.shadow.camera.left = -4.5;
      blueKeyLight.shadow.camera.right = 4.5;
      blueKeyLight.shadow.camera.top = 4.5;
      blueKeyLight.shadow.camera.bottom = -4.5;
      blueKeyLight.shadow.bias = -0.0005;
    }
    scene.add(blueKeyLight);

    const purpleRimLight = new THREE.PointLight(0x8b5cf6, 18, 16, 1.2);
    purpleRimLight.position.set(-3.4, 0.8, 1.8);
    scene.add(purpleRimLight);

    const blueRimLight = new THREE.PointLight(0x3b82f6, 18, 16, 1.2);
    blueRimLight.position.set(3.4, -0.4, 1.8);
    scene.add(blueRimLight);

    const cyanAccentLight = new THREE.PointLight(0x22d3ee, 14, 15, 1.25);
    cyanAccentLight.position.set(0.2, 1.4, 2.4);
    scene.add(cyanAccentLight);

    // High-DPI Vibrant Workspace UI Textures
    const textures: Record<string, THREE.CanvasTexture> = {
      'browser-main': createBrowserWebsiteTexture(maxAniso),
      'design-wireframe': createDesignWireframeTexture(maxAniso),
      'analytics-panel': createAnalyticsPanelTexture(maxAniso),
      'code-editor': createCodeEditorTexture(maxAniso),
      'component-card': createComponentCardTexture(maxAniso),
      'mobile-preview': createMobilePreviewTexture(maxAniso),
      'code-badge': createCodeBadgeTexture(maxAniso),
    };

    const haloTextures = [
      createGlowHaloTexture('rgba(139, 92, 246, 0.78)', 'rgba(109, 40, 217, 0.34)'),
      createGlowHaloTexture('rgba(59, 130, 246, 0.78)', 'rgba(34, 211, 238, 0.30)'),
      createGlowHaloTexture('rgba(34, 211, 238, 0.68)', 'rgba(59, 130, 246, 0.24)'),
    ];

    // Glossy Dark Glass Chassis & Glowing Neon Edge Rim Materials
    const chassisMaterials: Record<AccentTheme, THREE.MeshPhysicalMaterial> = {
      purple: new THREE.MeshPhysicalMaterial({
        color: 0x111226,
        metalness: 0.38,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        reflectivity: 1.0,
        ior: 1.54,
        sheen: 1.0,
        sheenRoughness: 0.18,
        sheenColor: new THREE.Color(ACCENT_HEX.purple.sheen),
        emissive: new THREE.Color(0x3b187a),
        emissiveIntensity: 0.28,
        envMapIntensity: 1.45,
        transparent: true,
        opacity: 0.94,
      }),
      blue: new THREE.MeshPhysicalMaterial({
        color: 0x0d152a,
        metalness: 0.38,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        reflectivity: 1.0,
        ior: 1.54,
        sheen: 1.0,
        sheenRoughness: 0.18,
        sheenColor: new THREE.Color(ACCENT_HEX.blue.sheen),
        emissive: new THREE.Color(0x16397d),
        emissiveIntensity: 0.28,
        envMapIntensity: 1.45,
        transparent: true,
        opacity: 0.94,
      }),
      cyan: new THREE.MeshPhysicalMaterial({
        color: 0x0c1829,
        metalness: 0.40,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 1.0,
        ior: 1.54,
        sheen: 1.0,
        sheenRoughness: 0.16,
        sheenColor: new THREE.Color(ACCENT_HEX.cyan.sheen),
        emissive: new THREE.Color(0x0c4a6e),
        emissiveIntensity: 0.30,
        envMapIntensity: 1.55,
        transparent: true,
        opacity: 0.94,
      }),
      violet: new THREE.MeshPhysicalMaterial({
        color: 0x131029,
        metalness: 0.38,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        reflectivity: 1.0,
        ior: 1.54,
        sheen: 1.0,
        sheenRoughness: 0.18,
        sheenColor: new THREE.Color(ACCENT_HEX.violet.sheen),
        emissive: new THREE.Color(0x4c1d95),
        emissiveIntensity: 0.30,
        envMapIntensity: 1.45,
        transparent: true,
        opacity: 0.94,
      }),
    };

    const rimMaterials: Record<AccentTheme, THREE.MeshStandardMaterial> = {
      purple: new THREE.MeshStandardMaterial({
        color: ACCENT_HEX.purple.edge,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.92,
        roughness: 0.26,
        metalness: 0.52,
      }),
      blue: new THREE.MeshStandardMaterial({
        color: ACCENT_HEX.blue.edge,
        emissive: 0x2563eb,
        emissiveIntensity: 0.95,
        roughness: 0.26,
        metalness: 0.52,
      }),
      cyan: new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        emissive: 0x0891b2,
        emissiveIntensity: 0.82,
        roughness: 0.22,
        metalness: 0.48,
      }),
      violet: new THREE.MeshStandardMaterial({
        color: ACCENT_HEX.violet.edge,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.94,
        roughness: 0.26,
        metalness: 0.52,
      }),
    };

    // Root Workspace Group
    const workspaceRoot = new THREE.Group();
    scene.add(workspaceRoot);

    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];

    // Volumetric Studio Light Halos behind Workspace
    const haloGeo = new THREE.PlaneGeometry(4.4, 4.4);
    disposableGeos.push(haloGeo);
    const haloSpecs = [
      { pos: [-1.4, 0.85, -1.55] as const, scale: 1.05, tex: haloTextures[0], opacity: initialLight ? 0.28 : 0.64 },
      { pos: [1.45, -0.45, -1.55] as const, scale: 1.1, tex: haloTextures[1], opacity: initialLight ? 0.28 : 0.66 },
      { pos: [0.05, 0.35, -1.45] as const, scale: 0.95, tex: haloTextures[2], opacity: initialLight ? 0.22 : 0.48 },
    ];
    const haloMats: THREE.MeshBasicMaterial[] = [];
    const haloMeshes = haloSpecs.map((spec) => {
      const mat = new THREE.MeshBasicMaterial({
        map: spec.tex,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
        blending: initialLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      });
      haloMats.push(mat);
      disposableMats.push(mat);
      const mesh = new THREE.Mesh(haloGeo, mat);
      mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      mesh.scale.setScalar(spec.scale);
      workspaceRoot.add(mesh);
      return mesh;
    });

    // Background 3D Architectural Grid Frame
    const gridGeo = createArchitecturalGridGeometry();
    const gridMat = new THREE.LineBasicMaterial({
      color: initialLight ? 0x6d28d9 : 0x60a5fa,
      transparent: true,
      opacity: initialLight ? 0.16 : 0.24,
    });
    const gridLines = new THREE.LineSegments(gridGeo, gridMat);
    gridLines.position.set(0.0, 0.0, -1.25);
    workspaceRoot.add(gridLines);
    disposableGeos.push(gridGeo);
    disposableMats.push(gridMat);

    threeRefs.current = { renderer, scene, camera, hemiLight, gridMat, haloMats };

    // Glass Reflection Sheen Material (feathered soft gradient sweep contained inside screens)
    const sheenTexture = createSoftSheenTexture();
    const sheenMat = new THREE.MeshBasicMaterial({
      map: sheenTexture,
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposableMats.push(sheenMat);

    // Thick Glass Architectural Slabs behind UI Panels
    const slabStates = GLASS_SLABS.map((cfg) => {
      const group = new THREE.Group();
      group.name = cfg.id;

      const slabGeo = new RoundedBoxGeometry(
        cfg.size[0],
        cfg.size[1],
        cfg.size[2],
        isSoftwareGl ? 2 : 3,
        0.032
      );
      const rimGeo = new RoundedBoxGeometry(
        cfg.size[0] + 0.03,
        cfg.size[1] + 0.03,
        cfg.size[2] * 0.42,
        2,
        0.025
      );
      disposableGeos.push(slabGeo, rimGeo);

      const slabMesh = new THREE.Mesh(slabGeo, chassisMaterials[cfg.accent]);
      const rimMesh = new THREE.Mesh(rimGeo, rimMaterials[cfg.accent]);
      rimMesh.position.z = -0.006;

      group.add(rimMesh);
      group.add(slabMesh);
      workspaceRoot.add(group);
      return { cfg, group };
    });

    // Build Floating 3D Workspace Panels (Neon Rim Frame + Glossy Glass Chassis + Bright Display + Reflection Strip)
    const panelStates = WORKSPACE_PANELS.map((cfg, idx) => {
      const group = new THREE.Group();
      group.name = cfg.id;

      const chassisGeo = new RoundedBoxGeometry(
        cfg.size[0],
        cfg.size[1],
        cfg.size[2],
        isSoftwareGl ? 2 : 3,
        cfg.bevel
      );
      const rimGeo = new RoundedBoxGeometry(
        cfg.size[0] + 0.036,
        cfg.size[1] + 0.036,
        cfg.size[2] * 0.56,
        2,
        cfg.bevel
      );
      disposableGeos.push(chassisGeo, rimGeo);

      const rimMesh = new THREE.Mesh(rimGeo, rimMaterials[cfg.accent]);
      rimMesh.position.z = -0.004;
      group.add(rimMesh);

      const chassisMesh = new THREE.Mesh(chassisGeo, chassisMaterials[cfg.accent]);
      if (!isSoftwareGl) {
        chassisMesh.castShadow = true;
        chassisMesh.receiveShadow = true;
      }
      group.add(chassisMesh);

      const tex = textures[cfg.id];
      const screenW = cfg.size[0] - cfg.screenInset;
      const screenH = cfg.size[1] - cfg.screenInset;
      const screenGeo = new THREE.PlaneGeometry(screenW, screenH);
      disposableGeos.push(screenGeo);

      const screenMat = new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 1.14,
        roughness: 0.16,
        metalness: 0.08,
        envMapIntensity: 0.6,
      });
      disposableMats.push(screenMat);

      const screenMesh = new THREE.Mesh(screenGeo, screenMat);
      screenMesh.position.z = cfg.size[2] / 2 + 0.0025;
      group.add(screenMesh);

      // Subtle animated specular glass reflection band kept strictly inside screen bounds
      const sheenGeo = new THREE.PlaneGeometry(screenW * 0.34, screenH * 0.86);
      disposableGeos.push(sheenGeo);
      const sheenMesh = new THREE.Mesh(sheenGeo, sheenMat);
      sheenMesh.position.set(0, 0, cfg.size[2] / 2 + 0.0045);
      sheenMesh.rotation.z = 0.24;
      group.add(sheenMesh);

      workspaceRoot.add(group);
      return { cfg, group, sheenMesh, maxSweepX: screenW * 0.22, sheenOffset: idx * 0.9 };
    });

    // Build Floating 3D Geometric / Neon Accents
    const accentStates = FLOATING_ACCENTS.map((cfg) => {
      let geo: THREE.BufferGeometry;
      if (cfg.shape === 'sphere') {
        geo = new THREE.SphereGeometry(cfg.size, 20, 20);
      } else if (cfg.shape === 'ring') {
        geo = new THREE.TorusGeometry(cfg.size, 0.052, 16, 36);
      } else {
        geo = new RoundedBoxGeometry(cfg.size, cfg.size, cfg.size, 2, 0.03);
      }
      disposableGeos.push(geo);

      const mat = cfg.shape === 'ring' ? rimMaterials[cfg.accent] : chassisMaterials[cfg.accent];
      const mesh = new THREE.Mesh(geo, mat);
      if (!isSoftwareGl) {
        mesh.castShadow = true;
      }
      mesh.name = cfg.id;
      workspaceRoot.add(mesh);
      return { cfg, mesh };
    });

    // Mouse Parallax State
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.x = Math.max(-1, Math.min(1, nx));
      pointerTarget.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    const applyWorkspaceTransform = (
      elapsedAssembly: number,
      idleClock: number,
      assembledImmediate: boolean,
      dt: number
    ) => {
      const lFactor = landscapeFactor;

      if (assembledImmediate) {
        workspaceRoot.rotation.set(0, 0, 0);
        camera.position.set(baseCamX, baseCamY, baseCamZ);
        camera.lookAt(0.0, 0.0, 0.0);

        for (let i = 0; i < panelStates.length; i++) {
          const { cfg, group, sheenMesh } = panelStates[i];
          const [px, py, pz] = lerpVec3(cfg.portraitPos, cfg.landscapePos, lFactor);
          group.position.set(px, py, pz);
          group.rotation.set(cfg.rotation[0], cfg.rotation[1], cfg.rotation[2]);
          sheenMesh.position.x = 0;
        }
        for (let i = 0; i < slabStates.length; i++) {
          const { cfg, group } = slabStates[i];
          const [px, py, pz] = lerpVec3(cfg.portraitPos, cfg.landscapePos, lFactor);
          group.position.set(px, py, pz);
          group.rotation.set(cfg.rotation[0], cfg.rotation[1], cfg.rotation[2]);
        }
        for (let i = 0; i < accentStates.length; i++) {
          const { cfg, mesh } = accentStates[i];
          const [px, py, pz] = lerpVec3(cfg.portraitPos, cfg.landscapePos, lFactor);
          mesh.position.set(px, py, pz);
          mesh.rotation.set(cfg.rotation[0], cfg.rotation[1], cfg.rotation[2]);
        }
        return;
      }

      // Smooth damped mouse parallax
      const damp = Math.min(1, dt * 5.0);
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * damp;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * damp;

      const rootBlend = smoothstep(0.35, 1.15, elapsedAssembly);
      workspaceRoot.rotation.y =
        Math.sin(idleClock * 0.42) * 0.042 * rootBlend + pointerCurrent.x * 0.14;
      workspaceRoot.rotation.x =
        Math.cos(idleClock * 0.34) * 0.022 * rootBlend + pointerCurrent.y * 0.09;

      camera.position.set(
        baseCamX + pointerCurrent.x * 0.30,
        baseCamY - pointerCurrent.y * 0.22,
        baseCamZ
      );
      camera.lookAt(0.0, 0.0, 0.0);

      // Animated studio light reflections & pulsing neon rim brightness
      purpleRimLight.position.set(
        -3.2 + Math.sin(idleClock * 0.55) * 0.9,
        0.6 + Math.cos(idleClock * 0.65) * 1.1,
        2.0
      );
      blueRimLight.position.set(
        3.2 + Math.cos(idleClock * 0.5) * 0.9,
        -0.3 + Math.sin(idleClock * 0.6) * 1.1,
        2.0
      );
      cyanAccentLight.position.set(
        Math.sin(idleClock * 0.72) * 2.2,
        Math.cos(idleClock * 0.48) * 1.4,
        2.6
      );

      const pulsePurple = 0.86 + Math.sin(idleClock * 1.6) * 0.16;
      const pulseBlue = 0.88 + Math.cos(idleClock * 1.45) * 0.16;
      const pulseCyan = 0.76 + Math.sin(idleClock * 1.9 + 1.0) * 0.16;
      rimMaterials.purple.emissiveIntensity = pulsePurple;
      rimMaterials.violet.emissiveIntensity = pulsePurple;
      rimMaterials.blue.emissiveIntensity = pulseBlue;
      rimMaterials.cyan.emissiveIntensity = pulseCyan;

      // Subtle atmospheric halo breath
      for (let i = 0; i < haloMeshes.length; i++) {
        const s = (i === 1 ? 1.1 : 1.0) + Math.sin(idleClock * 0.8 + i * 1.4) * 0.06;
        haloMeshes[i].scale.setScalar(s);
      }

      for (let i = 0; i < slabStates.length; i++) {
        const { cfg, group } = slabStates[i];
        const localElapsed = Math.max(0, elapsedAssembly - cfg.delay);
        const rawProgress = Math.min(1, localElapsed / 0.86);
        const remaining = 1 - easeOutCubic(rawProgress);
        const idleBlend = smoothstep(0.55, 1.0, rawProgress);

        const [bx, by, bz] = lerpVec3(cfg.portraitPos, cfg.landscapePos, lFactor);
        const floatY = Math.sin(idleClock * cfg.floatSpeed + cfg.floatPhase) * cfg.floatAmp * idleBlend;
        const floatX =
          Math.cos(idleClock * cfg.floatSpeed * 0.8 + cfg.floatPhase) * (cfg.floatAmp * 0.45) * idleBlend;

        group.position.set(
          bx + cfg.enterOffset[0] * remaining + floatX,
          by + cfg.enterOffset[1] * remaining + floatY,
          bz + cfg.enterOffset[2] * remaining
        );
        group.rotation.set(
          cfg.rotation[0] + Math.sin(idleClock * 0.4 + i) * 0.025 * idleBlend,
          cfg.rotation[1] + Math.cos(idleClock * 0.35 + i) * 0.03 * idleBlend,
          cfg.rotation[2]
        );
      }

      for (let i = 0; i < panelStates.length; i++) {
        const { cfg, group, sheenMesh, maxSweepX, sheenOffset } = panelStates[i];
        const localElapsed = Math.max(0, elapsedAssembly - cfg.delay);
        const rawProgress = Math.min(1, localElapsed / 0.88);
        const remaining = 1 - easeOutCubic(rawProgress);

        const idleBlend = smoothstep(0.58, 1.0, rawProgress);
        const [bx, by, bz] = lerpVec3(cfg.portraitPos, cfg.landscapePos, lFactor);

        const floatY =
          Math.sin(idleClock * cfg.floatSpeed + cfg.floatPhase) * cfg.floatAmp * idleBlend;
        const floatX =
          Math.cos(idleClock * (cfg.floatSpeed * 0.78) + cfg.floatPhase) *
          (cfg.floatAmp * 0.42) *
          idleBlend;
        const rotY =
          Math.sin(idleClock * (cfg.floatSpeed * 0.68) + cfg.floatPhase) *
          cfg.rotAmpY *
          idleBlend;
        const rotX =
          Math.cos(idleClock * (cfg.floatSpeed * 0.58) + cfg.floatPhase) *
          cfg.rotAmpX *
          idleBlend;

        group.position.set(
          bx + cfg.enterOffset[0] * remaining + floatX,
          by + cfg.enterOffset[1] * remaining + floatY,
          bz + cfg.enterOffset[2] * remaining
        );
        group.rotation.set(
          cfg.rotation[0] + cfg.enterRotation[0] * remaining + rotX,
          cfg.rotation[1] + cfg.enterRotation[1] * remaining + rotY,
          cfg.rotation[2] + cfg.enterRotation[2] * remaining
        );

        sheenMesh.position.x = Math.sin(idleClock * 0.85 + sheenOffset) * maxSweepX;
      }

      for (let i = 0; i < accentStates.length; i++) {
        const { cfg, mesh } = accentStates[i];
        const localElapsed = Math.max(0, elapsedAssembly - cfg.delay);
        const rawProgress = Math.min(1, localElapsed / 0.84);
        const remaining = 1 - easeOutCubic(rawProgress);
        const idleBlend = smoothstep(0.55, 1.0, rawProgress);

        const [bx, by, bz] = lerpVec3(cfg.portraitPos, cfg.landscapePos, lFactor);
        const floatY =
          Math.sin(idleClock * cfg.floatSpeed + cfg.floatPhase) * cfg.floatAmp * idleBlend;

        mesh.position.set(
          bx + cfg.enterOffset[0] * remaining,
          by + cfg.enterOffset[1] * remaining + floatY,
          bz + cfg.enterOffset[2] * remaining
        );
        mesh.rotation.set(
          cfg.rotation[0] + idleClock * 0.36 * idleBlend,
          cfg.rotation[1] + idleClock * 0.48 * idleBlend,
          cfg.rotation[2] + idleClock * 0.16 * idleBlend
        );
      }
    };

    if (prefersReducedMotion) {
      container.setAttribute('data-assembled', 'true');
      applyWorkspaceTransform(2.0, 0.0, true, 0);
      renderer.render(scene, camera);
    } else {
      container.setAttribute('data-assembled', 'false');
      applyWorkspaceTransform(0.0, 0.0, false, 0);
      renderer.render(scene, camera);
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          updateCameraFraming(width, height);
          if (prefersReducedMotion) {
            applyWorkspaceTransform(2.0, 0.0, true, 0);
            renderer.render(scene, camera);
          }
        }
      }
    });
    resizeObserver.observe(container);

    // Frame pacing loop (WebGL fenceSync on SwiftShader CPU rendering)
    let rafId = 0;
    let fenceTimerId: number | null = null;
    let disposed = false;
    let isInView = false;
    let isContextLost = false;
    let lastTimestamp = performance.now();
    let assemblyElapsed = prefersReducedMotion ? 2.0 : 0.0;
    let idleClock = 0.0;

    const afterDraw = (cb: () => void) => {
      if (disposed) return;
      if (!isSoftwareGl) {
        rafId = requestAnimationFrame(cb);
        return;
      }
      const gl = renderer.getContext();
      if (!(gl instanceof WebGL2RenderingContext)) {
        rafId = requestAnimationFrame(cb);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        rafId = requestAnimationFrame(cb);
        return;
      }
      gl.flush();
      const deadline = performance.now() + 80;
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.clientWaitSync(sync, 0, 0);
        if (
          status === gl.ALREADY_SIGNALED ||
          status === gl.CONDITION_SATISFIED ||
          performance.now() >= deadline
        ) {
          gl.deleteSync(sync);
          rafId = requestAnimationFrame(cb);
        } else {
          fenceTimerId = window.setTimeout(poll, 4);
        }
      };
      rafId = requestAnimationFrame(poll);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (fenceTimerId !== null) {
        window.clearTimeout(fenceTimerId);
        fenceTimerId = null;
      }
    };

    const tick = () => {
      if (disposed || !isInView || isContextLost || prefersReducedMotion) return;
      const now = performance.now();
      const rawDt = Math.min((now - lastTimestamp) / 1000, 0.25);
      const dampDt = Math.min(rawDt, 0.05);
      lastTimestamp = now;

      assemblyElapsed += rawDt;
      idleClock += rawDt;

      applyWorkspaceTransform(assemblyElapsed, idleClock, false, dampDt);
      renderer.render(scene, camera);

      afterDraw(tick);
    };

    const startLoop = () => {
      if (disposed || prefersReducedMotion || isContextLost || rafId) return;
      lastTimestamp = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    let io: IntersectionObserver | null = null;
    if (!prefersReducedMotion) {
      if (typeof IntersectionObserver === 'undefined') {
        isInView = true;
        container.setAttribute('data-assembled', 'true');
        startLoop();
      } else {
        io = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                if (!isInView) {
                  isInView = true;
                  assemblyElapsed = 0;
                  idleClock = 0;
                  container.setAttribute('data-assembled', 'true');
                  startLoop();
                }
              } else {
                if (isInView) {
                  isInView = false;
                  stopLoop();
                  assemblyElapsed = 0;
                  idleClock = 0;
                  pointerTarget.x = 0;
                  pointerTarget.y = 0;
                  pointerCurrent.x = 0;
                  pointerCurrent.y = 0;
                  container.setAttribute('data-assembled', 'false');
                  applyWorkspaceTransform(0, 0, false, 0);
                  renderer.render(scene, camera);
                }
              }
            }
          },
          { threshold: 0.12 }
        );
        io.observe(container);
      }
    }

    const onContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      stopLoop();
      setContextLost(true);
    };
    const onContextRestored = () => {
      isContextLost = false;
      setContextLost(false);
      if (prefersReducedMotion) {
        applyWorkspaceTransform(2.0, 0.0, true, 0);
        renderer.render(scene, camera);
      } else if (isInView) {
        assemblyElapsed = 0;
        startLoop();
      }
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      disposed = true;
      stopLoop();
      io?.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      disposableGeos.forEach((geo) => geo.dispose());
      disposableMats.forEach((mat) => mat.dispose());
      Object.values(chassisMaterials).forEach((mat) => mat.dispose());
      Object.values(rimMaterials).forEach((mat) => mat.dispose());
      Object.values(textures).forEach((tex) => tex.dispose());
      sheenTexture.dispose();
      haloTextures.forEach((tex) => tex.dispose());
      envRT.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      threeRefs.current = null;
      if (canvas.parentElement === mount) {
        mount.removeChild(canvas);
      }
    };
  }, []);

  useEffect(() => {
    const ctx = threeRefs.current;
    if (!ctx) return;
    const isLight = theme === 'light';
    const bgHex = isLight ? 0xe9effa : 0x070812;
    ctx.renderer.setClearColor(bgHex, 1);
    ctx.scene.background = new THREE.Color(bgHex);
    ctx.scene.fog = new THREE.FogExp2(bgHex, isLight ? 0.01 : 0.014);
    ctx.scene.environmentIntensity = isLight ? 0.85 : 0.72;
    ctx.hemiLight.color.setHex(isLight ? 0xffffff : 0x6d5ce7);
    ctx.hemiLight.groundColor.setHex(isLight ? 0xcbd5e1 : 0x070a18);
    ctx.hemiLight.intensity = isLight ? 1.35 : 0.92;
    ctx.gridMat.color.setHex(isLight ? 0x6d28d9 : 0x60a5fa);
    ctx.gridMat.opacity = isLight ? 0.16 : 0.24;
    ctx.haloMats.forEach((mat, idx) => {
      mat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      mat.opacity = isLight ? (idx === 2 ? 0.22 : 0.28) : idx === 2 ? 0.48 : 0.65;
      mat.needsUpdate = true;
    });
    ctx.renderer.render(ctx.scene, ctx.camera);
  }, [theme]);

  return (
    <div
      ref={containerRef}
      data-testid="about-glass-3d"
      data-assembled="false"
      role="img"
      aria-label="Interactive 3D web development workspace with floating dark glassmorphism browser windows, colorful syntax-highlighted code editor, live analytics charts, UI cards, and responsive mobile preview"
      className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#E9EFFA] shadow-[var(--nv-shadow-card)] dark:border-white/[0.10] dark:bg-[#070812] dark:shadow-none select-none sm:min-h-[400px] transition-colors duration-200"
    >
      <div ref={mountRef} className="absolute inset-0" />

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_35%,rgba(124,58,237,0.18),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(37,99,235,0.18),transparent_55%)] dark:bg-[radial-gradient(circle_at_30%_35%,rgba(139,92,246,0.28),transparent_55%),radial-gradient(circle_at_75%_65%,rgba(59,130,246,0.28),transparent_55%)]">
          <div className="rounded-xl border border-[#E2E8F0] bg-white/90 px-4 py-3 text-xs font-mono text-[#475569] dark:border-white/10 dark:bg-[#11111C]/90 dark:text-white/70">
            3D Studio Workspace
          </div>
        </div>
      )}

      {/* Minimal edge vignette without obscuring bottom 3D panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#E9EFFA]/45 to-transparent dark:from-[#070812]/55 dark:to-transparent"
      />
    </div>
  );
}
