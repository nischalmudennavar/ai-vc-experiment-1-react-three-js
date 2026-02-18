import React, { useRef, useLayoutEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Float, Sparkles, ContactShadows, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useThemeStore } from './store/useThemeStore';
import ThemeSwitcher from './components/ThemeSwitcher';
import './App.css';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ThemeEngine = () => {
  const groupRef = useRef<THREE.Group>(null!);
  const innerGroupRef = useRef<THREE.Group>(null!);
  const config = useThemeStore((state) => state.config);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Rotation through the whole scroll
      gsap.to(groupRef.current.rotation, {
        y: Math.PI * 4,
        x: Math.PI * 0.5,
        scrollTrigger: {
          trigger: '.scroll-container',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      // Position shifts
      gsap.to(groupRef.current.position, {
        x: 2,
        y: -0.5,
        scrollTrigger: {
          trigger: '.section-2',
          start: 'top bottom',
          end: 'top center',
          scrub: 1,
        },
      });
      
      gsap.to(groupRef.current.scale, {
        x: 2.5,
        y: 2.5,
        z: 2.5,
        scrollTrigger: {
          trigger: '.section-3',
          start: 'top bottom',
          end: 'top center',
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const renderGeometry = () => {
    switch (config.type) {
      case 'ONYX_GOLD':
        return (
          <mesh castShadow>
            <torusGeometry args={[1, 0.15, 16, 48]} />
            <meshStandardMaterial 
              color={config.colors.primary}
              metalness={config.material.metalness}
              roughness={config.material.roughness}
              envMapIntensity={config.material.envMapIntensity}
            />
          </mesh>
        );
      case 'NEON_CORE':
        return (
          <mesh castShadow>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial 
              color={config.colors.primary}
              wireframe={config.material.wireframe}
              emissive={config.material.emissive}
              emissiveIntensity={config.material.emissiveIntensity}
            />
          </mesh>
        );
      case 'ZEN_STONE':
        return (
          <mesh castShadow>
            <sphereGeometry args={[1, 64, 64]} />
            <MeshDistortMaterial 
              color={config.colors.primary}
              speed={config.material.speed}
              distort={config.material.distort}
              roughness={config.material.roughness}
            />
          </mesh>
        );
      default:
        return null;
    }
  };

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <group ref={innerGroupRef}>
          {renderGeometry()}
        </group>
      </Float>
      
      <Sparkles 
        key={config.type} 
        count={60} 
        scale={5} 
        size={3} 
        speed={0.4} 
        color={config.colors.primary} 
        opacity={0.5} 
      />
    </group>
  );
};

const App: React.FC = () => {
  const { config, activeThemeType } = useThemeStore();

  return (
    <div 
      className="scroll-container relative w-full transition-colors duration-1000 overflow-x-hidden"
      style={{ 
        backgroundColor: config.colors.background,
        color: config.type === 'ZEN_STONE' ? '#1A1A1A' : '#FAFAF9',
        fontFamily: config.fonts.body
      }}
    >
      <ThemeSwitcher />

      {/* 3D Canvas */}
      <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-0">
        <Canvas shadows dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 0, 6]} />
          <color attach="background" args={[config.colors.background]} />
          
          <ambientLight intensity={config.lighting.ambientIntensity} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
          <pointLight 
            position={[-10, -10, -10]} 
            intensity={config.lighting.pointIntensity} 
            color={config.lighting.pointColor} 
          />
          
          <ThemeEngine />
          
          <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4.5} />
          <Environment preset="studio" />
        </Canvas>
      </div>

      {/* UI Overlay */}
      <div className="relative z-10">
        <section className="relative h-screen flex flex-col items-center justify-center p-10 text-center">
          <div className="absolute top-16 left-16 flex items-center gap-6">
            <div className="w-12 h-[2px]" style={{ backgroundColor: config.colors.primary }}></div>
            <span className="text-sm font-bold uppercase tracking-[1em]" style={{ color: config.colors.primary }}>
              {config.label}
            </span>
          </div>
          
          <h1 
            className="text-[15vw] font-black tracking-tighter leading-[0.8] uppercase mb-12 mix-blend-difference"
            style={{ fontFamily: config.fonts.heading }}
          >
            Absolute<br />
            <span style={{ color: config.colors.primary }}>
              {activeThemeType === 'ONYX_GOLD' ? 'Luxury' : activeThemeType === 'NEON_CORE' ? 'Future' : 'Balance'}
            </span>
          </h1>
          
          <p className="text-xl uppercase tracking-[0.5em] font-medium max-w-2xl opacity-80">
            {activeThemeType === 'ONYX_GOLD' && 'Forged in darkness. Polished by time.'}
            {activeThemeType === 'NEON_CORE' && 'Digital pulse. Kinetic energy.'}
            {activeThemeType === 'ZEN_STONE' && 'Natural flow. Organic silence.'}
          </p>
          
          <div className="mt-32 flex flex-col items-center gap-6 opacity-60">
            <span className="text-xs uppercase tracking-[1.5em]">Scroll</span>
            <div className="w-[2px] h-32" style={{ background: `linear-gradient(to bottom, ${config.colors.primary}, transparent)` }}></div>
          </div>
        </section>

        <section className="section-2 relative h-screen flex items-center justify-start p-32">
          <div className="max-w-4xl">
            <span className="text-xl font-bold uppercase tracking-[0.5em] mb-8 block" style={{ color: config.colors.primary }}>01 / The Material</span>
            <h2 
              className="text-[10vw] font-black uppercase tracking-tighter mb-10 leading-none"
              style={{ fontFamily: config.fonts.heading }}
            >
              {activeThemeType === 'ONYX_GOLD' && <>Primal<br />Onyx</>}
              {activeThemeType === 'NEON_CORE' && <>Liquid<br />Light</>}
              {activeThemeType === 'ZEN_STONE' && <>Living<br />Rock</>}
            </h2>
            <p className="text-3xl font-medium max-w-2xl leading-tight opacity-80">
              {activeThemeType === 'ONYX_GOLD' && 'A deep, unyielding void captured in geometric perfection captured through low-poly precision.'}
              {activeThemeType === 'NEON_CORE' && 'Pure photons structured into meaningful data streams for the next digital era.'}
              {activeThemeType === 'ZEN_STONE' && 'Eroded by waves of thought, smoothed by meditation in a world of constant noise.'}
            </p>
          </div>
        </section>

        <section className="section-3 relative h-screen flex items-center justify-end p-32">
          <div className="max-w-4xl text-right">
            <span className="text-xl font-bold uppercase tracking-[0.5em] mb-8 block" style={{ color: config.colors.primary }}>02 / The Form</span>
            <h2 
              className="text-[10vw] font-black uppercase tracking-tighter mb-10 leading-none text-transparent" 
              style={{ 
                fontFamily: config.fonts.heading,
                WebkitTextStroke: `3px ${config.colors.primary}` 
              }}
            >
              {activeThemeType === 'ONYX_GOLD' && <>Metallic<br />Rigor</>}
              {activeThemeType === 'NEON_CORE' && <>Virtual<br />Core</>}
              {activeThemeType === 'ZEN_STONE' && <>Ethereal<br />Sphere</>}
            </h2>
            <p className="text-3xl font-medium max-w-2xl leading-tight ml-auto opacity-80">
              {activeThemeType === 'ONYX_GOLD' && 'Brutal boundaries meet fluid light. A study in the physics of opulence and precision.'}
              {activeThemeType === 'NEON_CORE' && 'The intersection of code and geometry. A new reality emerging from the neural network.'}
              {activeThemeType === 'ZEN_STONE' && 'A weightless anchor in a world of constant motion, providing a center for focus.'}
            </p>
          </div>
        </section>

        <section className="relative h-screen flex flex-col items-center justify-center p-10">
          <div className="relative group cursor-pointer">
            <h2 
              className="text-[20vw] font-black uppercase tracking-tighter opacity-20 group-hover:opacity-30 transition-opacity"
              style={{ fontFamily: config.fonts.heading }}
            >
              Enter
            </h2>
            <button 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-black py-10 px-24 text-xl uppercase tracking-[1em] transition-all whitespace-nowrap shadow-2xl rounded-sm hover:scale-110"
              style={{ 
                fontFamily: config.fonts.heading,
                backgroundColor: config.colors.primary,
                color: config.colors.background,
                boxShadow: `0 30px 100px ${config.colors.primary}66`
              }}
            >
              The Atelier
            </button>
          </div>
          
          <footer className="absolute bottom-16 w-full px-24 flex justify-between items-center text-xs uppercase tracking-[0.8em] opacity-60">
            <span>London / Paris / NYC</span>
            <span>© 2026 {config.label}</span>
          </footer>
        </section>
      </div>
    </div>
  );
};

export default App;
