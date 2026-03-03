import React, { useState } from 'react';
import { X } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  cloudName: string;
  uploadPreset: string;
  onSave: (cloudName: string, uploadPreset: string) => void;
}

export function SettingsModal({ isOpen, onClose, cloudName: initialCloudName, uploadPreset: initialUploadPreset, onSave }: SettingsModalProps) {
  const [cloudName, setCloudName] = useState(initialCloudName);
  const [uploadPreset, setUploadPreset] = useState(initialUploadPreset);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(cloudName, uploadPreset);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-zinc-950 border border-cyan-500/30 rounded-xl w-full max-w-md shadow-[0_0_30px_rgba(56,189,248,0.1)] overflow-hidden relative">
        {/* Decorative top border glow */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        
        <div className="flex justify-between items-center p-5 border-b border-white/10">
          <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <span className="text-cyan-500 font-mono">{'>_'}</span> System Config
          </h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-cyan-400 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 space-y-5">
          <p className="text-sm text-zinc-400 font-light">
            To upload your own images, you need to provide your Cloudinary Cloud Name and an Unsigned Upload Preset.
          </p>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-cyan-400 uppercase tracking-wider text-xs">Cloud Name</label>
            <input 
              type="text" 
              value={cloudName}
              onChange={(e) => setCloudName(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-lg px-4 py-2.5 text-cyan-50 font-mono focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder-zinc-700"
              placeholder="e.g., demo"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-cyan-400 uppercase tracking-wider text-xs">Upload Preset (Unsigned)</label>
            <input 
              type="text" 
              value={uploadPreset}
              onChange={(e) => setUploadPreset(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-lg px-4 py-2.5 text-cyan-50 font-mono focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder-zinc-700"
              placeholder="e.g., my_preset"
            />
            <p className="text-xs text-zinc-500">
              You must create an unsigned upload preset in your Cloudinary settings.
            </p>
          </div>
        </div>
        
        <div className="p-5 border-t border-white/10 flex justify-end space-x-3 bg-black/50">
          <button 
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors uppercase tracking-wider"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="px-5 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-sm font-medium rounded-lg transition-all uppercase tracking-wider hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]"
          >
            Save Config
          </button>
        </div>
      </div>
    </div>
  );
}
