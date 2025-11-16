import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API methods
export const apiService = {
  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      throw new Error(`Health check failed: ${error.message}`);
    }
  },

  // Get chart recommendations
  getRecommendations: async (dataGoal) => {
    try {
      const response = await api.post('/recommendations', {
        data_goal: dataGoal
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.error || 
        `Failed to get recommendations: ${error.message}`
      );
    }
  },

  // Detect visualization intent
  detectIntent: async (dataGoal) => {
    try {
      const response = await api.post('/detect-intent', {
        data_goal: dataGoal
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.error || 
        `Failed to detect intent: ${error.message}`
      );
    }
  },

  // Analyze uploaded data
  analyzeData: async (file, dataGoal = '') => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (dataGoal) {
        formData.append('data_goal', dataGoal);
      }

      const response = await api.post('/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000, // 1 minute for file processing
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.error || 
        `Failed to analyze data: ${error.message}`
      );
    }
  },

  // Export chart as PNG
  exportChart: async (chartJson, options = {}) => {
    try {
      const response = await api.post('/export-chart', {
        chart_json: chartJson,
        ...options
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.error || 
        `Failed to export chart: ${error.message}`
      );
    }
  }
};

export default api;