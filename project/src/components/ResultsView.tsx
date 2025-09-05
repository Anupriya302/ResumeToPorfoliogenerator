import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Download, Eye, MapPin, TrendingUp, Image as ImageIcon, FileVideo } from 'lucide-react';
import { AnalysisResult } from '../types';

interface ResultsViewProps {
  result: AnalysisResult;
  fileUrl: string;
  onReset: () => void;
}

export function ResultsView({ result, fileUrl, onReset }: ResultsViewProps) {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-red-400 bg-red-500/10 border-red-500/20';
    if (confidence >= 60) return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
    return 'text-green-400 bg-green-500/10 border-green-500/20';
  };

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 80) return 'High Risk';
    if (confidence >= 60) return 'Medium Risk';
    return 'Low Risk';
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          {result.isDeepfake ? (
            <AlertTriangle className="w-16 h-16 text-red-400" />
          ) : (
            <CheckCircle className="w-16 h-16 text-green-400" />
          )}
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">
          Analysis Complete: {result.filename}
        </h2>
        <div className="flex items-center justify-center mb-4">
          {result.fileType === 'image' ? (
            <ImageIcon className="w-6 h-6 text-blue-400 mr-2" />
          ) : (
            <FileVideo className="w-6 h-6 text-purple-400 mr-2" />
          )}
          <span className="text-gray-400 capitalize">{result.fileType} Analysis</span>
        </div>
        <div className={`inline-flex items-center px-6 py-3 rounded-full border ${
          result.isDeepfake 
            ? 'text-red-400 bg-red-500/10 border-red-500/20' 
            : 'text-green-400 bg-green-500/10 border-green-500/20'
        }`}>
          <span className="text-2xl font-bold">
            {result.isDeepfake ? 'DEEPFAKE DETECTED' : 'AUTHENTIC CONTENT'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Overall Analysis */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 mb-6">
            <h3 className="text-xl font-semibold text-white mb-4">Overall Analysis</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Confidence Score</span>
                <span className={`font-bold text-lg ${
                  result.overallConfidence >= 80 ? 'text-red-400' : 
                  result.overallConfidence >= 60 ? 'text-yellow-400' : 'text-green-400'
                }`}>
                  {result.overallConfidence}%
                </span>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-500 ${
                    result.overallConfidence >= 80 ? 'bg-red-600' : 
                    result.overallConfidence >= 60 ? 'bg-yellow-600' : 'bg-green-600'
                  }`}
                  style={{ width: `${result.overallConfidence}%` }}
                />
              </div>
              
              <div className={`p-3 rounded-lg border ${getConfidenceColor(result.overallConfidence)}`}>
                <div className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  <span className="font-medium">{getConfidenceLabel(result.overallConfidence)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Details */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 mb-6">
            <div className="flex items-center mb-4">
              <Eye className="w-6 h-6 text-blue-400 mr-3" />
              <h3 className="text-xl font-semibold text-white">Technical Analysis</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Model Confidence</span>
                <span className="font-bold text-blue-400">
                  {result.visualAnalysis.confidence}%
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Status</span>
                <span className={`font-medium ${
                  result.visualAnalysis.manipulationDetected ? 'text-red-400' : 'text-green-400'
                }`}>
                  {result.visualAnalysis.manipulationDetected ? 'Manipulated' : 'Authentic'}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-400">File Type</span>
                <span className="font-medium text-white capitalize">
                  {result.fileType}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={onReset}
              className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
            >
              Analyze Another File
            </button>
            
            <button className="w-full px-4 py-3 bg-gray-700 text-white font-medium rounded-lg hover:bg-gray-600 transition-all duration-200 flex items-center justify-center">
              <Download className="w-5 h-5 mr-2" />
              Export Report
            </button>
          </div>
        </div>

        {/* Visual Analysis */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="flex items-center mb-6">
              {result.fileType === 'image' ? (
                <ImageIcon className="w-6 h-6 text-blue-400 mr-3" />
              ) : (
                <FileVideo className="w-6 h-6 text-purple-400 mr-3" />
              )}
              <h3 className="text-xl font-semibold text-white">
                {result.fileType === 'image' ? 'Image' : 'Video'} Analysis
              </h3>
              <span className="ml-auto text-blue-400 font-medium">
                {result.visualAnalysis.confidence}% Confidence
              </span>
            </div>

            {/* Actual File Display with Detected Regions */}
            <div className="relative bg-gray-900 rounded-lg mb-6 overflow-hidden">
              {result.fileType === 'image' ? (
                <img 
                  src={fileUrl} 
                  alt={result.filename}
                  className="w-full h-auto max-h-96 object-contain"
                />
              ) : (
                <video 
                  src={fileUrl} 
                  className="w-full h-auto max-h-96 object-contain"
                  controls
                  preload="metadata"
                />
              )}

              {/* Detected Region Overlays */}
              {result.visualAnalysis.regions.map((region) => (
                <div
                  key={region.id}
                  className={`absolute border-2 cursor-pointer transition-all duration-200 ${
                    selectedRegion === region.id 
                      ? 'border-red-400 bg-red-400/20' 
                      : 'border-red-500 hover:border-red-400'
                  }`}
                  style={{
                    left: `${region.x}%`,
                    top: `${region.y}%`,
                    width: `${region.width}%`,
                    height: `${region.height}%`,
                  }}
                  onClick={() => setSelectedRegion(region.id)}
                >
                  <div className="absolute -top-8 left-0 bg-red-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {region.confidence}% - {region.type.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>

            {/* Detected Regions List */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Detected Manipulations ({result.visualAnalysis.regions.length})
              </h4>
              
              {result.visualAnalysis.regions.length === 0 ? (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-center">
                  <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <p className="text-green-400 font-medium">No manipulations detected</p>
                  <p className="text-gray-400 text-sm">The {result.fileType} appears to be authentic</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {result.visualAnalysis.regions.map((region) => (
                    <div
                      key={region.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                        selectedRegion === region.id
                          ? 'border-red-400 bg-red-500/10'
                          : 'border-gray-600 hover:border-gray-500 bg-gray-800/30'
                      }`}
                      onClick={() => setSelectedRegion(region.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-white capitalize">
                          {region.type.replace('_', ' ')}
                        </span>
                        <span className="text-red-400 font-bold">{region.confidence}%</span>
                      </div>
                      
                      <p className="text-gray-400 text-sm mb-2">{region.description}</p>
                      
                      <div className="text-xs text-gray-500">
                        Position: ({region.x}%, {region.y}%) • Size: {region.width}% × {region.height}%
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}