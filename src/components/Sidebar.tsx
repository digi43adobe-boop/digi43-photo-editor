import React from 'react';
import { Transformations } from '../lib/cloudinary';

interface SidebarProps {
  transformations: Transformations;
  onChange: (t: Partial<Transformations>) => void;
  onReset: () => void;
}

export function Sidebar({ transformations: t, onChange, onReset }: SidebarProps) {
  const inputClass = "w-full bg-black border border-white/10 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 text-cyan-50 font-mono transition-all";
  const labelClass = "text-xs text-zinc-400 font-medium";
  const valueClass = "text-xs text-cyan-500 font-mono";
  const sectionTitleClass = "text-xs font-bold text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-2 before:content-['>_'] before:text-cyan-500";

  return (
    <div className="w-80 bg-zinc-950 border-r border-white/10 h-full overflow-y-auto flex flex-col text-zinc-50 relative z-10">
      <div className="p-4 border-b border-white/10 flex justify-between items-center sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20">
        <h2 className="text-sm font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Parameters</h2>
        <button 
          onClick={onReset}
          className="text-xs text-zinc-400 hover:text-cyan-400 transition-colors uppercase tracking-wider font-mono"
        >
          [ Reset ]
        </button>
      </div>

      <div className="p-5 space-y-8">
        {/* Resize & Crop */}
        <section>
          <h3 className={sectionTitleClass}>Size & Crop</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="space-y-1.5">
              <label className={labelClass}>Width (px)</label>
              <input 
                type="number" 
                value={t.width || ''} 
                onChange={(e) => onChange({ width: parseInt(e.target.value) || 0 })}
                className={inputClass}
                placeholder="Auto"
              />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Height (px)</label>
              <input 
                type="number" 
                value={t.height || ''} 
                onChange={(e) => onChange({ height: parseInt(e.target.value) || 0 })}
                className={inputClass}
                placeholder="Auto"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className={labelClass}>Crop Mode</label>
            <select 
              value={t.crop}
              onChange={(e) => onChange({ crop: e.target.value })}
              className={inputClass}
            >
              <option value="scale">Scale (Retain aspect ratio)</option>
              <option value="fill">Fill (Crop to fit)</option>
              <option value="fit">Fit (Fit within bounds)</option>
              <option value="crop">Crop (Extract region)</option>
              <option value="pad">Pad (Add background)</option>
            </select>
          </div>
        </section>

        {/* Adjustments */}
        <section>
          <h3 className={sectionTitleClass}>Adjustments</h3>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className={labelClass}>Brightness</label>
                <span className={valueClass}>{t.brightness}</span>
              </div>
              <input 
                type="range" min="-99" max="100" 
                value={t.brightness} 
                onChange={(e) => onChange({ brightness: parseInt(e.target.value) })}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className={labelClass}>Contrast</label>
                <span className={valueClass}>{t.contrast}</span>
              </div>
              <input 
                type="range" min="-100" max="100" 
                value={t.contrast} 
                onChange={(e) => onChange({ contrast: parseInt(e.target.value) })}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className={labelClass}>Saturation</label>
                <span className={valueClass}>{t.saturation}</span>
              </div>
              <input 
                type="range" min="-100" max="100" 
                value={t.saturation} 
                onChange={(e) => onChange({ saturation: parseInt(e.target.value) })}
                className="w-full accent-cyan-500"
              />
            </div>
          </div>
        </section>

        {/* Effects */}
        <section>
          <h3 className={sectionTitleClass}>Effects</h3>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className={labelClass}>Blur</label>
                <span className={valueClass}>{t.blur}</span>
              </div>
              <input 
                type="range" min="0" max="2000" step="10"
                value={t.blur} 
                onChange={(e) => onChange({ blur: parseInt(e.target.value) })}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className={labelClass}>Pixelate</label>
                <span className={valueClass}>{t.pixelate}</span>
              </div>
              <input 
                type="range" min="0" max="200" step="5"
                value={t.pixelate} 
                onChange={(e) => onChange({ pixelate: parseInt(e.target.value) })}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className={labelClass}>Vignette</label>
                <span className={valueClass}>{t.vignette}</span>
              </div>
              <input 
                type="range" min="0" max="100" 
                value={t.vignette} 
                onChange={(e) => onChange({ vignette: parseInt(e.target.value) })}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <input 
                type="checkbox" 
                id="grayscale"
                checked={t.grayscale}
                onChange={(e) => onChange({ grayscale: e.target.checked })}
                className="accent-cyan-500 rounded w-4 h-4 bg-black border-white/10"
              />
              <label htmlFor="grayscale" className="text-sm text-zinc-300 cursor-pointer">Grayscale</label>
            </div>

            <div className="flex items-center space-x-3">
              <input 
                type="checkbox" 
                id="sepia"
                checked={t.sepia}
                onChange={(e) => onChange({ sepia: e.target.checked })}
                className="accent-cyan-500 rounded w-4 h-4 bg-black border-white/10"
              />
              <label htmlFor="sepia" className="text-sm text-zinc-300 cursor-pointer">Sepia</label>
            </div>
          </div>
        </section>

        {/* Transform */}
        <section>
          <h3 className={sectionTitleClass}>Transform</h3>
          
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <label className={labelClass}>Rotation (deg)</label>
              <span className={valueClass}>{t.angle}°</span>
            </div>
            <input 
              type="range" min="0" max="360" 
              value={t.angle} 
              onChange={(e) => onChange({ angle: parseInt(e.target.value) })}
              className="w-full accent-cyan-500"
            />
          </div>
        </section>

        {/* Export Settings */}
        <section className="pb-8">
          <h3 className={sectionTitleClass}>Export</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className={labelClass}>Format</label>
              <select 
                value={t.format}
                onChange={(e) => onChange({ format: e.target.value })}
                className={inputClass}
              >
                <option value="auto">Auto</option>
                <option value="jpg">JPG</option>
                <option value="png">PNG</option>
                <option value="webp">WebP</option>
                <option value="gif">GIF</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Quality</label>
              <select 
                value={t.quality}
                onChange={(e) => onChange({ quality: e.target.value })}
                className={inputClass}
              >
                <option value="auto">Auto</option>
                <option value="100">100 (Best)</option>
                <option value="80">80 (Good)</option>
                <option value="60">60 (Medium)</option>
                <option value="eco">Eco (Smallest)</option>
              </select>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
