import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Floating3DCanvas = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.z = 4.5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(280, 280);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Geometry & Material — Golden Metallic Diamond / Octahedron (Original 3D Object)
    const geometry = new THREE.OctahedronGeometry(1.2, 0);
    const material = new THREE.MeshStandardMaterial({
      color: 0xc9a84c,
      metalness: 0.85,
      roughness: 0.2,
      emissive: 0x3a2c08,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Wireframe overlay for extra luxury tech aesthetic
    const wireGeo = new THREE.WireframeGeometry(geometry);
    const wireMat = new THREE.LineBasicMaterial({ color: 0xe8c96e, transparent: true, opacity: 0.4 });
    const wireframe = new THREE.LineSegments(wireGeo, wireMat);
    wireframe.scale.set(1.02, 1.02, 1.02);
    mesh.add(wireframe);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffe8a3, 2.5);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xc9a84c, 1.5);
    dirLight2.position.set(-5, -5, -2);
    scene.add(dirLight2);

    // Animation Loop
    let animationFrameId;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = (performance.now() - startTime) * 0.001;

      // Rotation
      mesh.rotation.x = elapsedTime * 0.4;
      mesh.rotation.y = elapsedTime * 0.6;

      // Gentle floating motion
      mesh.position.y = Math.sin(elapsedTime * 1.5) * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        top: '18%',
        right: '6%',
        width: '280px',
        height: '280px',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};

export default Floating3DCanvas;
