import React, {memo, Suspense, useEffect, useMemo, useRef, useState} from "react";
import {AdaptiveDpr, Float, OrbitControls, Preload, useGLTF} from "@react-three/drei";
import {Canvas} from "@react-three/fiber";
import * as THREE from "three";

const Model = ({model}) => {
    const scene = useGLTF(model.modelPath);
    const [fitScale, setFitScale] = useState(model.scale ?? 1);
    const targetSize = model.targetSize ?? 1.5;

    useEffect(() => {
        if (model.name === "Interactive Developer") {
            scene.scene.traverse((child) => {
                if (child.isMesh && child.name === "Object_5") {
                    child.material = new THREE.MeshStandardMaterial({color: "white"});
                }
            });
        }
    }, [scene, model.name]);

    useEffect(() => {
        if (!scene?.scene) return;

        const bbox = new THREE.Box3().setFromObject(scene.scene);
        const size = bbox.getSize(new THREE.Vector3());
        const maxAxis = Math.max(size.x, size.y, size.z) || 1;
        const baseScale = model.scale ?? 1;
        const normalizedScale = (targetSize / maxAxis) * baseScale;
        setFitScale(normalizedScale);
    }, [scene, model.scale, targetSize]);

    return (
        <Float speed={2.5} rotationIntensity={0.35} floatIntensity={0.6}>
            <group scale={fitScale} rotation={model.rotation}>
                <primitive object={scene.scene}/>
            </group>
        </Float>
    );
};

const TechIconCardExperience = ({model}) => {
    const containerRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const node = containerRef.current;
        if (!node || typeof window === "undefined") return undefined;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible((prev) =>
                    prev === entry.isIntersecting ? prev : entry.isIntersecting,
                );
            },
            {
                threshold: 0.2,
                rootMargin: "150px",
            },
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const canvas = useMemo(() => {
        if (!isVisible) {
            return (
                <div
                    className="w-full h-full rounded-2xl bg-[#18181e] animate-pulse"
                    aria-hidden="true"
                />
            );
        }

        return (
            <Canvas
                camera={{position: [0, 0, 4], fov: 35}}
                dpr={[1, 1.5]}
                gl={{antialias: false, powerPreference: "high-performance"}}
            >
                <AdaptiveDpr pixelated />
                <Suspense fallback={null}>
                    <ambientLight intensity={0.45}/>
                    <hemisphereLight args={["#ffffff", "#1b1b1f", 0.4]}/>
                    <directionalLight position={[3, 4, 5]} intensity={1.2}/>
                    <Model model={model}/>
                    <Preload all />
                </Suspense>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.08}
                    autoRotate
                    autoRotateSpeed={0.7}
                />
            </Canvas>
        );
    }, [isVisible, model]);

    return (
        <div ref={containerRef} className="w-full h-full">
            {canvas}
        </div>
    );
};

const MODEL_PATHS = [
    "/models/react_logo-transformed.glb",
    "/models/kotlin.glb",
    "/models/node-transformed.glb",
    "/models/three.js-transformed.glb",
    "/models/git-svg-transformed.glb",
];
MODEL_PATHS.forEach((path) => useGLTF.preload(path));

export default memo(TechIconCardExperience);