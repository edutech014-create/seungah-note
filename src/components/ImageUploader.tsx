'use client';

import { useRef, useState, DragEvent, ChangeEvent } from 'react';

const PLACEHOLDER_IMAGE = 'https://www.fitpetmall.com/wp-content/uploads/2023/10/shutterstock_1844153299-1024x683-1.png';

interface Props {
  image: File | null;
  onImageChange: (file: File | null) => void;
}

export default function ImageUploader({ image, onImageChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    onImageChange(file);
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    onImageChange(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  if (preview && image) {
    return (
      <div className="relative">
        <div className="relative rounded-xl overflow-hidden border-2 border-gray-200 shadow-md">
          <img src={preview} alt="업로드된 문제" className="w-full max-h-80 object-contain bg-white" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span className="text-white text-sm font-medium bg-black/40 rounded-lg px-3 py-1 backdrop-blur-sm">
              📎 {image.name}
            </span>
            <button
              onClick={handleRemove}
              className="bg-red-500/80 hover:bg-red-600 text-white rounded-full px-3 py-1 text-sm font-bold backdrop-blur-sm transition"
            >
              ✕ 삭제
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 ${isDragging ? 'scale-[1.02]' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
      <img
        src={PLACEHOLDER_IMAGE}
        alt="문제 사진 업로드"
        className="w-full max-h-72 object-cover opacity-50"
      />
      <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-200 ${isDragging ? 'bg-black/50' : 'bg-black/30 hover:bg-black/40'}`}>
        <span className="text-5xl mb-3">{isDragging ? '📥' : '📷'}</span>
        <p className="text-white text-lg font-bold drop-shadow">
          {isDragging ? '여기에 놓아주세요!' : '문제 사진을 드래그하거나 클릭하세요'}
        </p>
        <p className="text-white/70 text-sm mt-1">JPG, PNG, WEBP 등 이미지 파일 지원</p>
      </div>
    </div>
  );
}
