import React from 'react';
import { Activity, Image as ImageIcon, Box, Settings, User } from 'lucide-react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Activity className="logo-icon" />
                <h2>VoxelMed</h2>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-group">
                    <p className="nav-title">WORKSPACE</p>
                    <a href="#" className="nav-item active">
                        <ImageIcon size={20} />
                        <span>2D Scans</span>
                    </a>
                    <a href="#" className="nav-item">
                        <Box size={20} />
                        <span>3D Generation</span>
                    </a>
                    <a href="#" className="nav-item">
                        <Activity size={20} />
                        <span>Surgical Planning</span>
                    </a>
                </div>
            </nav>

            <div className="sidebar-footer">
                <a href="#" className="nav-item">
                    <Settings size={20} />
                    <span>Settings</span>
                </a>
                <div className="user-profile">
                    <div className="avatar">
                        <User size={18} />
                    </div>
                    <div className="user-info">
                        <p className="user-name">Dr. Sarah Chen</p>
                        <p className="user-role">Neurosurgeon</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
