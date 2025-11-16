import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Target, 
  Upload, 
  Info,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Sidebar = () => {
  const { state, hasRecommendations, hasAnalysis } = useApp();

  const navItems = [
    {
      path: '/',
      icon: Home,
      label: 'Dashboard',
      badge: null,
    },
    {
      path: '/recommendations',
      icon: Target,
      label: 'Recommendations',
      badge: hasRecommendations ? '✓' : null,
    },
    {
      path: '/analysis',
      icon: Upload,
      label: 'Data Analysis',
      badge: hasAnalysis ? state.charts?.length || '✓' : null,
    },
    {
      path: '/about',
      icon: Info,
      label: 'About',
      badge: null,
    },
  ];

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-secondary-200 overflow-y-auto">
      <div className="p-4">
        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 border border-primary-200'
                      : 'text-secondary-700 hover:bg-secondary-100 hover:text-secondary-900'
                  }`
                }
              >
                <div className="flex items-center space-x-3">
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </div>
                
                {item.badge && (
                  <span className="px-2 py-1 text-xs bg-primary-100 text-primary-700 rounded-full">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Quick Stats */}
        <div className="mt-8 p-4 bg-secondary-50 rounded-lg">
          <h3 className="text-sm font-semibold text-secondary-900 mb-3">Quick Stats</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-secondary-600">Intent:</span>
              <span className="font-medium text-secondary-900 capitalize">
                {state.detectedIntent || 'None'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-600">Charts:</span>
              <span className="font-medium text-secondary-900">
                {state.charts?.length || 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-600">File:</span>
              <span className="font-medium text-secondary-900 truncate max-w-20" title={state.uploadedFile?.name}>
                {state.uploadedFile?.name ? '✓' : 'None'}
              </span>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 p-4 bg-primary-50 rounded-lg">
          <h3 className="text-sm font-semibold text-primary-900 mb-2 flex items-center">
            <ChevronRight className="h-4 w-4 mr-1" />
            Quick Tip
          </h3>
          <p className="text-xs text-primary-700 leading-relaxed">
            Be specific in your data goals for better chart recommendations. Include time periods, categories, and metrics.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;