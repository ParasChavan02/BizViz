import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { apiService } from '../services/api';
import toast from 'react-hot-toast';

// Initial state
const initialState = {
  // UI State
  isLoading: false,
  error: null,
  activeTab: 'recommendations',
  
  // Recommendations
  dataGoal: '',
  recommendations: null,
  detectedIntent: null,
  
  // Data Analysis
  uploadedFile: null,
  analysisResult: null,
  charts: [],
  
  // API Status
  apiStatus: 'unknown', // 'online', 'offline', 'unknown'
};

// Action types
export const ActionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_ACTIVE_TAB: 'SET_ACTIVE_TAB',
  
  SET_DATA_GOAL: 'SET_DATA_GOAL',
  SET_RECOMMENDATIONS: 'SET_RECOMMENDATIONS',
  SET_DETECTED_INTENT: 'SET_DETECTED_INTENT',
  
  SET_UPLOADED_FILE: 'SET_UPLOADED_FILE',
  SET_ANALYSIS_RESULT: 'SET_ANALYSIS_RESULT',
  SET_CHARTS: 'SET_CHARTS',
  ADD_CHART: 'ADD_CHART',
  
  SET_API_STATUS: 'SET_API_STATUS',
  RESET_STATE: 'RESET_STATE',
};

// Reducer function
const appReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_LOADING:
      return { ...state, isLoading: action.payload };
    
    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };
    
    case ActionTypes.CLEAR_ERROR:
      return { ...state, error: null };
    
    case ActionTypes.SET_ACTIVE_TAB:
      return { ...state, activeTab: action.payload };
    
    case ActionTypes.SET_DATA_GOAL:
      return { ...state, dataGoal: action.payload };
    
    case ActionTypes.SET_RECOMMENDATIONS:
      return { 
        ...state, 
        recommendations: action.payload,
        detectedIntent: action.payload?.intent || null,
        isLoading: false 
      };
    
    case ActionTypes.SET_DETECTED_INTENT:
      return { ...state, detectedIntent: action.payload };
    
    case ActionTypes.SET_UPLOADED_FILE:
      return { ...state, uploadedFile: action.payload };
    
    case ActionTypes.SET_ANALYSIS_RESULT:
      return { 
        ...state, 
        analysisResult: action.payload,
        charts: action.payload?.charts || [],
        isLoading: false 
      };
    
    case ActionTypes.SET_CHARTS:
      return { ...state, charts: action.payload };
    
    case ActionTypes.ADD_CHART:
      return { ...state, charts: [...state.charts, action.payload] };
    
    case ActionTypes.SET_API_STATUS:
      return { ...state, apiStatus: action.payload };
    
    case ActionTypes.RESET_STATE:
      return { ...initialState, apiStatus: state.apiStatus };
    
    default:
      return state;
  }
};

// Create context
const AppContext = createContext();

// Context provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Actions
  const actions = {
    setLoading: (loading) => {
      dispatch({ type: ActionTypes.SET_LOADING, payload: loading });
    },

    setError: (error) => {
      dispatch({ type: ActionTypes.SET_ERROR, payload: error });
      if (error) {
        toast.error(error);
      }
    },

    clearError: () => {
      dispatch({ type: ActionTypes.CLEAR_ERROR });
    },

    setActiveTab: (tab) => {
      dispatch({ type: ActionTypes.SET_ACTIVE_TAB, payload: tab });
    },

    setDataGoal: (goal) => {
      dispatch({ type: ActionTypes.SET_DATA_GOAL, payload: goal });
    },

    // Get recommendations from API
    getRecommendations: async (dataGoal) => {
      try {
        actions.setLoading(true);
        actions.clearError();
        
        const result = await apiService.getRecommendations(dataGoal);
        
        dispatch({ type: ActionTypes.SET_RECOMMENDATIONS, payload: result });
        toast.success('Recommendations generated successfully!');
        
        return result;
      } catch (error) {
        actions.setError(error.message);
        throw error;
      }
    },

    // Detect intent from data goal
    detectIntent: async (dataGoal) => {
      try {
        const result = await apiService.detectIntent(dataGoal);
        dispatch({ type: ActionTypes.SET_DETECTED_INTENT, payload: result.intent });
        return result;
      } catch (error) {
        console.error('Intent detection failed:', error.message);
        // Don't show error toast for intent detection as it's not critical
        return null;
      }
    },

    // Upload and analyze file
    analyzeFile: async (file, dataGoal = '') => {
      try {
        actions.setLoading(true);
        actions.clearError();
        
        dispatch({ type: ActionTypes.SET_UPLOADED_FILE, payload: file });
        
        const result = await apiService.analyzeData(file, dataGoal);
        
        dispatch({ type: ActionTypes.SET_ANALYSIS_RESULT, payload: result });
        toast.success(`Analysis complete! Found ${result.insights?.length || 0} insights and ${result.charts?.length || 0} charts.`);
        
        return result;
      } catch (error) {
        actions.setError(error.message);
        throw error;
      }
    },

    // Export chart
    exportChart: async (chartJson, options = {}) => {
      try {
        toast.loading('Exporting chart...');
        const result = await apiService.exportChart(chartJson, options);
        toast.success('Chart exported successfully!');
        return result;
      } catch (error) {
        toast.error(`Export failed: ${error.message}`);
        throw error;
      }
    },

    // Check API status
    checkApiStatus: async () => {
      try {
        await apiService.healthCheck();
        dispatch({ type: ActionTypes.SET_API_STATUS, payload: 'online' });
      } catch (error) {
        dispatch({ type: ActionTypes.SET_API_STATUS, payload: 'offline' });
        console.error('API is offline:', error.message);
      }
    },

    // Reset application state
    resetState: () => {
      dispatch({ type: ActionTypes.RESET_STATE });
      toast.success('Application reset successfully!');
    },
  };

  // Check API status on mount
  useEffect(() => {
    actions.checkApiStatus();
    
    // Periodically check API status
    const interval = setInterval(() => {
      actions.checkApiStatus();
    }, 60000); // Check every minute
    
    return () => clearInterval(interval);
  }, []);

  const value = {
    state,
    actions,
    // Computed properties for convenience
    isOnline: state.apiStatus === 'online',
    hasRecommendations: !!state.recommendations,
    hasAnalysis: !!state.analysisResult,
    hasCharts: state.charts.length > 0,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;