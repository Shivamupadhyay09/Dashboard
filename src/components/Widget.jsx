import React from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip
} from 'recharts';
import useStore from '../store';

const COLORS = ['#FF4D4F', '#FFB020', '#9CA3AF', '#10B981'];

const widgetContainer = {
  height: 150,
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

export default function Widget({ widget, categoryId }) {
  const removeWidget = useStore(state => state.removeWidget);

  function renderInner() {
    if (widget.type === 'risk' || widget.name === 'Cloud Account Risk Assessment') {
      const data = [
        { name: 'Failed', value: 1689, color: '#FF4D4F' },
        { name: 'Warning', value: 681, color: '#FFB020' },
        { name: 'Not available', value: 150, color: '#3B82F6' },
        { name: 'Passed', value: 5571, color: '#10B981' },
      ];
      const total = data.reduce((sum, d) => sum + d.value, 0);

      return (
        <div style={{ ...widgetContainer, flexDirection: 'row' }}>
          <div style={{ width: '50%', height: '100%', position: 'relative' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={40}
                  outerRadius={55}
                  paddingAngle={0}
                  dataKey="value"
                  startAngle={0}
                  endAngle={360}
                >
                  {data.map((entry, index) => (
                    <Cell key={index} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>{total}</div>
              <div style={{ fontSize: 11, color: '#6B7280' }}>Total</div>
            </div>
          </div>

          <div style={{ marginLeft: '16px', fontSize: '13px', color: '#374151' }}>
            {data.map((item, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: item.color,
                    marginRight: 6,
                  }}
                />
                {item.name} ({item.value})
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (widget.type === 'accounts' || widget.name === 'Cloud Accounts') {
      const connected = 2;
      const notConnected = 2;
      const total = connected + notConnected;

      const radius = 45;
      const circumference = 2 * Math.PI * radius;

      return (
        <div style={{ ...widgetContainer, flexDirection: 'row' }}>
          <div style={{ width: '55%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="#3B82F6"
                strokeWidth="8"
                strokeDasharray={`${circumference / 2} ${circumference}`}
                strokeDashoffset={0}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="8"
                strokeDasharray={`${circumference / 2} ${circumference}`}
                strokeDashoffset={-circumference / 2}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 'bold', color: '#111827' }}>{total}</div>
              <div style={{ fontSize: 11, color: '#6B7280' }}>Total</div>
            </div>
          </div>

          <div style={{ marginLeft: '20px', fontSize: '13px', color: '#374151' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#3B82F6',
                  marginRight: 8,
                }}
              />
              Connected ({connected})
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#38BDF8',
                  marginRight: 8,
                }}
              />
              Not Connected ({notConnected})
            </div>
          </div>
        </div>
      );
    }

    if (widget.type === 'donut') {
      const data = [
        { name: 'A', value: 400 },
        { name: 'B', value: 300 },
        { name: 'C', value: 300 },
        { name: 'D', value: 200 }
      ];
      return (
        <div style={widgetContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={45} outerRadius={60} paddingAngle={2}>
                {data.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (widget.type === 'registry' || widget.name === 'Image Risk Assessment') {
      return (
        <div style={{ ...widgetContainer, flexDirection: 'column', justifyContent: 'flex-start', padding: 16 }}>
          <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#1F2937', marginBottom: '4px' }}>
            7997
            <span style={{ fontSize: '12px', fontWeight: 'normal', color: '#6B7280', marginLeft: '6px' }}>
              Total Vulnerabilities
            </span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: '#E5E7EB', borderRadius: '4px',
            marginBottom: '12px', marginTop: '10px', overflow: 'hidden', display: 'flex' }}>
            <div style={{ width: '1.2%', height: '100%', backgroundColor: '#EF4444' }} />
            <div style={{ width: '18.8%', height: '100%', backgroundColor: '#F97316' }} />
            <div style={{ width: '25.0%', height: '100%', backgroundColor: '#F59E0B' }} />
            <div style={{ width: '55.0%', height: '100%', backgroundColor: '#8B5CF6' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#4B5563', fontWeight: '500' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '8px', height: '8px', backgroundColor: '#EF4444', borderRadius: '50%' }} />
              Critical (96)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '8px', height: '8px', backgroundColor: '#F97316', borderRadius: '50%' }} />
              High (1504)
            </div>
          </div>
        </div>
      );
    }

    if (widget.type === 'security' || widget.name === 'Image Security Issues') {
      return (
        <div style={{ ...widgetContainer, flexDirection: 'column', justifyContent: 'flex-start', padding: 16 }}>
          <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#1F2937', marginBottom: '4px' }}>
            7
            <span style={{ fontSize: '12px', fontWeight: 'normal', color: '#6B7280', marginLeft: '6px' }}>
              Total Images
            </span>
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: '#E5E7EB', borderRadius: '4px',
            marginBottom: '12px', marginTop: '10px', overflow: 'hidden', display: 'flex' }}>
            <div style={{ width: '43%', height: '100%', backgroundColor: '#991B1B' }} />
            <div style={{ width: '29%', height: '100%', backgroundColor: '#F97316' }} />
            <div style={{ width: '28%', height: '100%', backgroundColor: '#9CA3AF' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#4B5563', fontWeight: '500' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '8px', height: '8px', backgroundColor: '#991B1B', borderRadius: '50%' }} />
              Critical (3)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '8px', height: '8px', backgroundColor: '#F97316', borderRadius: '50%' }} />
              High (2)
            </div>
          </div>
        </div>
      );
    }

    if (widget.type === 'image' || widget.type === 'isk') {
      const data = [
        { name: 'Step 1', value: 1, color: '#FF4D4F' },
        { name: 'Step 2', value: 1, color: '#FFB020' },
        { name: 'Step 3', value: 1, color: '#10B981' },
        { name: 'Step 4', value: 1, color: '#3B82F6' }
      ];
      return (
        <div style={widgetContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis hide domain={[0, 2]} />
              <Tooltip />
              <Line type="linear" dataKey="value" stroke="#9CA3AF" strokeWidth={2}
                dot={{ r: 6, strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 7 }} />
              {data.map((entry, index) => (
                <circle key={index} cx={(index + 1) * (100 / (data.length + 1)) + '%'} cy="50%" r="6" fill={entry.color} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (widget.text && widget.text.trim() && widget.type !== 'empty') {
      return (
        <div style={{ 
          ...widgetContainer, 
          flexDirection: 'column', 
          justifyContent: 'flex-start', 
          padding: 16,
          textAlign: 'left'
        }}>
          <p style={{
            margin: 0,
            color: '#374151',
            fontSize: 14,
            lineHeight: 1.5,
            wordBreak: 'break-word'
          }}>
            {widget.text}
          </p>
        </div>
      );
    }

    return (
      <div style={{ ...widgetContainer, flexDirection: 'column', fontSize: 13, textAlign: 'center', gap: 8 }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="32" width="4" height="12" fill="#D1D5DB" rx="1"/>
          <rect x="14" y="28" width="4" height="16" fill="#D1D5DB" rx="1"/>
          <rect x="20" y="24" width="4" height="20" fill="#D1D5DB" rx="1"/>
          <rect x="26" y="20" width="4" height="24" fill="#D1D5DB" rx="1"/>
          <rect x="32" y="16" width="4" height="28" fill="#D1D5DB" rx="1"/>
          <rect x="38" y="12" width="4" height="32" fill="#D1D5DB" rx="1"/>
          <polyline points="10,34 16,30 22,26 28,22 34,18 40,14" stroke="#D1D5DB" strokeWidth="2"
            fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="10" cy="34" r="2" fill="#D1D5DB"/>
          <circle cx="16" cy="30" r="2" fill="#D1D5DB"/>
          <circle cx="22" cy="26" r="2" fill="#D1D5DB"/>
          <circle cx="28" cy="22" r="2" fill="#D1D5DB"/>
          <circle cx="34" cy="18" r="2" fill="#D1D5DB"/>
          <circle cx="40" cy="14" r="2" fill="#D1D5DB"/>
        </svg>
        <div style={{ color: '#9CA3AF', fontSize: '13px', fontWeight: '400',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
          No Graph data available
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div className="title" style={{ color: '#111827', fontWeight: '600' }}>{widget.name}</div>
        <button
          title="Remove"
          onClick={() => removeWidget(categoryId, widget.id)}
          style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
        >
          ✖
        </button>
      </div>
      {renderInner()}
    </div>
  );
}
