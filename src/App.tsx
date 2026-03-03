import React, { useState, useEffect, useRef } from 'react';
import { Settings, Upload, Download, Image as ImageIcon, Loader2, X } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { SettingsModal } from './components/SettingsModal';
import { Transformations, defaultTransformations, buildCloudinaryUrl, uploadToCloudinary } from './lib/cloudinary';

export default function App() {
  const [transformations, setTransformations] = useState<Transformations>(defaultTransformations);
  const [cloudName, setCloudName] = useState<string>('demo');
  const [uploadPreset, setUploadPreset] = useState<string>('');
  const [publicId, setPublicId] = useState<string>('sample'); // Default demo image
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedCloudName = localStorage.getItem('cld_cloudName');
    const savedUploadPreset = localStorage.getItem('cld_uploadPreset');
    const savedPublicId = localStorage.getItem('cld_publicId');
    
    if (savedCloudName) setCloudName(savedCloudName);
    if (savedUploadPreset) setUploadPreset(savedUploadPreset);
    if (savedPublicId) setPublicId(savedPublicId);
  }, []);

  const handleSaveSettings = (newCloudName: string, newUploadPreset: string) => {
    setCloudName(newCloudName);
    setUploadPreset(newUploadPreset);
    localStorage.setItem('cld_cloudName', newCloudName);
    localStorage.setItem('cld_uploadPreset', newUploadPreset);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!cloudName || !uploadPreset || cloudName === 'demo') {
      setError('Please configure your Cloudinary Cloud Name and Upload Preset in Settings first.');
      setIsSettingsOpen(true);
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const result = await uploadToCloudinary(file, cloudName, uploadPreset);
      setPublicId(result.public_id);
      localStorage.setItem('cld_publicId', result.public_id);
      setTransformations(defaultTransformations); // Reset transformations for new image
    } catch (err: any) {
      setError(err.message || 'Failed to upload image');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDownload = async () => {
    try {
      const url = buildCloudinaryUrl(cloudName, publicId, transformations);
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `edited-${publicId}.${transformations.format === 'auto' ? 'jpg' : transformations.format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      setError('Failed to download image. Note: Cross-origin restrictions might apply to demo accounts.');
    }
  };

  const imageUrl = buildCloudinaryUrl(cloudName, publicId, transformations);

  return (
    <div className="flex h-full w-full bg-black text-zinc-50 overflow-hidden font-sans selection:bg-cyan-500/30">
      {/* Background grid effect matching parent site */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Sidebar Controls */}
      <Sidebar 
        transformations={transformations}
        onChange={(t) => setTransformations(prev => ({ ...prev, ...t }))}
        onReset={() => setTransformations(defaultTransformations)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Top Navigation */}
        <header className="h-16 border-b border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-cyan-500/10 border border-cyan-500/30 rounded-lg flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.2)]">
              <ImageIcon size={18} className="text-cyan-400" />
            </div>
            <h1 className="font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase text-sm">
              Photo Editor Module
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-zinc-400 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-colors"
              title="System Config"
            >
              <Settings size={18} />
            </button>
            
            <div className="h-6 w-px bg-white/10"></div>

            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden" 
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="flex items-center space-x-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 text-sm font-medium rounded-lg transition-all uppercase tracking-wider disabled:opacity-50"
            >
              {isUploading ? <Loader2 size={16} className="animate-spin text-cyan-400" /> : <Upload size={16} />}
              <span>{isUploading ? 'Uploading' : 'Upload'}</span>
            </button>

            <button 
              onClick={handleDownload}
              className="flex items-center space-x-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-sm font-medium rounded-lg transition-all uppercase tracking-wider hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>
        </header>

        {/* Workspace */}
        <main className="flex-1 relative overflow-hidden flex flex-col">
          {error && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-2 rounded-lg text-sm flex items-center shadow-[0_0_15px_rgba(239,68,68,0.2)] backdrop-blur-md font-mono">
              <span>{'>_'} ERROR: {error}</span>
              <button onClick={() => setError(null)} className="ml-3 hover:text-red-300">
                <X size={14} />
              </button>
            </div>
          )}

          {/* Image Container */}
          <div className="flex-1 p-8 flex items-center justify-center relative">
            {/* Subtle radial gradient behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.05)_0%,rgba(0,0,0,0)_70%)] blur-3xl pointer-events-none"></div>
            
            <div className="relative max-w-full max-h-full flex items-center justify-center p-1 rounded-xl border border-white/5 bg-black/50 backdrop-blur-sm shadow-2xl group">
              {/* Corner accents */}
              <div className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <img 
                src={imageUrl} 
                alt="Edited preview" 
                className="max-w-full max-h-[calc(100vh-10rem)] object-contain transition-all duration-300 rounded-lg"
                crossOrigin="anonymous"
              />
            </div>
          </div>
          
          {/* Status Bar */}
          <div className="h-8 bg-zinc-950/80 backdrop-blur-md border-t border-white/10 flex items-center px-4 shrink-0">
            <div className="text-xs text-cyan-500/70 font-mono truncate flex items-center gap-2">
              <span className="animate-pulse">●</span>
              {imageUrl}
            </div>
          </div>
        </main>
      </div>

      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        cloudName={cloudName}
        uploadPreset={uploadPreset}
        onSave={handleSaveSettings}
      />
    </div>
  );
}
