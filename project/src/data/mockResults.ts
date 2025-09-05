import { AnalysisResult } from '../types';

export function generateMockResult(filename: string, fileType: 'image' | 'video'): AnalysisResult {
  // Simulate different levels of deepfake detection
  const scenarios = [
    // High confidence deepfake
    {
      overallConfidence: 94,
      isDeepfake: true,
      visualAnalysis: {
        confidence: 94,
        manipulationDetected: true,
        regions: [
          {
            id: '1',
            x: 35,
            y: 20,
            width: 30,
            height: 40,
            confidence: 94,
            type: 'face_swap' as const,
            description: 'High probability face swap detected - facial features inconsistent with lighting and perspective'
          },
          {
            id: '2',
            x: 30,
            y: 45,
            width: 40,
            height: 15,
            confidence: 87,
            type: fileType === 'video' ? 'expression_manipulation' as const : 'pixel_manipulation' as const,
            description: fileType === 'video' 
              ? 'Facial expression manipulation detected in mouth region'
              : 'Pixel-level inconsistencies detected around facial boundaries'
          }
        ]
      }
    },
    // Medium confidence deepfake
    {
      overallConfidence: 73,
      isDeepfake: true,
      visualAnalysis: {
        confidence: 78,
        manipulationDetected: true,
        regions: [
          {
            id: '1',
            x: 40,
            y: 25,
            width: 25,
            height: 35,
            confidence: 78,
            type: 'identity_swap' as const,
            description: 'Possible identity manipulation - subtle inconsistencies in facial structure'
          }
        ]
      }
    },
    // Low confidence / authentic
    {
      overallConfidence: 18,
      isDeepfake: false,
      visualAnalysis: {
        confidence: 18,
        manipulationDetected: false,
        regions: []
      }
    }
  ];

  // Randomly select a scenario (weighted towards deepfake for demo purposes)
  const rand = Math.random();
  const selectedScenario = rand < 0.4 ? scenarios[0] : rand < 0.7 ? scenarios[1] : scenarios[2];

  return {
    id: Math.random().toString(36).substr(2, 9),
    filename,
    fileType,
    timestamp: new Date(),
    ...selectedScenario
  };
}