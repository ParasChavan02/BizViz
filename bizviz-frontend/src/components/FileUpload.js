import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, Check } from 'lucide-react';

const FileUpload = ({ onFileSelect, selectedFile, onRemoveFile, isLoading }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls']
    },
    maxFiles: 1,
    multiple: false,
    disabled: isLoading
  });

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (selectedFile) {
    return (
      <div className="border-2 border-green-200 bg-green-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg">
              <Check className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-green-900">{selectedFile.name}</p>
              <p className="text-sm text-green-700">
                {formatFileSize(selectedFile.size)} • {selectedFile.type || 'Unknown type'}
              </p>
            </div>
          </div>
          
          {!isLoading && (
            <button
              onClick={onRemoveFile}
              className="p-2 text-green-700 hover:text-green-900 hover:bg-green-200 rounded-lg transition-colors"
              title="Remove file"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
        ${isDragActive ? 'border-primary-400 bg-primary-50' : 'border-secondary-300 hover:border-primary-400'}
        ${isDragReject ? 'border-red-400 bg-red-50' : ''}
        ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input {...getInputProps()} />
      
      <div className="flex flex-col items-center space-y-4">
        <div className={`
          flex items-center justify-center w-12 h-12 rounded-lg
          ${isDragActive ? 'bg-primary-100' : 'bg-secondary-100'}
        `}>
          <Upload className={`
            h-6 w-6
            ${isDragActive ? 'text-primary-600' : 'text-secondary-600'}
          `} />
        </div>
        
        <div>
          <p className="text-lg font-medium text-secondary-900 mb-1">
            {isDragActive ? 'Drop your file here' : 'Upload your data file'}
          </p>
          <p className="text-sm text-secondary-600">
            Drag & drop a CSV or Excel file, or click to browse
          </p>
        </div>
        
        <div className="flex items-center space-x-4 text-xs text-secondary-500">
          <span className="flex items-center space-x-1">
            <FileText className="h-3 w-3" />
            <span>CSV</span>
          </span>
          <span className="flex items-center space-x-1">
            <FileText className="h-3 w-3" />
            <span>XLSX</span>
          </span>
          <span className="flex items-center space-x-1">
            <FileText className="h-3 w-3" />
            <span>XLS</span>
          </span>
        </div>
      </div>
      
      {isDragReject && (
        <p className="mt-4 text-sm text-red-600">
          Only CSV and Excel files are supported
        </p>
      )}
    </div>
  );
};

export default FileUpload;