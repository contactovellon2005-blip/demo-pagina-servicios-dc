"use client";

import React, { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useTheme } from 'next-themes';

export const HeroAnimation: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const animationFrameId = useRef<number | null>(null);

  const colors = useMemo(() => ({
    light: new THREE.Color(0x1A237E), // Deep Navy Blue
    dark: new THREE.Color(0x26A69A)   // Teal
  }), []);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    
    // Solo inicializar una vez
    if (!sceneRef.current) {
        const scene = new THREE.Scene();
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
        camera.position.z = 5;
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        rendererRef.current = renderer;
        currentMount.appendChild(renderer.domElement);

        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 5000;
        const posArray = new Float32Array(particlesCount * 3);
        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 10;
        }
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.015,
            transparent: true,
            blending: THREE.AdditiveBlending,
        });
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        let mouseX = 0;
        let mouseY = 0;
        const handleMouseMove = (event: MouseEvent) => {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        };
        document.addEventListener('mousemove', handleMouseMove);

        const clock = new THREE.Clock();
        const animate = () => {
            const elapsedTime = clock.getElapsedTime();
            
            particlesMesh.rotation.y = elapsedTime * 0.1;
            particlesMesh.rotation.x = elapsedTime * 0.05;

            if (cameraRef.current) {
                const targetX = mouseX * 0.5;
                const targetY = mouseY * 0.5;
                cameraRef.current.position.x += (targetX - cameraRef.current.position.x) * 0.05;
                cameraRef.current.position.y += (targetY - cameraRef.current.position.y) * 0.05;
                cameraRef.current.lookAt(scene.position);
            }

            if (rendererRef.current && cameraRef.current) {
                rendererRef.current.render(scene, cameraRef.current);
            }
            animationFrameId.current = requestAnimationFrame(animate);
        };
        animate();

        // Limpieza al desmontar
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
            if (currentMount && rendererRef.current?.domElement) {
                try {
                  currentMount.removeChild(rendererRef.current.domElement);
                } catch (e) {
                  // Elemento ya no existe en el DOM
                }
            }
            rendererRef.current?.dispose();
        };
    }
  }, []);

  useEffect(() => {
    // Ajustar tamaño del canvas en redimensionamiento
    const handleResize = () => {
      if (rendererRef.current && cameraRef.current && mountRef.current) {
        rendererRef.current.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        cameraRef.current.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
        cameraRef.current.updateProjectionMatrix();
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Ajustar tamaño inicial

    return () => {
        window.removeEventListener('resize', handleResize);
    };
  }, []);

   useEffect(() => {
    if (sceneRef.current) {
        const particleSystem = sceneRef.current.children.find(child => child instanceof THREE.Points) as THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial> | undefined;
        if (particleSystem) {
            particleSystem.material.color.set(resolvedTheme === 'dark' ? colors.dark : colors.light);
        }
    }
  }, [resolvedTheme, colors]);

  return <div ref={mountRef} className="absolute inset-0 z-0 bg-gradient-to-b from-primary/30 to-transparent dark:from-accent/10 dark:to-transparent" />;
};
