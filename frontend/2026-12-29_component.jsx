// Type      : React Component
// Date      : 2026-12-29
// ───────────────────────────────────────────────────────
import React, { useState, useEffect, useMemo } from 'react';

/**
 * @typedef {Object} SearchFilterProps
 * @property {string[]} items
 */

export function RealTimeSearchFilter({ items = [] }) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const filteredItems = useMemo(() => {
    if (!debouncedQuery.trim()) return items;
    return items.filter(item => 
      item.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
  }, [items, debouncedQuery]);

  const highlightMatch = (text, highlight) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={i} style={{ backgroundColor: '#ffeb3b', fontWeight: 'bold' }}>{part}</span>
      ) : (
        part
      )
    );
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search items..."
        style={{ width: '100%', padding: '10px', fontSize: '16px', boxSizing: 'border-box', marginBottom: '15px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxHeight: '250px', overflowY: 'auto' }}>
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <li key={index} style={{ padding: '10px', borderBottom: '1px solid #eee', fontSize: '14px' }}>
              {highlightMatch(item, debouncedQuery)}
            </li>
          ))
        ) : (
          <li style={{ padding: '10px', textAlign: 'center', color: '#888' }}>No results found</li>
        )}
      </ul>
    </div>
  );
}

export default RealTimeSearchFilter;
