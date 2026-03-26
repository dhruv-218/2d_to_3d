import React, { useState, useRef } from 'react';
import { UploadCloud, File, CheckCircle, Loader } from 'lucide-react';
import './UploadZone.css';

interface UploadZoneProps {
    onUploadComplete: () => void;
}

const UploadZone: React.FC<UploadZoneProps> = ({ onUploadComplete }) => {
    const [dragActive, setDragActive] = useState(false);
    const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');
    const [progress, setProgress] = useState(0);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const simulateUpload = () => {
        setStatus('processing');
        setProgress(0);

        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setStatus('success');
                    setTimeout(() => {
                        onUploadComplete();
                    }, 800);
                    return 100;
                }
                // Randomize speed of progress to look like AI processing
                return prev + Math.floor(Math.random() * 15) + 5;
            });
        }, 400);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            simulateUpload();
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            simulateUpload();
        }
    };

    return (
        <div className="upload-wrapper glass-panel">
            <div className="upload-header">
                <h3>Primary Scan Input</h3>
                <span className="badge-text">Required</span>
            </div>

            {status === 'idle' && (
                <label
                    className={`upload-zone ${dragActive ? 'active' : ''}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input type="file" multiple={false} onChange={handleChange} accept="image/*,.dcm" />
                    <div className="upload-content">
                        <div className="upload-icon-wrapper">
                            <UploadCloud size={40} className="upload-icon" />
                        </div>
                        <h4>Drag & Drop Medical Scan</h4>
                        <p>Supports DICOM, JPEG, PNG arrays up to 500MB</p>
                        <button className="browse-btn" onClick={(e) => { e.preventDefault(); document.querySelector('input')?.click() }}>Browse Files</button>
                    </div>
                </label>
            )}

            {status === 'processing' && (
                <div className="processing-zone animate-fade-in">
                    <div className="processing-icon">
                        <Loader size={40} className="spin-icon text-accent" />
                    </div>
                    <h4>Voxelizing 2D Data...</h4>
                    <p className="status-text">Generative AI model reconstructing 3D volume</p>
                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${progress}%` }}>
                            <div className="progress-glow"></div>
                        </div>
                    </div>
                    <p className="progress-percentage">{progress}% Complete</p>
                </div>
            )}

            {status === 'success' && (
                <div className="success-zone animate-fade-in">
                    <CheckCircle size={48} className="success-icon" />
                    <h4>Reconstruction Complete</h4>
                    <p>Organ geometry successfully generated.</p>
                </div>
            )}
        </div>
    );
};

export default UploadZone;
