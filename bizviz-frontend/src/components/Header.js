import React from 'react';
import { BarChart3, Settings, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header = () => {
  const { state, actions } = useApp();

  return (
    <header className="bg-white border-b border-secondary-200 px-6 py-4 fixed top-0 left-0 right-0 z-40">
      <div className="flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg">
            <BarChart3 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-secondary-900">BizViz</h1>
            <p className="text-sm text-secondary-600">Data Visualization Assistant</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Loading indicator */}
          {state.isLoading && (
            <div className="flex items-center space-x-2 text-primary-600">
              <div className="animate-spin w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full"></div>
              <span className="text-sm font-medium">Processing...</span>
            </div>
          )}

          {/* Action buttons */}
          <button
            onClick={actions.resetState}
            className="p-2 text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100 rounded-lg transition-colors"
            title="Reset Application"
          >
            <Settings className="h-5 w-5" />
          </button>
          
          <button
            className="p-2 text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100 rounded-lg transition-colors"
            title="Help & Documentation"
          >
            <HelpCircle className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;