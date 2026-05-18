import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';

export const SCENE_DURATIONS: Record<string, number> = {
  intro: 4000,
  ceo: 5000,
  son: 5000,
  locations: 4000,
  outro: 5000,
};

const SCENE_COMPONENTS: Record<string, React.ComponentType> = {
  intro: Scene1,
  ceo: Scene2,
  son: Scene3,
  locations: Scene4,
  outro: Scene5,
};

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop });

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '') as keyof typeof SCENE_DURATIONS;
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  return (
    <div className="w-full h-screen overflow-hidden relative bg-[#1A202C] text-white">
      {/* Persistent Background */}
      <div className="absolute inset-0 z-0">
        <video
          src={`${import.meta.env.BASE_URL}videos/villa-interior.mp4`}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A202C]/90 to-[#1A202C]/40" />
      </div>

      {/* Persistent Accent Elements */}
      <motion.div
        className="absolute w-[1px] bg-[#D4AF37]/50"
        animate={{
          left: ['10%', '15%', '85%', '5%', '50%'][sceneIndex] ?? '10%',
          top: ['0%', '10%', '5%', '20%', '0%'][sceneIndex] ?? '0%',
          height: ['100%', '80%', '90%', '60%', '100%'][sceneIndex] ?? '100%',
          opacity: sceneIndex === 4 ? 0 : 1,
        }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ zIndex: 1 }}
      />
      <motion.div
        className="absolute h-[1px] bg-[#D4AF37]/50"
        animate={{
          top: ['90%', '80%', '15%', '85%', '10%'][sceneIndex] ?? '90%',
          left: ['0%', '10%', '5%', '0%', '0%'][sceneIndex] ?? '0%',
          width: ['100%', '80%', '90%', '100%', '100%'][sceneIndex] ?? '100%',
          opacity: sceneIndex === 4 ? 0 : 1,
        }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ zIndex: 1 }}
      />

      {/* Scenes */}
      <div className="absolute inset-0 z-10">
        <AnimatePresence mode="popLayout">
          {SceneComponent && <SceneComponent key={currentSceneKey} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
