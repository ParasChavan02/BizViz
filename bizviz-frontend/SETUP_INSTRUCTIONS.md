# BizViz React Frontend Setup Instructions

## 🚀 Quick Start Guide

Follow these steps to get the React frontend running with your BizViz backend.

### Prerequisites

- Node.js 16+ and npm installed
- BizViz Flask backend running on port 5000
- Git (optional)

### Step 1: Install Dependencies

Navigate to the frontend directory and install all required packages:

```powershell
cd bizviz-frontend
npm install
```

This will install:
- React 18 and related packages
- Tailwind CSS for styling
- Plotly.js for interactive charts
- Axios for API communication
- React Router for navigation
- File upload and icon libraries

### Step 2: Start the Backend API

Before starting the frontend, make sure your Flask backend is running:

```powershell
# Navigate to the main project directory
cd ..

# Start the Flask API (should run on http://localhost:5000)
python flask_api.py
```

You should see:
```
🚀 BizViz Data Visualization API
📡 Server running on: http://localhost:5000
✅ CORS enabled for: http://localhost:3000, http://localhost:3001
```

### Step 3: Start the React Development Server

In a new terminal, start the React frontend:

```powershell
cd bizviz-frontend
npm start
```

The development server will start and automatically open your browser to:
```
http://localhost:3000
```

### Step 4: Verify Everything is Working

1. **Check API Connection**: Look for the green "API Connected" indicator in the bottom-right corner
2. **Test Recommendations**: 
   - Go to Recommendations page
   - Enter: "Compare monthly sales across regions"
   - Click "Get Recommendations"
3. **Test Data Analysis**:
   - Go to Data Analysis page
   - Upload a CSV file from the test data in the main directory
   - Click "Analyze Data"

## 🛠️ Troubleshooting

### API Connection Issues

If you see "API Offline" in the bottom-right corner:

1. **Check Flask Backend**: Make sure `python flask_api.py` is running
2. **Check Port**: Backend should be on port 5000, frontend on port 3000
3. **Check CORS**: Flask API should show "CORS enabled" message
4. **Firewall**: Ensure ports 3000 and 5000 are not blocked

### Common Error Messages

**"Failed to get recommendations"**
- Backend is not running or not accessible
- Check that Flask API is running on http://localhost:5000

**"File upload failed"**
- File might be too large (max 200MB)
- Only CSV, XLS, XLSX files are supported
- Backend might not have required dependencies

**Charts not displaying**
- Plotly.js might not be loaded properly
- Check browser console for JavaScript errors
- Try refreshing the page

### Installation Issues

**npm install fails**
```powershell
# Clear npm cache and try again
npm cache clean --force
npm install
```

**Port 3000 already in use**
```powershell
# The app will automatically try port 3001, or specify a different port
set PORT=3001 && npm start
```

## 🔧 Development

### File Structure

The project follows standard React conventions:

- `src/components/` - Reusable UI components
- `src/pages/` - Main page components
- `src/services/` - API communication
- `src/context/` - Global state management
- `public/` - Static assets

### Making Changes

1. **Styling**: Edit Tailwind classes or `src/index.css`
2. **API Endpoints**: Modify `src/services/api.js`
3. **New Pages**: Add to `src/pages/` and update routing in `App.js`
4. **Components**: Add to `src/components/`

### Available Scripts

```powershell
npm start          # Start development server
npm run build      # Create production build
npm test           # Run tests
npm run eject      # Eject from Create React App (not recommended)
```

## 🌐 Production Deployment

### Build for Production

```powershell
npm run build
```

This creates a `build/` directory with optimized files.

### Deploy Options

1. **Static Hosting** (Netlify, Vercel):
   - Upload the `build/` folder
   - Set environment variable: `REACT_APP_API_URL=your-backend-url`

2. **Traditional Server** (Apache, Nginx):
   - Copy `build/` contents to web server
   - Configure server to handle client-side routing

3. **With Backend**:
   - Serve React build files from Flask using `send_from_directory`

## 📚 Next Steps

1. **Customize Styling**: Modify colors and themes in `tailwind.config.js`
2. **Add Features**: Extend components or add new visualization types
3. **Integrate Data Sources**: Connect to databases or APIs
4. **Optimize Performance**: Add lazy loading, code splitting
5. **Add Authentication**: Implement user login/registration

## ✅ Success Checklist

- [ ] Node.js and npm installed
- [ ] Backend Flask API running on port 5000
- [ ] Frontend React app running on port 3000
- [ ] API status shows "Connected" in the UI
- [ ] Chart recommendations work with test input
- [ ] File upload and analysis work with test CSV
- [ ] Charts display properly with zoom/export features

## 🆘 Getting Help

If you encounter issues:

1. Check the browser console (F12) for error messages
2. Verify Flask backend logs for API errors
3. Ensure all dependencies are installed correctly
4. Check that ports 3000 and 5000 are available
5. Try the test examples provided in the interface

---

**You're now ready to use BizViz! 🎉**

The React frontend provides a modern, intuitive interface for your data visualization assistant. Enjoy exploring your data with intelligent chart recommendations and automated analysis!