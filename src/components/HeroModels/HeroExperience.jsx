import React, {Suspense, useMemo, useState} from "react";
import {Canvas} from "@react-three/fiber";
import {AdaptiveDpr, AdaptiveEvents, OrbitControls, PerformanceMonitor} from "@react-three/drei";
import {useMediaQuery} from "react-responsive";
import {Room} from "./Room.jsx";
import HeroLights from "./HeroLights.jsx";
import Particles from "./Particles.jsx";

const HeroExperience = () => {

    const isTablet = useMediaQuery({query: "(max-width: 1024px)"});
    const isMobile = useMediaQuery({query: "(max-width: 768px)"});
    const preferredDpr = useMemo(() => {
        if (typeof window === "undefined") return 1.5;
        return Math.min(window.devicePixelRatio || 1.5, 1.75);
    }, []);

    const [qualitySettings, setQualitySettings] = useState({
        dpr: [1, preferredDpr],
        maxDistance: 20,
    });

    const handleDecline = () => {
        setQualitySettings((prev) => {
            if (prev.maxDistance === 14) return prev;
            return {
                dpr: [1, 1.25],
                maxDistance: 14,
            };
        });
    };

    const handleIncline = () => {
        setQualitySettings((prev) => {
            if (prev.maxDistance === 20 && prev.dpr[1] === preferredDpr) return prev;
            return {
                dpr: [1, preferredDpr],
                maxDistance: 20,
            };
        });
    };

    return (
        <Canvas
            camera={{position: [0, 0, 15], fov: 45}}
            dpr={qualitySettings.dpr}
            gl={{antialias: false, powerPreference: "high-performance"}}
        >
            <PerformanceMonitor onDecline={handleDecline} onIncline={handleIncline}>
                <AdaptiveDpr pixelated />
                <AdaptiveEvents />

                <Suspense fallback={null}>
                    <OrbitControls
                        enablePan={false}
                        enableZoom={!isTablet}
                        enableDamping
                        dampingFactor={0.08}
                        maxDistance={isTablet ? 15 : qualitySettings.maxDistance}
                        minDistance={5}
                        minPolarAngle={Math.PI / 5}
                        maxPolarAngle={Math.PI / 2}
                    />

                    <HeroLights />

                    <Particles count={80}/>
                    <group
                        scale={isMobile ? 0.7 : 1}
                        position={[0, -3, 0]}
                        rotation={[0, -Math.PI / 4, 0]}>
                        <Room />
                    </group>
                </Suspense>
            </PerformanceMonitor>
        </Canvas>
    )
}
export default HeroExperience
