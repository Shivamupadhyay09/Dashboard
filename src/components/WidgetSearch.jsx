import React from 'react';
import useStore from '../store';

export default function WidgetSearch({ query }){
  const results = useStore(state => state.searchWidgets(query));
  if(results.length === 0) return <div className="card">No results for "{query}"</div>;
  return (
    <div>
      <h3>Search results</h3>
      <div style={{display:'grid',gap:12}}>
        {results.map(r => (
          <div key={r.id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div>
              <div className="title">{r.name}</div>
              <div className="small">{r.text}</div>
              <div className="small">Category: {r.categoryTitle}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
