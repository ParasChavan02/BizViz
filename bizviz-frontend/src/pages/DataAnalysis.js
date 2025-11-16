import React, { useState } from 'react';
import { Upload, BarChart3, FileText, TrendingUp, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import FileUpload from '../components/FileUpload';
import ChartVisualization from '../components/ChartVisualization';

const DataAnalysis = () => {
  const { state, actions, hasAnalysis } = useApp();
  const [selectedFile, setSelectedFile] = useState(state.uploadedFile);
  const [dataGoal, setDataGoal] = useState('');

  const handleFileSelect = (file) => {
    setSelectedFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    
    try {
      await actions.analyzeFile(selectedFile, dataGoal);
    } catch (error) {
      console.error('Analysis failed:', error);
    }
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Upload className="h-6 w-6 text-primary-600" />
          <h1 className="text-2xl font-bold text-secondary-900">Data Analysis</h1>
        </div>
        <p className="text-secondary-600">
          Upload your CSV or Excel file to get automated analysis, insights, and visualizations.
        </p>
      </div>

      {/* File Upload Section */}
      <div className="card">
        <h2 className="text-lg font-semibold text-secondary-900 mb-4">Upload Your Data</h2>
        
        <FileUpload
          onFileSelect={handleFileSelect}
          selectedFile={selectedFile}
          onRemoveFile={handleRemoveFile}
          isLoading={state.isLoading}
        />
        
        {selectedFile && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Analysis Goal (Optional):
              </label>
              <textarea
                className="textarea h-20"
                placeholder="Describe what you want to analyze or discover in your data..."
                value={dataGoal}
                onChange={(e) => setDataGoal(e.target.value)}
              />
            </div>
            
            <button
              onClick={handleAnalyze}
              disabled={state.isLoading}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.isLoading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <BarChart3 className="h-4 w-4" />
              )}
              <span>{state.isLoading ? 'Analyzing...' : 'Analyze Data'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Analysis Results */}
      {hasAnalysis && (
        <>
          {/* Data Overview */}
          <div className="card">
            <h2 className="text-lg font-semibold text-secondary-900 mb-4">Data Overview</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-secondary-50 rounded-lg">
                <p className="text-2xl font-bold text-secondary-900">
                  {formatNumber(state.analysisResult.analysis.shape[0])}
                </p>
                <p className="text-sm text-secondary-600">Rows</p>
              </div>
              
              <div className="text-center p-4 bg-secondary-50 rounded-lg">
                <p className="text-2xl font-bold text-secondary-900">
                  {formatNumber(state.analysisResult.analysis.shape[1])}
                </p>
                <p className="text-sm text-secondary-600">Columns</p>
              </div>
              
              <div className="text-center p-4 bg-secondary-50 rounded-lg">
                <p className="text-2xl font-bold text-secondary-900">
                  {state.analysisResult.analysis.numeric_columns?.length || 0}
                </p>
                <p className="text-sm text-secondary-600">Numeric</p>
              </div>
              
              <div className="text-center p-4 bg-secondary-50 rounded-lg">
                <p className="text-2xl font-bold text-secondary-900">
                  {state.analysisResult.analysis.categorical_columns?.length || 0}
                </p>
                <p className="text-sm text-secondary-600">Categorical</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h3 className="font-medium text-secondary-900 mb-2">All Columns</h3>
                <div className="max-h-32 overflow-y-auto">
                  {state.analysisResult.analysis.columns?.map((col, index) => (
                    <span key={index} className="inline-block px-2 py-1 bg-secondary-100 text-secondary-700 rounded text-xs mr-1 mb-1">
                      {col}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-secondary-900 mb-2">Numeric Columns</h3>
                <div className="max-h-32 overflow-y-auto">
                  {state.analysisResult.analysis.numeric_columns?.map((col, index) => (
                    <span key={index} className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs mr-1 mb-1">
                      {col}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-secondary-900 mb-2">Categorical Columns</h3>
                <div className="max-h-32 overflow-y-auto">
                  {state.analysisResult.analysis.categorical_columns?.map((col, index) => (
                    <span key={index} className="inline-block px-2 py-1 bg-green-100 text-green-700 rounded text-xs mr-1 mb-1">
                      {col}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Insights */}
          {state.analysisResult.insights?.length > 0 && (
            <div className="card">
              <h2 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-primary-600" />
                Key Insights
              </h2>
              
              <div className="space-y-4">
                {state.analysisResult.insights.map((insight, index) => (
                  <div key={index} className="border-l-4 border-primary-400 bg-primary-50 p-4 rounded-r-lg">
                    <h3 className="font-semibold text-primary-900 mb-2">
                      {insight.title}
                    </h3>
                    <p className="text-primary-800 mb-2">
                      {insight.insight}
                    </p>
                    {insight.recommendation && (
                      <p className="text-sm text-primary-700 font-medium">
                        💡 {insight.recommendation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Charts */}
          {state.charts?.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-6 w-6 text-primary-600" />
                <h2 className="text-lg font-semibold text-secondary-900">
                  Generated Visualizations ({state.charts.length})
                </h2>
              </div>
              
              {state.charts.map((chart, index) => (
                <ChartVisualization
                  key={index}
                  chart={chart}
                  index={index}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Empty State */}
      {!hasAnalysis && !state.isLoading && !selectedFile && (
        <div className="card text-center py-12">
          <FileText className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-secondary-900 mb-2">
            No data uploaded yet
          </h3>
          <p className="text-secondary-600 mb-6">
            Upload a CSV or Excel file to get started with automated analysis and visualization.
          </p>
          <div className="max-w-md mx-auto">
            <FileUpload
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
              onRemoveFile={handleRemoveFile}
              isLoading={state.isLoading}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DataAnalysis;