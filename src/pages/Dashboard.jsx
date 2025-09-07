import React, { useState } from 'react';
import useStore from '../store';
import Widget from '../components/Widget';
import AddWidgetModal from '../components/AddWidgetModal';

export default function Dashboard() {
  const searchTerm = useStore(state => state.searchTerm.toLowerCase());
  const categories = useStore(state => state.getFilteredCategories(searchTerm));
  const [addingTo, setAddingTo] = useState(null);

  return (
    <div>
      {categories.map((cat) => {
        const filteredWidgets = cat.widgets.filter(
          (w) =>
            !searchTerm ||
            w.name.toLowerCase().includes(searchTerm) ||
            (w.text || '').toLowerCase().includes(searchTerm)
        );

        return (
          <section key={cat.id} style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 8 }}>{cat.title}</h3>

            <div className="widget-grid">
              {filteredWidgets.map((w) => (
                <Widget key={w.id} widget={w} categoryId={cat.id} />
              ))}

              <div
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <button
                  onClick={() => setAddingTo(cat.id)}
                  style={{
                    backgroundColor: '#f3f4f6',
                    color: '#374151', 
                    border: '1px solid #d1d5db',
                    padding: '6px 12px', 
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor = '#e5e7eb')
                  }
                  onMouseOut={(e) =>
                    (e.target.style.backgroundColor = '#f3f4f6')
                  }
                >
                  + Add Widget
                </button>
              </div>
            </div>

            {addingTo === cat.id && (
              <AddWidgetModal
                categoryId={cat.id}
                onClose={() => setAddingTo(null)}
              />
            )}
          </section>
        );
      })}
    </div>
  );
}
