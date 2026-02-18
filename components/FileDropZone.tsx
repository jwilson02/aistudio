import React, { useCallback, useRef } from 'react';
import { UploadIcon } from './icons';

interface FileDropZoneProps {
  imagePreview: string | null;
  onFileSelect: (file: File) => void;
}

/**
 * FileDropZone component handles the file drag-and-drop and selection UI.
 * Wrapped in React.memo to prevent unnecessary re-renders when parent state (like prompt text) changes.
 */
export const FileDropZone: React.FC<FileDropZoneProps> = React.memo(({ imagePreview, onFileSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  }, []);

  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  return (
    <div>
      <label htmlFor="file-upload" className="block text-sm font-medium text-gray-300 mb-2">
        1. Upload Image
      </label>
      <label
        className={`flex justify-center w-full h-64 px-4 transition bg-gray-900/50 border-2 ${
          imagePreview ? 'border-cyan-500' : 'border-gray-600 border-dashed'
        } rounded-md appearance-none cursor-pointer hover:border-cyan-400 focus:outline-none`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {imagePreview ? (
          <img src={imagePreview} alt="Preview" className="h-full w-full object-contain" />
        ) : (
          <span className="flex items-center space-x-2">
            <UploadIcon className="w-6 h-6 text-gray-500" />
            <span className="font-medium text-gray-400">
              Drop an image, or <span className="text-cyan-400">click to browse</span>
            </span>
          </span>
        )}
        <input
          id="file-upload"
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>
    </div>
  );
});

FileDropZone.displayName = 'FileDropZone';
