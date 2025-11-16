import React from 'react';
import { 
  Info, 
  BarChart3, 
  Target, 
  Upload, 
  Zap, 
  Shield, 
  Users,
  Github,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const About = () => {
  const { isOnline } = useApp();

  const features = [
    {
      icon: Target,
      title: 'Smart Recommendations',
      description: 'Get intelligent chart suggestions based on your data visualization goals with specific design constraints.',
      color: 'blue'
    },
    {
      icon: Upload,
      title: 'Data Analysis',
      description: 'Upload CSV/Excel files for automated analysis, insights generation, and chart creation.',
      color: 'green'
    },
    {
      icon: Zap,
      title: 'Intent Detection',
      description: 'Automatically detects what you want to communicate: comparison, trend, distribution, proportion, or relationship.',
      color: 'yellow'
    },
    {
      icon: BarChart3,
      title: 'Interactive Charts',
      description: 'View, export, and interact with generated charts using Plotly.js with full-screen support.',
      color: 'purple'
    },
    {
      icon: Shield,
      title: 'Privacy Focused',
      description: 'Your data stays on your system. Files are processed locally through the API without external storage.',
      color: 'red'
    },
    {
      icon: Users,
      title: 'Business Friendly',
      description: 'Designed for small business users with practical, easy-to-understand guidance.',
      color: 'indigo'
    }
  ];

  const techStack = [
    { name: 'React 18', purpose: 'Frontend framework' },
    { name: 'Tailwind CSS', purpose: 'Styling and design' },
    { name: 'Plotly.js', purpose: 'Interactive charts' },
    { name: 'Axios', purpose: 'API communication' },
    { name: 'React Router', purpose: 'Navigation' },
    { name: 'React Dropzone', purpose: 'File uploads' },
    { name: 'Lucide React', purpose: 'Icons' },
    { name: 'React Hot Toast', purpose: 'Notifications' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Info className="h-6 w-6 text-primary-600" />
          <h1 className="text-2xl font-bold text-secondary-900">About BizViz</h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold text-secondary-900 mb-3">
              Smart Data Visualization Assistant
            </h2>
            <p className="text-secondary-700 leading-relaxed mb-4">
              BizViz is an intelligent assistant that helps you choose the right charts for your data 
              by analyzing your visualization goals. It detects your intent and provides specific 
              recommendations with design constraints.
            </p>
            <p className="text-secondary-700 leading-relaxed">
              Whether you want to compare values, show trends, display distributions, or analyze 
              relationships, BizViz guides you to the most effective visualization approach.
            </p>
          </div>
          
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mx-auto mb-4">
                <BarChart3 className="h-12 w-12 text-white" />
              </div>
              <div className="space-y-2">
                <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
                  isOnline 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    isOnline ? 'bg-green-500' : 'bg-red-500'
                  }`}></div>
                  <span>{isOnline ? 'API Connected' : 'API Offline'}</span>
                </div>
                <p className="text-xs text-secondary-600">Backend Status</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-900 mb-6">Key Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="p-4 border border-secondary-200 rounded-lg hover:shadow-md transition-shadow">
                <div className={`inline-flex items-center justify-center w-10 h-10 bg-${feature.color}-100 rounded-lg mb-3`}>
                  <Icon className={`h-5 w-5 text-${feature.color}-600`} />
                </div>
                <h3 className="font-semibold text-secondary-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-secondary-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* How It Works */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-900 mb-6">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-secondary-900 mb-4 flex items-center">
              <Target className="h-5 w-5 mr-2 text-primary-600" />
              Chart Recommendations
            </h3>
            <ol className="space-y-3">
              <li className="flex items-start space-x-3">
                <span className="flex items-center justify-center w-6 h-6 bg-primary-100 text-primary-600 text-sm font-semibold rounded-full flex-shrink-0">1</span>
                <span className="text-secondary-700">Describe your data visualization goal in plain language</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="flex items-center justify-center w-6 h-6 bg-primary-100 text-primary-600 text-sm font-semibold rounded-full flex-shrink-0">2</span>
                <span className="text-secondary-700">AI detects your intent (comparison, trend, distribution, etc.)</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="flex items-center justify-center w-6 h-6 bg-primary-100 text-primary-600 text-sm font-semibold rounded-full flex-shrink-0">3</span>
                <span className="text-secondary-700">Get top 3 chart recommendations with design constraints</span>
              </li>
            </ol>
          </div>
          
          <div>
            <h3 className="font-semibold text-secondary-900 mb-4 flex items-center">
              <Upload className="h-5 w-5 mr-2 text-green-600" />
              Data Analysis
            </h3>
            <ol className="space-y-3">
              <li className="flex items-start space-x-3">
                <span className="flex items-center justify-center w-6 h-6 bg-green-100 text-green-600 text-sm font-semibold rounded-full flex-shrink-0">1</span>
                <span className="text-secondary-700">Upload your CSV or Excel file</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="flex items-center justify-center w-6 h-6 bg-green-100 text-green-600 text-sm font-semibold rounded-full flex-shrink-0">2</span>
                <span className="text-secondary-700">Automated analysis identifies patterns and insights</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="flex items-center justify-center w-6 h-6 bg-green-100 text-green-600 text-sm font-semibold rounded-full flex-shrink-0">3</span>
                <span className="text-secondary-700">Interactive charts are generated with export options</span>
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-900 mb-6">Technology Stack</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-secondary-900 mb-4">Frontend Technologies</h3>
            <div className="space-y-3">
              {techStack.map((tech, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <span className="font-medium text-secondary-900">{tech.name}</span>
                  <span className="text-sm text-secondary-600">{tech.purpose}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-medium text-secondary-900 mb-4">Backend API</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <span className="font-medium text-secondary-900">Flask</span>
                <span className="text-sm text-secondary-600">REST API framework</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <span className="font-medium text-secondary-900">Pandas</span>
                <span className="text-sm text-secondary-600">Data analysis</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <span className="font-medium text-secondary-900">Plotly</span>
                <span className="text-sm text-secondary-600">Chart generation</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <span className="font-medium text-secondary-900">Python</span>
                <span className="text-sm text-secondary-600">Core processing</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Getting Started */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-900 mb-6">Getting Started</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
            <h3 className="font-semibold text-primary-900 mb-3">Quick Recommendations</h3>
            <p className="text-primary-800 text-sm mb-3">
              Start with chart recommendations if you have a specific data goal in mind.
            </p>
            <div className="text-xs text-primary-700 space-y-1">
              <p>• Navigate to Recommendations</p>
              <p>• Describe your visualization goal</p>
              <p>• Get instant chart suggestions</p>
            </div>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-semibold text-green-900 mb-3">Data Analysis</h3>
            <p className="text-green-800 text-sm mb-3">
              Upload your data files for automated analysis and visualization.
            </p>
            <div className="text-xs text-green-700 space-y-1">
              <p>• Navigate to Data Analysis</p>
              <p>• Upload CSV or Excel file</p>
              <p>• Review insights and charts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-900 mb-6">Project Links</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a
            href="#"
            className="flex items-center space-x-3 p-4 border border-secondary-200 rounded-lg hover:bg-secondary-50 transition-colors"
          >
            <Github className="h-5 w-5 text-secondary-600" />
            <div>
              <p className="font-medium text-secondary-900">GitHub Repository</p>
              <p className="text-xs text-secondary-600">View source code</p>
            </div>
            <ExternalLink className="h-4 w-4 text-secondary-400" />
          </a>
          
          <a
            href="#"
            className="flex items-center space-x-3 p-4 border border-secondary-200 rounded-lg hover:bg-secondary-50 transition-colors"
          >
            <BarChart3 className="h-5 w-5 text-secondary-600" />
            <div>
              <p className="font-medium text-secondary-900">Documentation</p>
              <p className="text-xs text-secondary-600">API reference</p>
            </div>
            <ExternalLink className="h-4 w-4 text-secondary-400" />
          </a>
          
          <a
            href="#"
            className="flex items-center space-x-3 p-4 border border-secondary-200 rounded-lg hover:bg-secondary-50 transition-colors"
          >
            <Users className="h-5 w-5 text-secondary-600" />
            <div>
              <p className="font-medium text-secondary-900">Support</p>
              <p className="text-xs text-secondary-600">Get help</p>
            </div>
            <ExternalLink className="h-4 w-4 text-secondary-400" />
          </a>
        </div>
      </div>
      
      {/* Footer */}
      <div className="text-center py-6 text-secondary-600">
        <p className="text-sm">
          • Built with Code & Caffine for better data communication • 
          Designed for small business users
        </p>
      </div>
    </div>
  );
};

export default About;