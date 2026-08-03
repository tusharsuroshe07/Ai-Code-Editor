import React, { useState } from 'react';
import { 
  FilePlus, 
  Trash2, 
  ChevronRight, 
  ChevronDown, 
  Folder, 
  FileCode, 
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../../constants';

export const FileExplorer = ({ 
  files, 
  activeFileId, 
  onSelectFile, 
  onCreateFile, 
  onDeleteFile,
  onResetTemplates
}) => {
  const [newFileName, setNewFileName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [selectedLang, setSelectedLang] = useState('javascript');
  const [folderOpen, setFolderOpen] = useState(true);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newFileName.trim()) return;

    // Detect language from extension or fallback
    let lang = selectedLang;
    const ext = '.' + newFileName.split('.').pop().toLowerCase();
    const matchedLang = SUPPORTED_LANGUAGES.find(l => l.ext === ext);
    if (matchedLang) {
      lang = matchedLang.id;
    }

    onCreateFile(newFileName.trim(), lang);
    setNewFileName('');
    setIsCreating(false);
  };

  const getLanguageIcon = (language) => {
    const matched = SUPPORTED_LANGUAGES.find(l => l.id === language);
    return matched ? matched.icon : '📄';
  };

  return (
    <div className="sidebar-panel">
      <div className="panel-header">
        <span>Explorer</span>
        <div style={{ display: 'flex', gap: '4px' }}>
          <button 
            className="btn-action-icon"
            onClick={() => setIsCreating(!isCreating)}
            title="New File"
          >
            <FilePlus size={16} />
          </button>
          <button 
            className="btn-action-icon"
            onClick={onResetTemplates}
            title="Reset Starter Files"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} style={{ padding: '10px 14px', background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid var(--border-color)' }}>
          <input
            type="text"
            className="input-glass"
            placeholder="Filename (e.g. app.py, index.html, solution.cpp)"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            autoFocus
          />
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            <select 
              className="input-glass"
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              style={{ fontSize: '0.75rem', padding: '4px 8px' }}
            >
              {SUPPORTED_LANGUAGES.map(lang => (
                <option key={lang.id} value={lang.id}>
                  {lang.icon} {lang.name} ({lang.ext})
                </option>
              ))}
            </select>
            <button type="submit" className="btn-primary" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
              Add
            </button>
          </div>
        </form>
      )}

      <div style={{ padding: '8px 12px' }}>
        <div 
          onClick={() => setFolderOpen(!folderOpen)}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px', 
            cursor: 'pointer', 
            fontWeight: 600, 
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            marginBottom: '6px'
          }}
        >
          {folderOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <Folder size={16} style={{ color: '#38bdf8' }} />
          <span>PROJECT_WORKSPACE</span>
        </div>

        {folderOpen && (
          <div style={{ paddingLeft: '14px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {files.map((file) => {
              const isActive = file.id === activeFileId;
              return (
                <div
                  key={file.id}
                  onClick={() => onSelectFile(file.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontFamily: 'var(--font-mono)',
                    background: isActive ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                    color: isActive ? '#38bdf8' : 'var(--text-secondary)',
                    borderLeft: isActive ? '3px solid #38bdf8' : '3px solid transparent',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                    <span>{getLanguageIcon(file.language)}</span>
                    <span style={{ whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                      {file.name}
                    </span>
                    {file.modified && (
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8' }} />
                    )}
                  </div>

                  {files.length > 1 && (
                    <button
                      className="btn-action-icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteFile(file.id);
                      }}
                      title="Delete File"
                      style={{ opacity: 0.6 }}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div style={{ marginTop: 'auto', padding: '14px', borderTop: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '6px' }}>
          <Sparkles size={16} />
          <span>Quick Preset Starters</span>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
          Instant multi-language templates
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button 
            className="btn-secondary" 
            onClick={() => onResetTemplates()}
            style={{ width: '100%', justifyContent: 'flex-start', fontSize: '0.75rem' }}
          >
            🚀 Full Stack Multi-Language
          </button>
        </div>
      </div>
    </div>
  );
};
