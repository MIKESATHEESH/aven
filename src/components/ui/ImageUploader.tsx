'use client';

import { useState, useRef } from 'react';
import { Upload, X, Loader } from 'lucide-react';

interface Props {
  onUpload: (url: string) => void;
  label?: string;
}

async function compressImage(file: File, maxWidth = 1200, quality = 0.85): Promise<Blob> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        // Scale down if too large
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => resolve(blob!), 'image/jpeg', quality);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function ImageUploader({ onUpload, label = 'Upload Image' }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File too large. Max 10MB.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Compress the image
      const compressed = await compressImage(file);
      const originalMB = (file.size / 1024 / 1024).toFixed(1);
      const compressedMB = (compressed.size / 1024 / 1024).toFixed(1);

      // Show preview
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(compressed);

      // Convert to base64 data URL for use as image src
      // In production with Supabase Storage, you'd upload here
      // For now we give the compressed preview URL
      const dataReader = new FileReader();
      dataReader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        onUpload(dataUrl);
        setLoading(false);
        console.log(`Compressed: ${originalMB}MB → ${compressedMB}MB`);
      };
      dataReader.readAsDataURL(compressed);
    } catch (err) {
      setError('Failed to process image');
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
      />

      {preview ? (
        <div className="relative">
          <img src={preview} alt="Preview" className="w-full h-32 object-cover border border-[rgba(201,168,76,0.15)]" />
          <button
            onClick={() => { setPreview(''); onUpload(''); }}
            className="absolute top-2 right-2 w-6 h-6 bg-[#080808]/80 flex items-center justify-center text-white/50 hover:text-white"
          >
            <X size={12} />
          </button>
          <div className="absolute bottom-2 left-2 bg-[#080808]/80 text-[#C9A84C] text-[8px] tracking-wide px-2 py-1">
            ✓ Compressed & Ready
          </div>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          disabled={loading}
          className="w-full border border-dashed border-[rgba(201,168,76,0.2)] hover:border-[rgba(201,168,76,0.4)] transition-colors py-6 flex flex-col items-center gap-2 bg-[#0a0a0a]"
        >
          {loading
            ? <Loader size={18} className="text-[#C9A84C] opacity-60 animate-spin" />
            : <Upload size={18} className="text-[#C9A84C] opacity-40" />
          }
          <span className="text-[9px] tracking-[0.25em] uppercase text-white/25">
            {loading ? 'Compressing…' : label}
          </span>
          <span className="text-[8px] text-white/15">Auto-compressed for fast loading</span>
        </button>
      )}

      {error && <p className="text-red-400/60 text-[9px] mt-2">{error}</p>}
    </div>
  );
}
