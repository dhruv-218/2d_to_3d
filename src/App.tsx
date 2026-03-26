import React, { useState } from 'react';
import Layout from './components/Layout';
import UploadZone from './components/UploadZone';
import OrganViewer3D from './components/OrganViewer3D';
import { Layers, Maximize, Target, Activity } from 'lucide-react';
import './App.css';

function App() {
  const [dataLoaded, setDataLoaded] = useState(false);

  return (
    <Layout>
      <div className="dashboard-grid">
        <div className="left-panel">
          <UploadZone onUploadComplete={() => setDataLoaded(true)} />

          <div className="surgical-tools glass-panel">
            <div className="tools-header">
              <h3>Surgical Planning Tools</h3>
            </div>
            <div className="tools-grid">
              <button className="tool-card" disabled={!dataLoaded}>
                <Target size={24} className="tool-icon" />
                <span>Add Marker</span>
              </button>
              <button className="tool-card" disabled={!dataLoaded}>
                <Layers size={24} className="tool-icon" />
                <span>Slice View</span>
              </button>
              <button className="tool-card" disabled={!dataLoaded}>
                <Activity size={24} className="tool-icon" />
                <span>Measure</span>
              </button>
              <button className="tool-card" disabled={!dataLoaded}>
                <Maximize size={24} className="tool-icon" />
                <span>Isolate</span>
              </button>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <OrganViewer3D isLoaded={dataLoaded} />
        </div>
      </div>
    </Layout>
  );
}

export default App;
