import { useRef, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, PresentationControls, Html } from "@react-three/drei";
import { Vector3, Group } from "three";
import { gsap } from "gsap";

interface ResumeModelProps {
  progress: number;
  currentStep: number;
  isDarkMode: boolean;
}

function ResumeModel({ progress, currentStep, isDarkMode }: ResumeModelProps) {
  const ref = useRef<Group>(null);
  const { camera } = useThree();

  // Create a simple resume model using primitives
  useEffect(() => {
    if (!ref.current) return;

    const tl = gsap.timeline({ defaults: { duration: 1, ease: "power2.out" } });

    // Animate rotation
    tl.to(ref.current.rotation, {
      x: Math.PI * 2 * progress * 0.25,
      y: Math.PI * 2 * progress * 0.5,
    });

    // Smooth movement in a circular path
    const radius = 3;
    const angle = progress * Math.PI * 2;

    tl.to(
      ref.current.position,
      {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius * 0.5 + 1,
        z: Math.sin(angle * 0.5) * 2,
      },
      0
    ); // Start at the same time as rotation

    // Camera transition
    const cameraPositions = [
      new Vector3(-3, 1, 5), // Upload
      new Vector3(-1, 2, 5), // Analyzing
      new Vector3(1, 1, 4), // Scoring
      new Vector3(2, 0, 5), // Searching
      new Vector3(3, 1, 5), // Results
    ];

    tl.to(camera.position, {
      x: cameraPositions[currentStep].x,
      y: cameraPositions[currentStep].y,
      z: cameraPositions[currentStep].z,
      ease: "power2.inOut",
    });

    // Smoothly interpolate lookAt
    const lookAtTarget = new Vector3();
    ref.current.getWorldPosition(lookAtTarget);

    gsap.to(camera, {
      duration: 1,
      onUpdate: () => camera.lookAt(lookAtTarget),
      ease: "power2.inOut",
    });
  }, [progress, currentStep, camera]);

  return (
    <group ref={ref}>
      {/* Base paper */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 3, 0.05]} />
        <meshStandardMaterial color={isDarkMode ? "#1e293b" : "#f5f5f5"} />
      </mesh>

      {/* Resume content lines */}
      {[...Array(10)].map((_, i) => (
        <mesh key={i} position={[0, 1 - i * 0.3, 0.03]} castShadow>
          <boxGeometry args={[1.8, 0.08, 0.01]} />
          <meshStandardMaterial
            color={
              i === 0
                ? isDarkMode
                  ? "#60a5fa"
                  : "#333"
                : isDarkMode
                ? "#475569"
                : "#999"
            }
          />
        </mesh>
      ))}

      {/* Resume header */}
      <mesh position={[0, 1.3, 0.03]} castShadow>
        <boxGeometry args={[1.8, 0.3, 0.01]} />
        <meshStandardMaterial color={isDarkMode ? "#3b82f6" : "#4a6cf7"} />
      </mesh>

      {/* HTML content that changes based on the current step */}
      {/* <Html
        position={[1.5, 0, 0.5]}
        transform
        scale={0.15}
        occlude
        className="resume-annotation"
      >
        <div
          className={`p-4 rounded-lg shadow-lg ${
            isDarkMode ? "bg-gray-800 text-blue-400" : "bg-white text-blue-600"
          }`}
        >
          {currentStep === 0 && <div className="font-bold">Upload Resume</div>}
          {currentStep === 1 && <div className="font-bold">Analyzing...</div>}
          {currentStep === 2 && (
            <div className="font-bold">Calculating Score</div>
          )}
          {currentStep === 3 && <div className="font-bold">Searching Jobs</div>}
          {currentStep === 4 && <div className="font-bold">Results Ready!</div>}
        </div>
      </Html> */}

      {/* Step-specific 3D elements */}
      {/* {currentStep === 1 && (
        <group position={[2, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial
              color={isDarkMode ? "#3b82f6" : "#4a6cf7"}
              wireframe
            />
          </mesh>
        </group>
      )}

      {currentStep === 2 && (
        <group position={[2, 0, 0]}>
          <mesh>
            <torusGeometry args={[0.3, 0.1, 16, 32]} />
            <meshStandardMaterial color={isDarkMode ? "#3b82f6" : "#4a6cf7"} />
          </mesh>
        </group>
      )}

      {currentStep === 3 && (
        <group position={[2, 0, 0]}>
          {[...Array(5)].map((_, i) => (
            <mesh
              key={i}
              position={[
                Math.sin(i * Math.PI * 0.4) * 0.5,
                Math.cos(i * Math.PI * 0.4) * 0.5,
                0,
              ]}
            >
              <boxGeometry args={[0.1, 0.1, 0.1]} />
              <meshStandardMaterial
                color={isDarkMode ? "#60a5fa" : "#4a6cf7"}
              />
            </mesh>
          ))}
        </group>
      )}

      {currentStep === 4 && (
        <group position={[2, 0, 0]}>
          <mesh>
            <octahedronGeometry args={[0.4]} />
            <meshStandardMaterial color={isDarkMode ? "#3b82f6" : "#4a6cf7"} />
          </mesh>
        </group>
      )} */}
    </group>
  );
}

interface ResumeSceneProps {
  progress: number;
  currentStep: number;
  isDarkMode: boolean;
}

export default function ResumeScene({
  progress,
  currentStep,
  isDarkMode,
}: ResumeSceneProps) {
  return (
    <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
      <ambientLight intensity={isDarkMode ? 0.3 : 0.5} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        intensity={isDarkMode ? 0.7 : 1}
        castShadow
      />
      {/* <PresentationControls
        global
        config={{ mass: 2, tension: 500 }}
        snap={{ mass: 4, tension: 1500 }}
        rotation={[0, 0, 0]}
        polar={[-Math.PI / 3, Math.PI / 3]}
        azimuth={[-Math.PI / 1.4, Math.PI / 2]}
      > */}
      <ResumeModel
        progress={progress}
        currentStep={currentStep}
        isDarkMode={isDarkMode}
      />
      {/* </PresentationControls> */}
      <Environment preset={isDarkMode ? "night" : "city"} />
    </Canvas>
  );
}
