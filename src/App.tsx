import { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import InstructionList from './components/sidebar/InstructionList';
import ChatPanel from './components/chat/ChatPanel';
import BottomBar from './components/toolbar/BottomBar';
import SettingsModal from './components/settings/SettingsModal';
import VoxelWorld from './components/viewport/VoxelWorld';
import SceneSetup from './components/viewport/SceneSetup';
import GridFloor from './components/viewport/GridFloor';
import { restoreAutoSave, autoSave } from './export/aicube';
import { useProjectStore } from './stores/projectStore';
import './App.css';

export default function App() {
  // Auto-restore on mount
  useEffect(() => {
    restoreAutoSave();
  }, []);

  // Auto-save on instruction changes
  const instructions = useProjectStore((s) => s.instructions);
  useEffect(() => {
    if (instructions.length > 0) {
      autoSave();
    }
  }, [instructions]);

  return (
    <div className="app">
      {/* Left Sidebar */}
      <InstructionList />

      {/* Center Viewport */}
      <div className="viewport">
        <Canvas
          shadows
          camera={{ position: [20, 15, 20], fov: 55 }}
          gl={{ antialias: true, alpha: false }}
          onCreated={({ gl }) => {
            gl.setClearColor('#0a0a0f');
          }}
        >
          <SceneSetup />
          <GridFloor />
          <VoxelWorld />
        </Canvas>
      </div>

      {/* Right Sidebar */}
      <ChatPanel />

      {/* Bottom Bar */}
      <BottomBar />

      {/* Settings Modal */}
      <SettingsModal />
    </div>
  );
}
