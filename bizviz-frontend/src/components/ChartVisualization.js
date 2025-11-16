import React, { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';
import { Download, Maximize2, Copy, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ChartVisualization = ({ chart, index }) => {
  const { actions } = useApp();
  const [plotlyData, setPlotlyData] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (chart?.chart_data) {
      try {
        // Parse the Plotly JSON data
        const parsedData = typeof chart.chart_data === 'string' 
          ? JSON.parse(chart.chart_data) 
          : chart.chart_data;
        setPlotlyData(parsedData);
      } catch (error) {
        console.error('Failed to parse chart data:', error);
      }
    }
  }, [chart]);

  const handleExportChart = async () => {
    if (!plotlyData) return;
    
    try {
      const result = await actions.exportChart(plotlyData, {
        width: 1200,
        height: 800,
        scale: 2
      });
      
      // Create download link for the base64 image
      const link = document.createElement('a');
      link.download = `${chart.title?.replace(/[^a-zA-Z0-9]/g, '_') || 'chart'}.png`;
      link.href = `data:image/png;base64,${result.image}`;
      link.click();
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleCopyData = () => {
    if (!plotlyData) return;
    
    navigator.clipboard.writeText(JSON.stringify(plotlyData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  if (!plotlyData) {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-secondary-900">
            Chart #{index + 1}
          </h3>
        </div>
        <div className="flex items-center justify-center h-64 bg-secondary-50 rounded-lg">
          <p className="text-secondary-600">Unable to load chart data</p>
        </div>
      </div>
    );
  }

  const chartComponent = (
    <div className={isFullscreen ? 'fixed inset-0 z-50 bg-white p-4' : ''}>
      {isFullscreen && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-secondary-900">
            {chart.title}
          </h3>
          <button
            onClick={toggleFullscreen}
            className="btn-secondary"
          >
            Exit Fullscreen
          </button>
        </div>
      )}
      
      <div className="w-full">
        <Plot
          data={plotlyData.data || []}
          layout={{
            ...plotlyData.layout,
            autosize: true,
            responsive: true,
            margin: { t: 40, r: 40, b: 40, l: 40 },
            ...(isFullscreen && {
              width: undefined,
              height: window.innerHeight - 150
            })
          }}
          config={{
            displayModeBar: true,
            displaylogo: false,
            modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d'],
            responsive: true
          }}
          style={{ width: '100%', height: isFullscreen ? '100%' : '400px' }}
          useResizeHandler={true}
        />
      </div>
    </div>
  );

  if (isFullscreen) {
    return chartComponent;
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-secondary-900">
            {chart.title || `Chart #${index + 1}`}
          </h3>
          {chart.description && (
            <p className="text-sm text-secondary-600 mt-1">
              {chart.description}
            </p>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopyData}
            className="p-2 text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100 rounded-lg transition-colors"
            title="Copy chart data"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
          
          <button
            onClick={toggleFullscreen}
            className="p-2 text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100 rounded-lg transition-colors"
            title="View fullscreen"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          
          <button
            onClick={handleExportChart}
            className="p-2 text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100 rounded-lg transition-colors"
            title="Export as PNG"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      {chartComponent}
    </div>
  );
};

export default ChartVisualization;