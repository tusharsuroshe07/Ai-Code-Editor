import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  Power, 
  Star, 
  Download, 
  ShieldCheck, 
  Bot, 
  Wand2, 
  Palette, 
  Keyboard, 
  FileCode2, 
  GitBranch, 
  Globe
} from 'lucide-react';

export const ExtensionsManager = ({ extensions, onToggleExtension }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const categories = ['All', 'AI & Machine Learning', 'Formatters', 'Themes', 'Linters', 'Keymaps', 'Snippets', 'Version Control', 'Tooling'];

  const getExtensionIcon = (iconName) => {
    switch(iconName) {
      case 'Bot': return <Bot size={20} style={{ color: '#38bdf8' }} />;
      case 'Wand2': return <Wand2 size={20} style={{ color: '#a855f7' }} />;
      case 'Palette': return <Palette size={20} style={{ color: '#f43f5e' }} />;
      case 'ShieldCheck': return <ShieldCheck size={20} style={{ color: '#10b981' }} />;
      case 'Keyboard': return <Keyboard size={20} style={{ color: '#f59e0b' }} />;
      case 'FileCode2': return <FileCode2 size={20} style={{ color: '#6366f1' }} />;
      case 'GitBranch': return <GitBranch size={20} style={{ color: '#ec4899' }} />;
      case 'Globe': return <Globe size={20} style={{ color: '#06b6d4' }} />;
      default: return <Bot size={20} />;
    }
  };

  const filteredExtensions = extensions.filter(ext => {
    const matchesSearch = ext.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ext.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || ext.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const activeCount = extensions.filter(e => e.enabled).length;

  return (
    <div className="sidebar-panel" style={{ width: '320px' }}>
      <div className="panel-header">
        <span>Extensions ({activeCount}/{extensions.length} Active)</span>
      </div>

      <div style={{ padding: '12px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ position: 'relative', marginBottom: '8px' }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="input-glass"
            placeholder="Search extensions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '32px', fontSize: '0.8rem' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`btn-secondary ${filterCategory === cat ? 'active' : ''}`}
              style={{
                fontSize: '0.7rem',
                padding: '3px 8px',
                whiteSpace: 'nowrap',
                background: filterCategory === cat ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
                color: filterCategory === cat ? '#38bdf8' : 'var(--text-muted)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filteredExtensions.map((ext) => (
          <div
            key={ext.id}
            style={{
              background: ext.enabled ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.2)',
              border: ext.enabled ? '1px solid var(--border-glow)' : '1px solid var(--border-color)',
              borderRadius: '10px',
              padding: '12px',
              transition: 'all 0.2s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div 
                  style={{ 
                    padding: '8px', 
                    borderRadius: '8px', 
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  {getExtensionIcon(ext.icon)}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{ext.name}</h4>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>by {ext.author} • v{ext.version}</span>
                </div>
              </div>

              <button
                onClick={() => onToggleExtension(ext.id)}
                title={ext.enabled ? 'Disable Extension' : 'Enable Extension'}
                style={{
                  background: ext.enabled ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.06)',
                  border: 'none',
                  color: ext.enabled ? '#10b981' : 'var(--text-muted)',
                  padding: '6px 10px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Power size={12} />
                {ext.enabled ? 'Enabled' : 'Disabled'}
              </button>
            </div>

            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '8px' }}>
              {ext.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              <span className="tag-badge tag-cyan">{ext.category}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <Download size={11} /> {ext.downloads}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#f59e0b' }}>
                  <Star size={11} fill="#f59e0b" /> {ext.rating}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
