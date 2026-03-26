import React from 'react';
import { Search, Bell, Download, Upload } from 'lucide-react';
import './Header.css';

const Header: React.FC = () => {
    return (
        <header className="header glass-panel">
            <div className="header-search">
                <Search size={18} className="search-icon" />
                <input
                    type="text"
                    placeholder="Search patients, scans, or models..."
                    className="search-input"
                />
            </div>

            <div className="header-actions">
                <div className="patient-context">
                    <span className="context-label">Current Patient:</span>
                    <span className="context-value glass-pill">ID-7492 (Doe, J.)</span>
                </div>

                <button className="icon-btn">
                    <Bell size={18} />
                    <span className="badge"></span>
                </button>

                <button className="action-btn secondary">
                    <Upload size={16} />
                    <span>Upload New</span>
                </button>

                <button className="action-btn primary">
                    <Download size={16} />
                    <span>Export 3D</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
