import {useMemo} from "react";
import * as THREE from "three";

const HeroLights = () => {
    const fillLight = useMemo(() => {
        const light = new THREE.RectAreaLight("#A259FF", 8, 3, 2);
        light.position.set(1, 3, 4);
        light.intensity = 10;
        light.rotation.set(-Math.PI / 4, Math.PI / 4, 0);
        return light;
    }, []);

    return (
        <>
            <spotLight
                position={[2, 5, 6]}
                intensity={25}
                angle={0.2}
                penumbra={0.3}
                color="white"
            />

            <spotLight
                position={[4, 5, 4]}
                intensity={18}
                angle={0.35}
                penumbra={0.6}
                color="#4cc9f0"
            />
            <spotLight
                position={[-3, 5, 5]}
                intensity={22}
                angle={0.45}
                penumbra={1}
                color="#9d4edd"
            />

            <primitive object={fillLight}/>

            <pointLight
                position={[0, 1, 0]}
                intensity={8}
                color="#7209b7"
            />
            <pointLight
                position={[1, 2, -2]}
                intensity={6}
                color="#0d00a4"
            />
        </>
    )
}
export default HeroLights
