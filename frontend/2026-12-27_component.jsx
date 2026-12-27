// Type      : React Component
// Date      : 2026-12-27
// ───────────────────────────────────────────────────────
import React, { useState, useRef } from 'react';

/**
 * @typedef {Object} FileUploadZoneProps
 * @property {string[]} [acceptedTypes]
 * @property {(files: File[]) => void} [onFilesSelected]
 * @property {number} [maxSizeMB]
 */

export function FileUploadZone({
  acceptedTypes = [],
  onFilesSelected = () => {},
  maxSizeMB = 5,
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const validateAndAddFiles = (incomingFiles) => {
    setError('');
    const validFiles = [];
    for (let file of incomingFiles) {
      if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
        setError(`File ${file.name} exceeds ${maxSizeMB}MB limit.`);
        continue;
      }
      if (acceptedTypes.length > 0 && !acceptedTypes.includes(file.type)) {
        setError(`File ${file.name} has an unsupported type.`);
        continue;
      }
      validFiles.push(file);
    }
    if (validFiles.length > 0) {
      const updated = [...files, ...validFiles];
      setFiles(updated);
      onFilesSelected(updated);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndAddFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndAddFiles(Array.from(e.target.files));
    }
  };

  const styles = {
    container: { border: `2px dashed ${isDragOver ? '#2563eb' : '#cbd5e1']`, borderRadius: '8px', padding: '24px', textAlign: 'center', backgroundColor: isDragOver ? '#eff6ff' : '#f8fafc', cursor: 'pointer', transition: 'all 0.2s ease', fontFamily: 'sans-serif' },
    text: { color: '#475569', fontSize: '14px', margin: '8px 0' },
    error: { color: '#dc2626', fontSize: '12px', marginTop: '8px' },
    list: { marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' },
    item: { display: 'flex', alignItems: 'center', gap: '12px', padding: '8px', backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e2e8f0' },
    preview: { width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' },
    meta: { textAlign: 'left', fontSize: '12px', color: '#1e293b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      style={styles.container}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        multiple
        accept={acceptedTypes.join(',')}
        style={{ display: 'none' }}
      />
      <div style={styles.text}>Drag and drop files here, or click to browse</div>
      {error && <div style={styles.error}>{error}</div>}
      {files.length > 0 && (
        <div style={styles.list}>
          {files.map((file, idx) => (
            <div key={idx} style={styles.item}>
              {file.type.startsWith('image/') ? (
                <img src={URL.createObjectURL(file)} alt={file.name} style={styles.preview} />
              ) : (
                <div style={{ ...styles.preview, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0', fontSize: '10px' }}>FILE</div>
              )}
              <div style={styles.meta}>
                <div style={{ fontWeight: 'bold' }}>{file.name}</div>
                <div>{(file.size / 1024).toFixed(1)} KB</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FileUploadZone;
