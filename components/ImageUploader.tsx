import React, { useState, useCallback } from 'react';
import { FileDropZone } from './FileDropZone';

interface ImageUploaderProps {
  onGenerate: (imageFile: File, prompt: string) => void;
  error: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onGenerate, error }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');

  // Optimize: Memoize file selection to keep the callback stable for FileDropZone.
  // This prevents the FileDropZone from re-rendering on every keystroke in the prompt input.
  const handleFileSelect = useCallback((file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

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
        {/* Pass stable props to FileDropZone to leverage React.memo */}
        <FileDropZone
            imagePreview={imagePreview}
            onFileSelect={handleFileSelect}
        />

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
