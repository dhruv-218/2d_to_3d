import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import './OrganViewer3D.css';

const OrganPlaceholder = () => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere ref={meshRef} args={[1.5, 64, 64]} scale={[1, 1.2, 0.8]}>
                <MeshDistortMaterial
                    color="#3b82f6"
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                    metalness={0.8}
                    wireframe={true}
                    emissive="#1e3a8a"
                    emissiveIntensity={0.5}
                />
            </Sphere>
            {/* A solid core inside the wireframe */}
            <Sphere args={[1.2, 32, 32]} scale={[1, 1.2, 0.8]}>
                <meshStandardMaterial
                    color="#1e3a8a"
                    roughness={0.4}
                    metalness={0.6}
                    transparent={true}
                    opacity={0.8}
                />
            </Sphere>
        </Float>
    );
};

interface OrganViewer3DProps {
    isLoaded: boolean;
}

const OrganViewer3D: React.FC<OrganViewer3DProps> = ({ isLoaded }) => {
    return (
        <div className="viewer-wrapper glass-panel">
            <div className="viewer-header">
                <div className="viewer-title">
                    <h3>3D Volume Visualization</h3>
                    {isLoaded ? (
                        <span className="status-badge success">Rendered</span>
                    ) : (
                        <span className="status-badge pending">Awaiting Data</span>
                    )}
                </div>
                <div className="viewer-controls">
                    <button className="tool-btn">Reset View</button>
                    <button className="tool-btn active">Wireframe</button>
                    <button className="tool-btn">Solid</button>
                </div>
            </div>

            <div className="canvas-container">
                {isLoaded ? (
                    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                        <ambientLight intensity={0.5} />
                        <directionalLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
                        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />

                        <OrganPlaceholder />

                        <Environment preset="city" />
                        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} color="#000000" />
                        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} autoRotate={false} />
                    </Canvas>
                ) : (
                    <div className="empty-state">
                        <div className="empty-globe"></div>
                        <p>Upload a 2D scan sequence to generate a 3D volume</p>
                    </div>
                )}

                {isLoaded && (
                    <div className="floating-ui-overlay">
                        <div className="metric-box">
                            <span className="metric-label">Volume</span>
                            <span className="metric-value">420.5 ml</span>
                        </div>
                        <div className="metric-box">
                            <span className="metric-label">Surface Area</span>
                            <span className="metric-value">185.2 cm²</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrganViewer3D;
