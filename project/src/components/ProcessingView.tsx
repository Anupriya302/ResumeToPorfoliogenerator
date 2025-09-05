import React, { useEffect, useState } from 'react';
import { Brain, Eye, Shield, CheckCircle, Clock, Image, FileVideo } from 'lucide-react';
import { ProcessingStage } from '../types';

interface ProcessingViewProps {
  filename: string;
  onComplete: () => void;
}

export function ProcessingView({ filename, onComplete }: ProcessingViewProps) {
  const [stages, setStages] = useState<ProcessingStage[]>([
    { name: 'File preprocessing and validation', completed: false, progress: 0 },
    { name: 'Feature extraction using MTCNN', completed: false, progress: 0 },
    { name: 'Deep learning model analysis', completed: false, progress: 0 },
    { name: 'Transformer-based pattern detection', completed: false, progress: 0 },
    { name: 'Anomaly detection and scoring', completed: false, progress: 0 },
    { name: 'Generating detailed report', completed: false, progress: 0 },
  ]);

  const [currentStage, setCurrentStage] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStages(prevStages => {
        const newStages = [...prevStages];
        const current = newStages[currentStage];
        
        if (current && !current.completed) {
          current.progress = Math.min(current.progress + Math.random() * 15, 100);
          
          if (current.progress >= 100) {
            current.completed = true;
            if (currentStage < newStages.length - 1) {
              setCurrentStage(prev => prev + 1);
            }
          }
        }
        
        const completedStages = newStages.filter(s => s.completed).length;
        const totalProgress = (completedStages / newStages.length) * 100;
        setOverallProgress(totalProgress);
        
        if (completedStages === newStages.length) {
          setTimeout(onComplete, 1000);
        }
        
        return newStages;
      });
    }, 200);

    return () => clearInterval(timer);
  }, [currentStage, onComplete]);

  const getStageIcon = (index: number) => {
    switch (index) {
      case 0: return <Shield className="w-6 h-6" />;
      case 1: return <Eye className="w-6 h-6" />;
      case 2: return <Brain className="w-6 h-6" />;
      case 3: return <Brain className="w-6 h-6" />;
      case 4: return <Shield className="w-6 h-6" />;
      case 5: return <CheckCircle className="w-6 h-6" />;
      default: return <Clock className="w-6 h-6" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">
          Analyzing: {filename}
        </h2>
        <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
          <div 
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <p className="text-gray-400">
          {overallProgress.toFixed(0)}% Complete • Processing with MTCNN and Transformer models
        </p>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
        <div className="space-y-6">
          {stages.map((stage, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className={`flex-shrink-0 p-3 rounded-full transition-all duration-300 ${
                stage.completed 
                  ? 'bg-green-600 text-white' 
                  : index === currentStage 
                    ? 'bg-blue-600 text-white animate-pulse' 
                    : 'bg-gray-700 text-gray-400'
              }`}>
                {getStageIcon(index)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`font-medium ${
                    stage.completed ? 'text-green-400' : 'text-white'
                  }`}>
                    {stage.name}
                  </h3>
                  <span className="text-sm text-gray-400">
                    {stage.completed ? 'Complete' : `${stage.progress.toFixed(0)}%`}
                  </span>
                </div>
                
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      stage.completed 
                        ? 'bg-green-600' 
                        : 'bg-gradient-to-r from-blue-600 to-purple-600'
                    }`}
                    style={{ width: `${stage.completed ? 100 : stage.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 text-center">
          <Brain className="w-12 h-12 text-blue-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">MTCNN</h3>
          <p className="text-gray-400">Multi-Task Cascaded Networks</p>
        </div>
        
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-6 text-center">
          <Eye className="w-12 h-12 text-purple-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Transformers</h3>
          <p className="text-gray-400">Attention-based Analysis</p>
        </div>
        
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 text-center">
          <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Detection</h3>
          <p className="text-gray-400">Real-time Processing</p>
        </div>
      </div>
    </div>
  );
}