
import React, { useState, useRef } from 'react';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  onGenerate: (imageFile: File, prompt: string) => void;
  error: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onGenerate, error }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };

  const handleDragEnter = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (imageFile && prompt) {
      onGenerate(imageFile, prompt);
    }
  };

  return (
    <div className="w-full max-w-2xl bg-gray-800 rounded-xl shadow-2xl p-6 sm:p-8 space-y-6 border border-gray-700 transition-all duration-300 ease-in-out">
      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="file-upload" className="block text-sm font-medium text-gray-300 mb-2">
            1. Upload Image
          </label>
          <label
            className={`flex justify-center w-full h-64 px-4 transition-all duration-200 bg-gray-900/50 border-2 ${
              imagePreview
                ? 'border-cyan-500'
                : isDragging
                ? 'border-cyan-400 bg-gray-800 scale-[1.02]'
                : 'border-gray-600 border-dashed'
            } rounded-md appearance-none cursor-pointer hover:border-cyan-400 focus:outline-none focus-within:ring-2 focus-within:ring-cyan-500 focus-within:border-cyan-500`}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="h-full w-full object-contain" />
            ) : (
              <span className="flex items-center space-x-2 pointer-events-none">
                <UploadIcon
                  className={`w-6 h-6 transition-colors duration-300 ${
                    isDragging ? 'text-cyan-400' : 'text-gray-500'
                  }`}
                />
                <span className="font-medium text-gray-400">
                  {isDragging ? (
                    <span className="text-cyan-400">Drop to upload!</span>
                  ) : (
                    <>
                      Drop an image, or <span className="text-cyan-400">click to browse</span>
                    </>
                  )}
                </span>
              </span>
            )}
            <input
              id="file-upload"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
        </div>

        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
            2. Describe the Object to Model
          </label>
          <input
            id="prompt"
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'the red coffee mug'"
            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={!imageFile || !prompt}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300"
        >
          Generate 3D Model
        </button>
      </form>
    </div>
  );
};
