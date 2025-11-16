import React from 'react';
import { Wifi, WifiOff, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ApiStatus = () => {
  const { state, actions, isOnline } = useApp();

  // Don't show anything if status is unknown (initial state)
  if (state.apiStatus === 'unknown') {
    return null;
  }

  const getStatusConfig = () => {
    if (isOnline) {
      return {
        icon: Wifi,
        text: 'API Connected',
        bgColor: 'bg-green-500',
        textColor: 'text-white',
        show: false, // Hide when everything is working
      };
    } else {
      return {
        icon: WifiOff,
        text: 'API Offline',
        bgColor: 'bg-red-500',
        textColor: 'text-white',
        show: true, // Always show when offline
      };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  // Don't render if we shouldn't show it
  if (!config.show) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${config.bgColor} ${config.textColor} shadow-lg`}>
        <Icon className="h-4 w-4" />
        <span className="text-sm font-medium">{config.text}</span>
        
        {!isOnline && (
          <button
            onClick={actions.checkApiStatus}
            className="ml-2 p-1 hover:bg-red-600 rounded transition-colors"
            title="Retry connection"
          >
            <AlertCircle className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ApiStatus;