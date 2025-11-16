import React, { useState } from 'react';
import { Target, Send, Download, RefreshCw, Copy, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Recommendations = () => {
  const { state, actions, hasRecommendations } = useApp();
  const [dataGoal, setDataGoal] = useState(state.dataGoal || '');
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleAnalyze = async () => {
    if (!dataGoal.trim()) return;
    
    try {
      actions.setDataGoal(dataGoal);
      await actions.getRecommendations(dataGoal);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
    }
  };

  const handleCopyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleDownloadJSON = () => {
    if (!state.recommendations) return;
    
    const dataStr = JSON.stringify(state.recommendations, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'chart-recommendations.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const exampleGoals = [
    "Compare monthly sales across regions",
    "Show revenue growth trend over 5 years",
    "Display customer age distribution",
    "Analyze market share by product category",
    "Show relationship between advertising spend and sales"
  ];

  const getIntentIcon = (intent) => {
    const icons = {
      comparison: '⚖️',
      trend: '📈',
      distribution: '📊',
      proportion: '🥧',
      relationship: '🔗'
    };
    return icons[intent] || '📊';
  };

  const getIntentDescription = (intent) => {
    const descriptions = {
      comparison: 'Comparing values across different categories',
      trend: 'Showing changes and patterns over time',
      distribution: 'Displaying data spread and frequency',
      proportion: 'Showing parts of a whole or percentages',
      relationship: 'Examining correlations between variables'
    };
    return descriptions[intent] || 'General data visualization';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Target className="h-6 w-6 text-primary-600" />
          <h1 className="text-2xl font-bold text-secondary-900">Chart Recommendations</h1>
        </div>
        <p className="text-secondary-600">
          Describe your data visualization goal and get intelligent chart recommendations 
          with specific design constraints.
        </p>
      </div>

      {/* Input Section */}
      <div className="card">
        <h2 className="text-lg font-semibold text-secondary-900 mb-4">Your Data Goal</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Describe what you want to communicate with your data:
            </label>
            <textarea
              className="textarea h-24"
              placeholder="Example: Compare monthly sales across regions to identify top-performing markets..."
              value={dataGoal}
              onChange={(e) => setDataGoal(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleAnalyze}
              disabled={!dataGoal.trim() || state.isLoading}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.isLoading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span>{state.isLoading ? 'Analyzing...' : 'Get Recommendations'}</span>
            </button>
            
            <button
              onClick={() => setDataGoal('')}
              className="btn-secondary"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Example goals */}
        <div className="mt-6">
          <h3 className="text-sm font-medium text-secondary-700 mb-2">💡 Try these examples:</h3>
          <div className="flex flex-wrap gap-2">
            {exampleGoals.map((example, index) => (
              <button
                key={index}
                onClick={() => setDataGoal(example)}
                className="text-xs px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full hover:bg-secondary-200 transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Section */}
      {hasRecommendations && (
        <>
          {/* Detected Intent */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-secondary-900">Detected Intent</h2>
              {state.recommendations && (
                <button
                  onClick={handleDownloadJSON}
                  className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  <Download className="h-4 w-4" />
                  <span>Download JSON</span>
                </button>
              )}
            </div>
            
            <div className="flex items-center space-x-4 p-4 bg-primary-50 rounded-lg">
              <div className="text-2xl">
                {getIntentIcon(state.detectedIntent)}
              </div>
              <div>
                <h3 className="font-semibold text-primary-900 capitalize">
                  {state.detectedIntent}
                </h3>
                <p className="text-sm text-primary-700">
                  {getIntentDescription(state.detectedIntent)}
                </p>
              </div>
            </div>
          </div>

          {/* Chart Recommendations */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-secondary-900">Recommended Charts</h2>
            
            {state.recommendations.recommendations.map((rec, index) => (
              <div key={index} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary-100 text-primary-700 rounded-lg font-bold text-sm">
                      #{index + 1}
                    </div>
                    <h3 className="text-xl font-semibold text-secondary-900">
                      {rec.name}
                    </h3>
                  </div>
                  
                  <button
                    onClick={() => handleCopyToClipboard(JSON.stringify(rec, null, 2), index)}
                    className="p-2 text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100 rounded-lg transition-colors"
                    title="Copy recommendation"
                  >
                    {copiedIndex === index ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-medium text-secondary-900 mb-2">📝 Why this works:</h4>
                  <p className="text-secondary-700 leading-relaxed">
                    {rec.rationale}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h5 className="font-medium text-red-900 mb-2 flex items-center">
                      🎨 Color Palette
                    </h5>
                    <p className="text-sm text-red-700">{rec.constraints.color}</p>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h5 className="font-medium text-blue-900 mb-2 flex items-center">
                      📊 Axis Scale
                    </h5>
                    <p className="text-sm text-blue-700">{rec.constraints.axis}</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h5 className="font-medium text-green-900 mb-2 flex items-center">
                      🏷️ Labeling Focus
                    </h5>
                    <p className="text-sm text-green-700">{rec.constraints.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Empty State */}
      {!hasRecommendations && !state.isLoading && (
        <div className="card text-center py-12">
          <Target className="h-12 w-12 text-secondary-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-secondary-900 mb-2">
            No recommendations yet
          </h3>
          <p className="text-secondary-600 mb-4">
            Enter your data visualization goal above to get started.
          </p>
          <button
            onClick={() => document.querySelector('textarea').focus()}
            className="btn-primary"
          >
            Start analyzing
          </button>
        </div>
      )}
    </div>
  );
};

export default Recommendations;