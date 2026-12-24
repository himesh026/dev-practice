// Type      : React Component
// Date      : 2026-12-24
// ───────────────────────────────────────────────────────
import React, { useState, useRef } from 'react';

/**
 * @typedef {Object} FileUploadZoneProps
 * @property {string} [accept] - Comma-separated list of allowed MIME types or extensions.
 * @property {number} [maxSize] - Maximum file size in bytes.
 * @property {(files: File[]) => void} [onFilesSelected] - Callback function when files are accepted.
 */

export function FileUploadZone({ accept = '*', maxSize = 5242880, onFilesSelected }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const validateAndAddFiles = (incomingFiles) => {
    setError('');
    const validFiles = [];
    for (const file of incomingFiles) {
      if (maxSize && file.size > maxSize) {
        setError(`File ${file.name} exceeds maximum size of ${Math.round(maxSize / 1024 / 1024)}MB`);
        continue;
      }
      validFiles.push(file);
    }
    if (validFiles.length > 0) {
      setFiles((prev) => [...prev, ...validFiles]);
      if (onFilesSelected) onFilesSelected(validFiles);
    }
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragOver(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragOver(false); };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndAddFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndAddFiles(Array.from(e.target.files));
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024, sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const styles = {
    container: { fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px' },
    dropzone: { border: `2px dashed ${isDragOver ? '#0070f3' : '#ccc'}`, borderRadius: '8px', padding: '40px 20px', textAlign: 'center', backgroundColor: isDragOver ? '#f0f7ff' : '#fafafa', cursor: 'pointer', transition: 'all 0.2s ease' },
    text: { margin: '0 0 10px 0', color: '#333', fontSize: '16px' },
    subtext: { margin: '0', color: '#666', fontSize: '12px' },
    error: { color: '#e00', fontSize: '14px', marginTop: '10px', textAlign: 'center' },
    list: { listStyle: 'none', padding: '0', marginTop: '20px' },
    item: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #eee', fontSize: '14px' },
    preview: { width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', marginRight: '10px' },
    info: { display: 'flex', alignItems: 'center', overflow: 'hidden' },
    meta: { display: 'flex', flexDirection: 'column' },
    size: { color: '#888', fontSize: '12px' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.dropzone} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}>
        <p style={styles.text}>Drag and drop files here, or click to select files</p>
        <p style={styles.subtext}>Accepted formats: {accept}</p>
        <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept={accept} multiple onChange={handleFileChange} />
      </div>
      {error && <div style={styles.error}>{error}</div>}
      {files.length > 0 && (
        <ul style={styles.list}>
          {files.map((file, index) => {
            const isImage = file.type.startsWith('image/');
            return (
              <li key={index} style={styles.item}>
                <div style={styles.info}>
                  {isImage ? (
                    <img src={URL.createObjectURL(file)} alt={file.name} style={styles.preview} />
                  ) : (
                    <div style={{ ...styles.preview, backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>FILE</div>
                  )}
                  <div style={styles.meta}>
                    <span>{file.name}</span>
                    <span style={styles.size}>{formatSize(file.size)}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default FileUploadZone;
