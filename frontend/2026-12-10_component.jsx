// Type      : React Component
// Date      : 2026-12-10
// ───────────────────────────────────────────────────────
import React, { useState, useRef } from 'react';

/**
 * @typedef {Object} FileUploadZoneProps
 * @property {string} [accept] - Comma-separated list of accepted file types (e.g., "image/*,.pdf")
 * @property {number} [maxSize] - Maximum file size in bytes
 * @property {(file: File) => void} [onFileAccepted] - Callback when file is successfully accepted
 * @property {(error: string) => void} [onFileRejected] - Callback when file is rejected
 */

export function FileUploadZone({ accept, maxSize = 5242880, onFileAccepted, onFileRejected }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);

  const handleProcessFile = (file) => {
    setErrorMessage('');
    if (accept) {
      const acceptedTypes = accept.split(',').map((t) => t.trim());
      const fileType = file.type;
      const fileExtension = `.${file.name.split('.').pop()}`;
      const isAccepted = acceptedTypes.some((type) => {
        if (type.endsWith('/*')) {
          return fileType.startsWith(type.replace('/*', ''));
        }
        return type === fileType || type === fileExtension;
      });
      if (!isAccepted) {
        const err = 'Invalid file type.';
        setErrorMessage(err);
        if (onFileRejected) onFileRejected(err);
        return;
      }
    }
    if (file.size > maxSize) {
      const err = `File size exceeds the ${(maxSize / 1024 / 1024).toFixed(1)}MB limit.`;
      setErrorMessage(err);
      if (onFileRejected) onFileRejected(err);
      return;
    }
    setSelectedFile(file);
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
    if (onFileAccepted) onFileAccepted(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleProcessFile(e.target.files[0]);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const containerStyle = {
    border: `2px dashed ${isDragOver ? '#0070f3' : '#ccc'}`,
    borderRadius: '8px',
    padding: '24px',
    textAlign: 'center',
    backgroundColor: isDragOver ? '#f0f7ff' : '#fafafa',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
    fontFamily: 'sans-serif',
    maxWidth: '400px',
    margin: '0 auto',
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      style={containerStyle}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept={accept}
        style={{ display: 'none' }}
      />
      {selectedFile ? (
        <div>
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Preview"
              style={{ maxWidth: '100%', maxHeight: '150px', objectFit: 'contain', borderRadius: '4px', marginBottom: '12px' }}
            />
          ) : (
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📄</div>
          )}
          <p style={{ margin: '0 0 4px 0', fontWeight: 'bold', wordBreak: 'break-all', color: '#333' }}>
            {selectedFile.name}
          </p>
          <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>
            {formatFileSize(selectedFile.size)}
          </p>
        </div>
      ) : (
        <div>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📁</div>
          <p style={{ margin: '0 0 4px 0', color: '#333', fontWeight: '500' }}>
            Drag and drop your file here, or click to browse
          </p>
          <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>
            {accept ? `Accepted formats: ${accept}` : 'All files accepted'}
          </p>
        </div>
      )}
      {errorMessage && (
        <p style={{ margin: '12px 0 0 0', color: '#d9534f', fontSize: '12px' }}>
          {errorMessage}
        </p>
      )}
    </div>
  );
}

export default FileUploadZone;
