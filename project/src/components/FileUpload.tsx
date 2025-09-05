import React, { useCallback, useState } from 'react';
import { Upload, FileVideo, Image, AlertCircle, Eye, Brain } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

export function FileUpload({ onFileSelect }: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    setError(null);

    const files = Array.from(e.dataTransfer.files);
    const file = files[0];

    if (!file) return;

    if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
      onFileSelect(file);
    } else {
      setError('Please select a valid image or video file');
    }
  }, [onFileSelect]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setError(null);
      onFileSelect(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">
          Multimodal Deepfake Detection
        </h1>
        <p className="text-xl text-gray-300 mb-2">
          Advanced AI-powered detection for images and videos using deep learning models
        </p>
        <p className="text-gray-400">
          Upload your images or videos to detect potential deepfake manipulations
        </p>
      </div>

      <div
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
          isDragOver
            ? 'border-blue-400 bg-blue-500/10 scale-105'
            : 'border-gray-600 hover:border-gray-500'
        }`}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full">
            <Upload className="w-12 h-12 text-white" />
          </div>
        </div>

        <h3 className="text-2xl font-semibold text-white mb-4">
          Drop your files here or click to browse
        </h3>
        
        <p className="text-gray-400 mb-6">
          Supports JPG, PNG, GIF, MP4, AVI, MOV, and other common formats
        </p>

        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="image/*,video/*"
          onChange={handleFileInput}
        />
        
        <label
          htmlFor="file-upload"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 cursor-pointer"
        >
          <Upload className="w-5 h-5 mr-2" />
          Select File
        </label>

        {error && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-center text-red-400">
            <AlertCircle className="w-5 h-5 mr-2" />
            {error}
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div className="flex items-center mb-4">
            <Image className="w-8 h-8 text-blue-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Image Analysis</h3>
          </div>
          <ul className="text-gray-400 space-y-2">
            <li>• Face swap detection</li>
            <li>• Facial expression manipulation</li>
            <li>• Identity verification</li>
            <li>• Pixel-level anomaly detection</li>
          </ul>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div className="flex items-center mb-4">
            <FileVideo className="w-8 h-8 text-purple-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Video Analysis</h3>
          </div>
          <ul className="text-gray-400 space-y-2">
            <li>• Temporal consistency analysis</li>
            <li>• Lip-sync synchronization</li>
            <li>• Frame-by-frame detection</li>
            <li>• Motion pattern analysis</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-6">
        <div className="flex items-center mb-4">
          <Brain className="w-8 h-8 text-blue-400 mr-3" />
          <h3 className="text-lg font-semibold text-white">AI Technology</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <Eye className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <p className="text-white font-medium">MTCNN</p>
            <p className="text-gray-400">Multi-Task CNN</p>
          </div>
          <div className="text-center">
            <Brain className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <p className="text-white font-medium">Transformers</p>
            <p className="text-gray-400">Attention Mechanisms</p>
          </div>
          <div className="text-center">
            <FileVideo className="w-6 h-6 text-green-400 mx-auto mb-2" />
            <p className="text-white font-medium">Multi-Modal</p>
            <p className="text-gray-400">Fusion Analysis</p>
          </div>
        </div>
      </div>
    </div>
  );
}