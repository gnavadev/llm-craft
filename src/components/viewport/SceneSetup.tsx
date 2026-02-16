import { OrbitControls, Sky, GizmoHelper, GizmoViewport } from '@react-three/drei';

export default function SceneSetup() {
    return (
        <>
            {/* Lighting */}
            <ambientLight intensity={0.4} />
            <directionalLight
                position={[50, 80, 40]}
                intensity={1.2}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-far={200}
                shadow-camera-left={-50}
                shadow-camera-right={50}
                shadow-camera-top={50}
                shadow-camera-bottom={-50}
            />
            <hemisphereLight
                args={['#87CEEB', '#4a7c59', 0.3]}
            />

            {/* Sky */}
            <Sky
                sunPosition={[100, 80, 40]}
                turbidity={8}
                rayleigh={2}
                mieCoefficient={0.005}
                mieDirectionalG={0.8}
            />

            {/* Camera Controls */}
            <OrbitControls
                makeDefault
                enablePan
                enableZoom
                enableRotate
                minDistance={3}
                maxDistance={300}
                target={[0, 5, 0]}
            />

            {/* Orientation Gizmo */}
            <GizmoHelper alignment="bottom-right" margin={[60, 60]}>
                <GizmoViewport
                    axisColors={['#e74c3c', '#2ecc71', '#3498db']}
                    labelColor="white"
                />
            </GizmoHelper>
        </>
    );
}
