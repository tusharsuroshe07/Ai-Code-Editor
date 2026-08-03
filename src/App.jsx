import React, { useState, useEffect } from 'react';
import { 
  SUPPORTED_LANGUAGES, 
  INITIAL_FILES, 
  EXTENSIONS_CATALOG 
} from './constants';
import { ActivityBar } from './components/Sidebar/ActivityBar';
import { FileExplorer } from './components/Explorer/FileExplorer';
import { CodeEditor } from './components/Editor/CodeEditor';
import { ExtensionsManager } from './components/Extensions/ExtensionsManager';
import { AIPanel } from './components/AI/AIPanel';
import { TerminalPanel } from './components/Terminal/TerminalPanel';
import { GitPanel } from './components/Git/GitPanel';
import { SnippetsModal } from './components/Snippets/SnippetsModal';
import { StatusBar } from './components/StatusBar/StatusBar';
import { 
  Bot, 
  Sparkles, 
  X, 
  Plus, 
  Play, 
  Search, 
  Sliders, 
  FileCode 
} from 'lucide-react';

export function App() {
  const [files, setFiles] = useState(INITIAL_FILES);
  const [openTabIds, setOpenTabIds] = useState(['1', '2', '3']);
  const [activeFileId, setActiveFileId] = useState('1');
  
  const [activeView, setActiveView] = useState('explorer'); // 'explorer'|'search'|'extensions'|'git'|'snippets'|'settings'
  const [isAiOpen, setIsAiOpen] = useState(true);
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);
  const [isRunning, setIsRunning] = useState(false);

  const [theme, setTheme] = useState('vs-dark');
  const [extensions, setExtensions] = useState(EXTENSIONS_CATALOG);
  const [aiActionState, setAiActionState] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const activeFile = files.find(f => f.id === activeFileId) || files[0];
  const activeExtensionsCount = extensions.filter(e => e.enabled).length;

  // Keybindings listener (Ctrl+S, F5, Ctrl+I)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveCurrentFile();
      } else if (e.key === 'F5') {
        e.preventDefault();
        handleRunCode();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
        e.preventDefault();
        setIsAiOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeFileId, files]);

  const saveCurrentFile = () => {
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, modified: false } : f));
  };

  const handleSelectFile = (id) => {
    if (!openTabIds.includes(id)) {
      setOpenTabIds([...openTabIds, id]);
    }
    setActiveFileId(id);
  };

  const handleCloseTab = (id, e) => {
    e.stopPropagation();
    const nextTabs = openTabIds.filter(tId => tId !== id);
    setOpenTabIds(nextTabs);
    if (activeFileId === id && nextTabs.length > 0) {
      setActiveFileId(nextTabs[nextTabs.length - 1]);
    }
  };

  const handleCreateFile = (fileName, language) => {
    const newFile = {
      id: Date.now().toString(),
      name: fileName,
      language: language,
      content: `// New ${fileName} file created in Zenith AI Studio\n\n`,
      modified: true
    };
    setFiles([...files, newFile]);
    setOpenTabIds([...openTabIds, newFile.id]);
    setActiveFileId(newFile.id);
  };

  const handleDeleteFile = (id) => {
    const updatedFiles = files.filter(f => f.id !== id);
    setFiles(updatedFiles);
    handleCloseTab(id, { stopPropagation: () => {} });
  };

  const handleContentChange = (newContent) => {
    setFiles(prev => prev.map(f => {
      if (f.id === activeFileId) {
        return { ...f, content: newContent, modified: true };
      }
      return f;
    }));
  };

  const handleLanguageChange = (newLang) => {
    setFiles(prev => prev.map(f => {
      if (f.id === activeFileId) {
        return { ...f, language: newLang };
      }
      return f;
    }));
  };

  const handleToggleExtension = (extId) => {
    setExtensions(prev => prev.map(e => e.id === extId ? { ...e, enabled: !e.enabled } : e));
  };

  const handleRunCode = () => {
    setIsTerminalOpen(true);
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 500);
  };

  const handleTriggerAiAction = (action, code) => {
    setIsAiOpen(true);
    setAiActionState({ action, code, timestamp: Date.now() });
  };

  const handleApplyCodeDiff = (suggestedCode) => {
    if (suggestedCode) {
      handleContentChange(suggestedCode);
    }
  };

  const handleInsertSnippet = (snippetCode) => {
    if (activeFile) {
      handleContentChange(activeFile.content + '\n\n' + snippetCode);
    }
  };

  const handleResetTemplates = () => {
    setFiles(INITIAL_FILES);
    setOpenTabIds(['1', '2', '3']);
    setActiveFileId('1');
  };

  return (
    <div className="zenith-app">
      {/* Top Header Bar */}
      <header className="zenith-header">
        <div className="brand-logo">
          <div className="brand-badge">
            <Sparkles size={20} />
            <span>TS Code Editor</span>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.06)', padding: '2px 8px', borderRadius: '12px' }}>
            v2.5 Pro (Multi-Language)
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            className="btn-primary" 
            onClick={handleRunCode}
            style={{ padding: '6px 14px', fontSize: '0.8rem' }}
          >
            <Play size={14} fill="currentColor" /> Run Code (F5)
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="main-container">
        {/* Left Activity Icon Bar */}
        <ActivityBar 
          activeView={activeView}
          setActiveView={setActiveView}
          activeExtensionsCount={activeExtensionsCount}
          onRunCode={handleRunCode}
          isAiOpen={isAiOpen}
          setIsAiOpen={setIsAiOpen}
        />

        {/* Collapsible Left Drawer Panels */}
        {activeView === 'explorer' && (
          <FileExplorer 
            files={files}
            activeFileId={activeFileId}
            onSelectFile={handleSelectFile}
            onCreateFile={handleCreateFile}
            onDeleteFile={handleDeleteFile}
            onResetTemplates={handleResetTemplates}
          />
        )}

        {activeView === 'search' && (
          <div className="sidebar-panel">
            <div className="panel-header">Search Workspace</div>
            <div style={{ padding: '12px' }}>
              <div style={{ position: 'relative', marginBottom: '12px' }}>
                <Search size={14} style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="input-glass"
                  placeholder="Search code across files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ paddingLeft: '32px', fontSize: '0.8rem' }}
                />
              </div>

              {searchQuery && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Matching files:
                  {files.filter(f => f.content.toLowerCase().includes(searchQuery.toLowerCase())).map(f => (
                    <div 
                      key={f.id}
                      onClick={() => handleSelectFile(f.id)}
                      style={{ padding: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', marginTop: '6px', cursor: 'pointer' }}
                    >
                      📄 {f.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeView === 'extensions' && (
          <ExtensionsManager 
            extensions={extensions}
            onToggleExtension={handleToggleExtension}
          />
        )}

        {activeView === 'git' && (
          <GitPanel 
            files={files}
            activeFile={activeFile}
            onApplyDiff={handleApplyCodeDiff}
          />
        )}

        {activeView === 'snippets' && (
          <SnippetsModal 
            onInsertSnippet={handleInsertSnippet}
          />
        )}

        {activeView === 'settings' && (
          <div className="sidebar-panel">
            <div className="panel-header">IDE Settings</div>
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
              <div>
                <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '6px' }}>Editor Theme</label>
                <select className="input-glass" value={theme} onChange={(e) => setTheme(e.target.value)}>
                  <option value="vs-dark">VS Code Dark+</option>
                  <option value="dracula">Dracula</option>
                  <option value="synthwave">Synthwave 84</option>
                  <option value="light">Light</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '6px' }}>Default Indent Spaces</label>
                <select className="input-glass" defaultValue="2">
                  <option value="2">2 Spaces</option>
                  <option value="4">4 Spaces</option>
                </select>
              </div>

              <div style={{ marginTop: '12px' }}>
                <button className="btn-secondary" onClick={handleResetTemplates} style={{ width: '100%', justifyContent: 'center' }}>
                  Reset Demo Project Workspace
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Center Code Editor & Tab Bar */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* File Tab Bar */}
          <div className="tab-bar">
            {openTabIds.map(tabId => {
              const fileObj = files.find(f => f.id === tabId);
              if (!fileObj) return null;
              const isActive = tabId === activeFileId;

              return (
                <div
                  key={tabId}
                  className={`tab-item ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveFileId(tabId)}
                >
                  <FileCode size={14} />
                  <span>{fileObj.name}</span>
                  {fileObj.modified && <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38bdf8' }} />}
                  <button
                    className="close-tab-btn"
                    onClick={(e) => handleCloseTab(tabId, e)}
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>

          {/* Monaco Code Editor Area */}
          <div className="editor-container">
            <CodeEditor 
              file={activeFile}
              onContentChange={handleContentChange}
              onLanguageChange={handleLanguageChange}
              theme={theme}
              setTheme={setTheme}
              onRunCode={handleRunCode}
              onTriggerAiAction={handleTriggerAiAction}
              extensions={extensions}
            />

            {/* Bottom Output Terminal & Web Preview */}
            {isTerminalOpen && (
              <TerminalPanel 
                activeFile={activeFile}
                files={files}
                isRunning={isRunning}
                onToggleClose={() => setIsTerminalOpen(false)}
              />
            )}
          </div>
        </div>

        {/* Right AI Copilot Drawer */}
        {isAiOpen && (
          <AIPanel 
            activeFile={activeFile}
            onApplyCodeDiff={handleApplyCodeDiff}
            onClose={() => setIsAiOpen(false)}
            aiActionState={aiActionState}
          />
        )}
      </div>

      {/* IDE Footer Diagnostics Status Bar */}
      <StatusBar 
        activeFile={activeFile}
        activeExtensionsCount={activeExtensionsCount}
        onToggleTerminal={() => setIsTerminalOpen(!isTerminalOpen)}
        isTerminalOpen={isTerminalOpen}
      />
    </div>
  );
}

export default App;
