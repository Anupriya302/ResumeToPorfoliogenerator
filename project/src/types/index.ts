export interface AnalysisResult {
  id: string;
  filename: string;
  fileType: 'image' | 'video';
  overallConfidence: number;
  isDeepfake: boolean;
  visualAnalysis: {
    confidence: number;
    manipulationDetected: boolean;
    regions: DetectedRegion[];
  };
  timestamp: Date;
}

export interface DetectedRegion {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
  type: 'face_swap' | 'expression_manipulation' | 'identity_swap' | 'pixel_manipulation';
  description: string;
}

export interface ProcessingStage {
  name: string;
  completed: boolean;
  progress: number;
}