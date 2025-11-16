# BizViz Frontend

A modern React-based frontend for the BizViz Data Visualization Assistant. This application provides an intuitive interface for getting chart recommendations and analyzing data files.

## 🚀 Features

- **Smart Chart Recommendations**: Get intelligent chart suggestions based on your data goals
- **Data Analysis**: Upload CSV/Excel files for automated analysis and visualization  
- **Interactive Charts**: View and export charts using Plotly.js with full-screen support
- **Intent Detection**: Automatically detects visualization intent (comparison, trend, distribution, etc.)
- **Modern UI**: Clean, responsive design built with Tailwind CSS
- **Real-time API Status**: Monitor backend connectivity
- **File Management**: Drag & drop file uploads with validation
- **Export Capabilities**: Download charts as PNG and JSON

## 💻 Tech Stack

- **React 18** - Frontend framework
- **Tailwind CSS** - Styling and design system
- **Plotly.js** - Interactive chart visualization
- **Axios** - HTTP client for API communication
- **React Router** - Client-side routing
- **React Dropzone** - File upload handling
- **Lucide React** - Icon library
- **React Hot Toast** - Notification system

## 🛠️ Installation

### Prerequisites

- Node.js 16+ and npm
- BizViz backend running on `http://localhost:5000`

### Setup

1. **Navigate to frontend directory**:
   ```bash
   cd bizviz-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm start
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 📝 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# Development Settings
REACT_APP_ENVIRONMENT=development
```

### Backend Connection

The frontend expects the Flask backend to be running on `http://localhost:5000` by default. The API endpoints used are:

- `GET /api/health` - Health check
- `POST /api/recommendations` - Get chart recommendations
- `POST /api/detect-intent` - Detect visualization intent
- `POST /api/analyze` - Analyze uploaded data
- `POST /api/export-chart` - Export chart as image

## 📱 Usage

### Chart Recommendations

1. Navigate to the **Recommendations** page
2. Enter your data visualization goal in plain language
3. Click "Get Recommendations" to receive:
   - Detected visualization intent
   - Top 3 chart type suggestions
   - Specific design constraints for each chart
4. Export recommendations as JSON if needed

**Example Goals**:
- "Compare monthly sales across regions"
- "Show revenue growth trend over 5 years"
- "Display customer age distribution"
- "Analyze market share by product category"

### Data Analysis

1. Navigate to the **Data Analysis** page
2. Upload a CSV or Excel file via drag & drop or file picker
3. Optionally describe your analysis goals
4. Click "Analyze Data" to get:
   - Data overview (rows, columns, types)
   - Key insights and patterns
   - Automatically generated charts
5. Interact with charts (zoom, pan, export)

## 📜 Project Structure

```
bizviz-frontend/
├── public/                 # Static assets
│   ├── index.html         # Main HTML template
│   └── manifest.json      # PWA manifest
├── src/
│   ├── components/        # Reusable React components
│   │   ├── Header.js      # Application header
│   │   ├── Sidebar.js     # Navigation sidebar
│   │   ├── ApiStatus.js   # API connection indicator
│   │   ├── FileUpload.js  # File upload component
│   │   └── ChartVisualization.js  # Chart display component
│   ├── pages/            # Page components
│   │   ├── Dashboard.js  # Main dashboard
│   │   ├── Recommendations.js  # Chart recommendations
│   │   ├── DataAnalysis.js     # Data analysis page
│   │   └── About.js      # About page
│   ├── services/         # API and external services
│   │   └── api.js        # Backend API client
│   ├── context/          # React Context for state management
│   │   └── AppContext.js # Global application state
│   ├── utils/           # Utility functions
│   ├── App.js           # Main application component
│   ├── index.js         # Application entry point
│   └── index.css        # Global styles with Tailwind
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind CSS configuration
└── postcss.config.js    # PostCSS configuration
```

## 🎨 Styling

The application uses Tailwind CSS with a custom design system:

- **Primary Colors**: Blue tones for main actions and branding
- **Secondary Colors**: Gray tones for text and backgrounds
- **Component Classes**: Custom utility classes defined in `index.css`
- **Responsive Design**: Mobile-first approach with responsive grid layouts

### Custom Component Classes

```css
.btn-primary     # Primary action buttons
.btn-secondary   # Secondary action buttons
.card           # Content cards with shadow and padding
.input          # Form input styling
.textarea       # Form textarea styling
```

## 📊 State Management

The application uses React Context API for global state management:

- **AppContext**: Manages application-wide state including:
  - Loading states
  - Error handling
  - API responses (recommendations, analysis results)
  - File uploads
  - UI state (active tab, etc.)

### Key Actions

- `getRecommendations(dataGoal)` - Fetch chart recommendations
- `analyzeFile(file, dataGoal)` - Analyze uploaded data
- `detectIntent(dataGoal)` - Detect visualization intent
- `exportChart(chartJson)` - Export chart as image
- `checkApiStatus()` - Monitor backend connectivity

## 🛡️ Error Handling

- **Network Errors**: Automatic retry with user feedback
- **File Upload Errors**: Validation and user-friendly messages
- **API Errors**: Detailed error messages from backend
- **Offline Status**: Real-time API status monitoring
- **Toast Notifications**: Non-intrusive user feedback

## 📎 Build & Deployment

### Development Build

```bash
npm start
```

### Production Build

```bash
npm run build
```

This creates an optimized build in the `build/` directory ready for deployment.

### Deployment Options

1. **Static Hosting** (Netlify, Vercel, GitHub Pages)
2. **Traditional Web Server** (Apache, Nginx)
3. **Docker Container** (with nginx)

### Environment Configuration

For production, update the API URL:

```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## 📝 API Integration

The frontend communicates with the Flask backend through a RESTful API:

```javascript
// Get chart recommendations
const result = await apiService.getRecommendations("Compare sales by region");

// Analyze data file
const analysis = await apiService.analyzeData(file, "Revenue analysis");

// Export chart
const image = await apiService.exportChart(plotlyJson, { width: 1200 });
```

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/docs)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [Plotly.js Documentation](https://plotly.com/javascript/)
- [React Router Guide](https://reactrouter.com/)

## 👥 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available for educational and commercial use.

---

**Built with ❤️ for better data communication** 📈