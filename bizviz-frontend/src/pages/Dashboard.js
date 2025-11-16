import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  Target, 
  Upload, 
  TrendingUp,
  Users,
  FileText,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Dashboard = () => {
  const { state, hasRecommendations, hasAnalysis } = useApp();

  const features = [
    {
      title: 'Chart Recommendations',
      description: 'Get intelligent chart suggestions based on your data goals',
      icon: Target,
      path: '/recommendations',
      completed: hasRecommendations,
      color: 'primary',
    },
    {
      title: 'Data Analysis',
      description: 'Upload CSV/Excel files for automated analysis and visualization',
      icon: Upload,
      path: '/analysis',
      completed: hasAnalysis,
      color: 'green',
    },
  ];

  const stats = [
    {
      label: 'Detected Intent',
      value: state.detectedIntent || 'None',
      icon: TrendingUp,
      color: 'blue',
    },
    {
      label: 'Charts Generated',
      value: state.charts?.length || 0,
      icon: BarChart3,
      color: 'green',
    },
    {
      label: 'Recommendations',
      value: state.recommendations?.recommendations?.length || 0,
      icon: FileText,
      color: 'purple',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="card">
        <div className="text-center py-8">
          <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mx-auto mb-4">
            <BarChart3 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            Welcome to BizViz
          </h1>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Transform your data goals into perfect visualizations with our intelligent assistant.
            Get chart recommendations or upload your data for instant analysis.
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-secondary-600 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-secondary-900 capitalize">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 bg-${stat.color}-100 rounded-lg`}>
                  <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Link
              key={index}
              to={feature.path}
              className="card hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 bg-${feature.color}-100 rounded-lg group-hover:bg-${feature.color}-200 transition-colors`}>
                  <Icon className={`h-6 w-6 text-${feature.color}-600`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-secondary-900 group-hover:text-primary-600 transition-colors">
                      {feature.title}
                    </h3>
                    {feature.completed && (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                        ✓ Complete
                      </span>
                    )}
                  </div>
                  <p className="text-secondary-600 mb-4">{feature.description}</p>
                  <div className="flex items-center text-primary-600 font-medium group-hover:text-primary-700">
                    <span>Get started</span>
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity */}
      {(hasRecommendations || hasAnalysis) && (
        <div className="card">
          <h2 className="text-xl font-semibold text-secondary-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {hasRecommendations && (
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Target className="h-5 w-5 text-primary-600" />
                  <div>
                    <p className="font-medium text-secondary-900">Chart Recommendations</p>
                    <p className="text-sm text-secondary-600">
                      Intent: {state.detectedIntent} • 
                      {state.recommendations?.recommendations?.length} recommendations
                    </p>
                  </div>
                </div>
                <Link
                  to="/recommendations"
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  View
                </Link>
              </div>
            )}
            
            {hasAnalysis && (
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Upload className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-secondary-900">Data Analysis</p>
                    <p className="text-sm text-secondary-600">
                      File: {state.uploadedFile?.name} • 
                      {state.charts?.length} charts generated
                    </p>
                  </div>
                </div>
                <Link
                  to="/analysis"
                  className="text-green-600 hover:text-green-700 font-medium text-sm"
                >
                  View
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tips Section */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-900 mb-4">💡 Tips for Better Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-secondary-900 mb-2">Chart Recommendations</h3>
            <ul className="text-sm text-secondary-600 space-y-1">
              <li>• Be specific about your data goals</li>
              <li>• Mention time periods when relevant</li>
              <li>• Include what you want to compare</li>
              <li>• Specify your target audience</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-secondary-900 mb-2">Data Analysis</h3>
            <ul className="text-sm text-secondary-600 space-y-1">
              <li>• Use CSV or Excel formats</li>
              <li>• Include column headers</li>
              <li>• Clean data gives better results</li>
              <li>• Describe your analysis goals</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;