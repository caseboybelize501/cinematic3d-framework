import { useState } from 'react';
import { CinematicScene } from './components/CinematicFramework';
import { DemoScene } from './components/DemoScene';
import { Settings, Camera, Sun, Wand2, Map as MapIcon } from 'lucide-react';
import { MapsAgent } from './components/MapsAgent';

export default function App() {
  const [activeTab, setActiveTab] = useState<'camera' | 'lighting' | 'post' | 'agent'>('agent');

  // Camera State
  const [cameraConfig, setCameraConfig] = useState({
    position: [0, 2, 10] as [number, number, number],
    fov: 35,
    autoPan: true,
    panSpeed: 0.5,
  });

  // Lighting State
  const [lightingConfig, setLightingConfig] = useState({
    environmentPreset: 'city' as any,
    environmentIntensity: 1,
    directionalLightIntensity: 2,
    ambientLightIntensity: 0.2,
  });

  // Post Processing State
  const [postConfig, setPostConfig] = useState({
    enableBloom: true,
    bloomIntensity: 1.5,
    enableDOF: true,
    dofBokehScale: 5,
    enableVignette: true,
    enableChromaticAberration: true,
  });

  return (
    <div className="w-full h-screen bg-black text-white overflow-hidden relative font-sans">
      {/* 3D Canvas Container */}
      <div className="absolute inset-0 z-0">
        <CinematicScene
          cameraConfig={cameraConfig}
          lightingConfig={lightingConfig}
          postProcessingConfig={postConfig}
        >
          <DemoScene />
        </CinematicScene>
      </div>

      {/* UI Overlay */}
      <div className="absolute top-0 right-0 bottom-0 w-96 bg-black/40 backdrop-blur-xl border-l border-white/10 p-6 flex flex-col z-10 overflow-y-auto">
        <div className="flex items-center gap-3 mb-8 flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-medium tracking-tight">Cinematic Engine</h1>
            <p className="text-xs text-white/50 font-mono">FRAMEWORK V1.0</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-white/5 rounded-lg p-1 mb-6 border border-white/10 flex-shrink-0">
          <button
            onClick={() => setActiveTab('camera')}
            className={`flex-1 py-2 text-xs font-medium rounded-md flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'camera' ? 'bg-white/15 text-white shadow-sm' : 'text-white/50 hover:text-white/80'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            Cam
          </button>
          <button
            onClick={() => setActiveTab('lighting')}
            className={`flex-1 py-2 text-xs font-medium rounded-md flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'lighting' ? 'bg-white/15 text-white shadow-sm' : 'text-white/50 hover:text-white/80'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            Light
          </button>
          <button
            onClick={() => setActiveTab('post')}
            className={`flex-1 py-2 text-xs font-medium rounded-md flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'post' ? 'bg-white/15 text-white shadow-sm' : 'text-white/50 hover:text-white/80'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5" />
            Post
          </button>
          <button
            onClick={() => setActiveTab('agent')}
            className={`flex-1 py-2 text-xs font-medium rounded-md flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'agent' ? 'bg-emerald-500/20 text-emerald-400 shadow-sm border border-emerald-500/30' : 'text-white/50 hover:text-white/80'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            Agent
          </button>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col gap-6 min-h-0">
          {activeTab === 'camera' && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Field of View</label>
                  <span className="text-xs font-mono text-white/50">{cameraConfig.fov}°</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="90"
                  value={cameraConfig.fov}
                  onChange={(e) => setCameraConfig({ ...cameraConfig, fov: Number(e.target.value) })}
                  className="w-full h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Auto Pan</label>
                  <button
                    onClick={() => setCameraConfig({ ...cameraConfig, autoPan: !cameraConfig.autoPan })}
                    className={`w-8 h-4 rounded-full transition-colors relative ${cameraConfig.autoPan ? 'bg-emerald-500' : 'bg-white/20'}`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${cameraConfig.autoPan ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

              {cameraConfig.autoPan && (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Pan Speed</label>
                    <span className="text-xs font-mono text-white/50">{cameraConfig.panSpeed.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="2"
                    step="0.1"
                    value={cameraConfig.panSpeed}
                    onChange={(e) => setCameraConfig({ ...cameraConfig, panSpeed: Number(e.target.value) })}
                    className="w-full h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                  />
                </div>
              )}
            </div>
          )}

          {activeTab === 'lighting' && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Environment</label>
                <select
                  value={lightingConfig.environmentPreset}
                  onChange={(e) => setLightingConfig({ ...lightingConfig, environmentPreset: e.target.value as any })}
                  className="w-full bg-white/5 border border-white/10 rounded-md py-2 px-3 text-sm text-white outline-none focus:border-white/30 transition-colors"
                >
                  <option value="city">City</option>
                  <option value="sunset">Sunset</option>
                  <option value="dawn">Dawn</option>
                  <option value="night">Night</option>
                  <option value="warehouse">Warehouse</option>
                  <option value="forest">Forest</option>
                  <option value="apartment">Apartment</option>
                  <option value="studio">Studio</option>
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Env Intensity</label>
                  <span className="text-xs font-mono text-white/50">{lightingConfig.environmentIntensity.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="0.1"
                  value={lightingConfig.environmentIntensity}
                  onChange={(e) => setLightingConfig({ ...lightingConfig, environmentIntensity: Number(e.target.value) })}
                  className="w-full h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Sun Intensity</label>
                  <span className="text-xs font-mono text-white/50">{lightingConfig.directionalLightIntensity.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={lightingConfig.directionalLightIntensity}
                  onChange={(e) => setLightingConfig({ ...lightingConfig, directionalLightIntensity: Number(e.target.value) })}
                  className="w-full h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                />
              </div>
            </div>
          )}

          {activeTab === 'post' && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Bloom</label>
                  <button
                    onClick={() => setPostConfig({ ...postConfig, enableBloom: !postConfig.enableBloom })}
                    className={`w-8 h-4 rounded-full transition-colors relative ${postConfig.enableBloom ? 'bg-emerald-500' : 'bg-white/20'}`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${postConfig.enableBloom ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

              {postConfig.enableBloom && (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Bloom Intensity</label>
                    <span className="text-xs font-mono text-white/50">{postConfig.bloomIntensity.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.1"
                    value={postConfig.bloomIntensity}
                    onChange={(e) => setPostConfig({ ...postConfig, bloomIntensity: Number(e.target.value) })}
                    className="w-full h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                  />
                </div>
              )}

              <div className="h-px bg-white/10 my-2" />

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Depth of Field</label>
                  <button
                    onClick={() => setPostConfig({ ...postConfig, enableDOF: !postConfig.enableDOF })}
                    className={`w-8 h-4 rounded-full transition-colors relative ${postConfig.enableDOF ? 'bg-emerald-500' : 'bg-white/20'}`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${postConfig.enableDOF ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

              {postConfig.enableDOF && (
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Bokeh Scale</label>
                    <span className="text-xs font-mono text-white/50">{postConfig.dofBokehScale.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.1"
                    value={postConfig.dofBokehScale}
                    onChange={(e) => setPostConfig({ ...postConfig, dofBokehScale: Number(e.target.value) })}
                    className="w-full h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                  />
                </div>
              )}

              <div className="h-px bg-white/10 my-2" />

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Vignette</label>
                  <button
                    onClick={() => setPostConfig({ ...postConfig, enableVignette: !postConfig.enableVignette })}
                    className={`w-8 h-4 rounded-full transition-colors relative ${postConfig.enableVignette ? 'bg-emerald-500' : 'bg-white/20'}`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${postConfig.enableVignette ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-medium text-white/70 uppercase tracking-wider">Chromatic Aberration</label>
                  <button
                    onClick={() => setPostConfig({ ...postConfig, enableChromaticAberration: !postConfig.enableChromaticAberration })}
                    className={`w-8 h-4 rounded-full transition-colors relative ${postConfig.enableChromaticAberration ? 'bg-emerald-500' : 'bg-white/20'}`}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${postConfig.enableChromaticAberration ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'agent' && (
            <MapsAgent />
          )}
        </div>
      </div>

      {/* Bottom overlay for cinematic feel */}
      <div className="absolute bottom-0 left-0 right-96 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 left-0 right-96 h-32 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-10" />
      
      {/* Letterbox borders */}
      <div className="absolute top-0 left-0 right-96 h-12 bg-black z-20" />
      <div className="absolute bottom-0 left-0 right-96 h-12 bg-black z-20" />
    </div>
  );
}

