import React, { useState } from 'react';
import Navbar from './components/Navbar';
import DashboardPage from './pages/Dashboard';
import WidgetSearch from './components/WidgetSearch';
import AddWidgetModal from './components/AddWidgetModal';
import WidgetAddition from './components/widgetaddition';
import './index.css';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [searchQ, setSearchQ] = useState('');
  const [showAddWidgetModal, setShowAddWidgetModal] = useState(false);
  const [showWidgetAddition, setShowWidgetaddition] = useState(false);

  return (
    <div className="app">
      <Navbar />

      <div className="main">
        <div
          className="content"
          style={{ marginTop: '30px', padding: '20px' }}
        >
          <div
            className="header-row"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <h2>CNAPP Dashboard</h2>
            </div>

            <div className="widget-controls" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                className="add-widget-btn"
                onClick={() => setShowWidgetaddition(true)}
                style={{
                  backgroundColor: '#a3b0caff',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '6px 12px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                + Add Widget
              </button>

              <button
                style={{
                  backgroundColor: '#a3b0caff',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '6px 10px',
                  cursor: 'pointer',
                  fontSize: '16px',
                }}
                title="Refresh"
              >
                🔄
              </button>

              <button
                style={{
                  backgroundColor: '#a3b0caff', 
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '6px 12px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                Last 2 days ▾
              </button>
            </div>
          </div>

          {searchQ ? (
            <WidgetSearch query={searchQ} />
          ) : (
            <>
              {page === 'dashboard' && <DashboardPage />}
            </>
          )}
        </div>
      </div>

      {showAddWidgetModal && (
        <AddWidgetModal
          onClose={() => setShowAddWidgetModal(false)}
        />
      )}

      {showWidgetAddition && (
        <WidgetAddition
          categoryId="category-1"
          onClose={() => setShowWidgetaddition(false)}
        />
      )}
    </div>
  );
}
