import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { ProcessingView } from './components/ProcessingView';
import { ResultsView } from './components/ResultsView';
import { generateMockResult } from './data/mockResults';
import { AnalysisResult } from './types';

type AppState = 'upload' | 'processing' | 'results';

function App() {
  const [currentState, setCurrentState] = useState<AppState>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    // Create URL for the uploaded file to display it later
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    setCurrentState('processing');
  };

  const handleProcessingComplete = () => {
    if (selectedFile) {
      const fileType = selectedFile.type.startsWith('video/') ? 'video' : 
                      selectedFile.type.startsWith('image/') ? 'image' : 'video';
      const result = generateMockResult(selectedFile.name, fileType);
      setAnalysisResult(result);
      setCurrentState('results');
    }
  };

  const handleReset = () => {
    setCurrentState('upload');
    setSelectedFile(null);
    if (fileUrl) {
      URL.revokeObjectURL(fileUrl);
      setFileUrl(null);
    }
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {currentState === 'upload' && (
          <FileUpload onFileSelect={handleFileSelect} />
        )}
        
        {currentState === 'processing' && selectedFile && (
          <ProcessingView 
            filename={selectedFile.name}
            onComplete={handleProcessingComplete}
          />
        )}
        
        {currentState === 'results' && analysisResult && fileUrl && (
          <ResultsView 
            result={analysisResult}
            fileUrl={fileUrl}
            onReset={handleReset}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-gray-400 border-t border-gray-800">
        <p className="mb-2">
          Multimodal Deepfake Detection System • Research Project
        </p>
        <p className="text-sm">
          Powered by MTCNN and Transformer architectures for image and video analysis
        </p>
      </footer>
    </div>
  );
}

export default App;