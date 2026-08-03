import React from 'react';
import { CODE_SNIPPETS } from '../../constants';
import { FileCode2, Plus, Sparkles } from 'lucide-react';

export const SnippetsModal = ({ onInsertSnippet }) => {
  return (
    <div className="sidebar-panel" style={{ width: '300px' }}>
      <div className="panel-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <FileCode2 size={16} style={{ color: '#6366f1' }} />
          <span>Snippets Library</span>
        </div>
      </div>

      <div style={{ padding: '12px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Click any snippet boilerplate to append or insert into active file.
        </p>

        {CODE_SNIPPETS.map((snip, index) => (
          <div 
            key={index}
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '12px',
              transition: 'border-color 0.2s'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <h4 style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>{snip.title}</h4>
              <span className="tag-badge tag-purple">{snip.language}</span>
            </div>

            <pre 
              style={{ 
                background: '#0a0d14', 
                padding: '8px', 
                borderRadius: '6px', 
                fontSize: '0.7rem', 
                maxHeight: '90px', 
                overflow: 'hidden', 
                color: 'var(--text-muted)',
                marginBottom: '8px',
                fontFamily: 'var(--font-mono)'
              }}
            >
              {snip.code}
            </pre>

            <button
              className="btn-secondary"
              onClick={() => onInsertSnippet(snip.code)}
              style={{ width: '100%', justifyContent: 'center', fontSize: '0.75rem', padding: '4px 8px' }}
            >
              <Plus size={12} /> Insert Snippet to Code
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
