import React, { useState, useEffect } from 'react';
import useStore from '../store';

export default function WidgetAddition({ categoryId, onClose }) {
  const addWidget = useStore(state => state.addWidget);
  const removeWidget = useStore(state => state.removeWidget);
  const categories = useStore(state => state.categories);
  const [activeTab, setActiveTab] = useState('cspm');
  const [checkedWidgets, setCheckedWidgets] = useState({});
  const [isVisible, setIsVisible] = useState(false);

  const availableWidgets = {
    cspm: [
      { name: 'Cloud Accounts', type: 'donut', text: 'Connected vs Not Connected' },
      { name: 'Cloud Account Risk Assessment', type: 'donut', text: 'Passed / Failed / Warning' }
    ],
    cwpp: [
      { name: 'Top 5 Namespace Alerts', type: 'empty', text: 'No Graph data available!' },
      { name: 'Workload Alerts', type: 'empty', text: 'No Graph data available!' }
    ],
    registry: [
      { name: 'Image Risk Assessment', type: 'bar', text: 'Vulnerabilities by severity' },
      { name: 'Image Security Issues', type: 'bar', text: 'Security issues summary' }
    ]
  };

  const tabDisplayNames = {
    cspm: 'CSPM',
    cwpp: 'CWPP', 
    registry: 'Registry'
  };

  const getCurrentCategory = () => {
    let targetCategoryId = categoryId;
    if (categoryId === 'category-1') targetCategoryId = 'cspm';
    if (categoryId === 'category-2') targetCategoryId = 'cwpp';
    if (categoryId === 'category-3') targetCategoryId = 'registry';

    return categories.find(category => category.id === targetCategoryId) || categories[0];
  };

  const findWidgetCategory = (widgetName) => {
    for (const [categoryKey, widgets] of Object.entries(availableWidgets)) {
      if (widgets.find(w => w.name === widgetName)) {
        return categoryKey;
      }
    }
    return null;
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!categories.length) return;
    
    const initialState = {};
    Object.values(availableWidgets).flat().forEach(widget => {
      initialState[widget.name] = false;
    });
    
    categories.forEach(category => {
      if (category.widgets) {
        category.widgets.forEach(existingWidget => {
          if (
            existingWidget.name !== 'Add Placeholder' && 
            existingWidget.name !== 'Placeholder' &&
            initialState.hasOwnProperty(existingWidget.name)
          ) {
            initialState[existingWidget.name] = true;
          }
        });
      }
    });
    
    setCheckedWidgets(initialState);
  }, [categories]);

  useEffect(() => {
    const currentCategory = getCurrentCategory();
    if (currentCategory && activeTab !== currentCategory.id) {
      setActiveTab(currentCategory.id);
    }
  }, [categoryId]);

  const handleCheckboxChange = (widget, isChecked) => {
    const widgetCategoryId = findWidgetCategory(widget.name);
    if (!widgetCategoryId) return;

    const widgetCategory = categories.find(cat => cat.id === widgetCategoryId);
    if (!widgetCategory) return;

    const existingWidget = widgetCategory.widgets?.find(
      w => w.name.toLowerCase() === widget.name.toLowerCase()
    );

    if (isChecked) {
      if (existingWidget) {
        alert(`"${widget.name}" widget already exists in ${tabDisplayNames[widgetCategoryId]}!`);
        return;
      }
      addWidget(widgetCategoryId, { ...widget, id: `widget_${Date.now()}` });
    } else {
      if (existingWidget) {
        removeWidget(widgetCategoryId, existingWidget.id);
      }
    }

    setCheckedWidgets(prev => ({
      ...prev,
      [widget.name]: isChecked
    }));
  };

  const handleRowClick = (widget) => {
    const newState = !(checkedWidgets[widget.name] || false);
    handleCheckboxChange(widget, newState);
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => onClose(), 300);
  };

  return (
    <>
      <div 
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(2,6,23,0.4)',
          zIndex: 999,
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.3s ease'
        }}
        onClick={handleClose}
      />
      
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        height: '100vh',
        width: '500px',
        maxWidth: '90vw',
        background: 'white',
        boxShadow: '-10px 0 25px rgba(0,0,0,0.2)',
        zIndex: 1000,
        transform: isVisible ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s ease',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{
          background: '#3b4cb8',
          color: 'white',
          padding: '20px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0
        }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 500 }}>Add Widget</h3>
          <button
            onClick={handleClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: 24,
              cursor: 'pointer',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 6,
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
            onMouseOut={(e) => e.target.style.background = 'none'}
          >
            ×
          </button>
        </div>

        <div style={{ 
          padding: '24px', 
          flex: 1,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <p style={{ 
            color: '#666', 
            fontSize: 14, 
            marginBottom: 24, 
            lineHeight: '1.5'
          }}>
            Personalise your dashboard by adding the following widgets
          </p>

          <div style={{
            display: 'flex',
            borderBottom: '2px solid #f0f0f0',
            marginBottom: 24,
            flexShrink: 0
          }}>
            {Object.keys(availableWidgets).map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '14px 18px',
                  cursor: 'pointer',
                  fontSize: 14,
                  color: activeTab === tabKey ? '#3b4cb8' : '#666',
                  borderBottom: activeTab === tabKey ? '2px solid #3b4cb8' : '2px solid transparent',
                  fontWeight: activeTab === tabKey ? 600 : 'normal',
                  transition: 'all 0.2s',
                  borderRadius: '6px 6px 0 0'
                }}
              >
                {tabDisplayNames[tabKey]}
              </button>
            ))}
          </div>

          <div style={{ 
            flex: 1,
            overflowY: 'auto',
            marginRight: '-12px',
            paddingRight: '12px'
          }}>
            {availableWidgets[activeTab] && availableWidgets[activeTab].map((widget, index) => {
              const isChecked = Boolean(checkedWidgets[widget.name]);
              
              return (
                <div
                  key={`${widget.name}-${index}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '16px 12px',
                    marginBottom: '8px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: '1px solid transparent'
                  }}
                  onClick={() => handleRowClick(widget)}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#f8f9ff';
                    e.currentTarget.style.border = '1px solid #e6e8ff';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.border = '1px solid transparent';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <input
                    type="checkbox"
                    id={`${widget.name}-${index}`}
                    checked={isChecked}
                    readOnly
                    style={{
                      marginRight: 14,
                      width: 20,
                      height: 20,
                      accentColor: '#3b4cb8',
                      cursor: 'pointer'
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <label
                      htmlFor={`${widget.name}-${index}`}
                      style={{
                        fontSize: 15,
                        color: '#333',
                        cursor: 'pointer',
                        fontWeight: isChecked ? 600 : 'normal',
                        display: 'block',
                        marginBottom: '4px'
                      }}
                    >
                      {widget.name}
                    </label>
                    <div style={{
                      fontSize: 12,
                      color: '#888',
                      fontStyle: 'italic'
                    }}>
                      {widget.text}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 12,
          flexShrink: 0
        }}>
          <button
            onClick={handleClose}
            style={{
              padding: '10px 20px',
              borderRadius: 6,
              fontSize: 14,
              cursor: 'pointer',
              background: 'white',
              color: '#666',
              border: '1px solid #ddd',
              fontWeight: 500
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleClose}
            style={{
              padding: '10px 20px',
              borderRadius: 6,
              fontSize: 14,
              cursor: 'pointer',
              background: '#3b4cb8',
              color: 'white',
              border: '1px solid #3b4cb8',
              fontWeight: 500
            }}
          >
            Confirm
          </button>
        </div>
      </div>
    </>
  );
}
