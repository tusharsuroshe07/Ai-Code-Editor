import React, { useState, useRef } from 'react';
import Editor, { DiffEditor } from '@monaco-editor/react';
import { 
  Wand2, 
  Sparkles, 
  Split, 
  Play, 
  Check, 
  Copy, 
  Code2, 
  ShieldCheck
} from 'lucide-react';
import { SUPPORTED_LANGUAGES, IDE_THEMES } from '../../constants';

export const CodeEditor = ({ 
  file, 
  onContentChange, 
  onLanguageChange,
  theme, 
  setTheme,
  onRunCode,
  onTriggerAiAction,
  extensions
}) => {
  const [showDiff, setShowDiff] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isFormatting, setIsFormatting] = useState(false);
  const editorRef = useRef(null);

  if (!file) {
    return (
      <div className="code-window" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
        No file opened. Select a file from the explorer.
      </div>
    );
  }

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;

    // Define custom Themes in Monaco
    monaco.editor.defineTheme('synthwave', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'ff79c6', fontStyle: 'bold' },
        { token: 'string', foreground: 'f1fa8c' },
        { token: 'number', foreground: 'bd93f9' },
        { token: 'function', foreground: '50fa7b' }
      ],
      colors: {
        'editor.background': '#13111c',
        'editor.foreground': '#f8f8f2',
        'editor.lineHighlightBackground': '#211c38',
        'editorCursor.foreground': '#ff79c6'
      }
    });

    monaco.editor.defineTheme('dracula', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#282a36',
        'editor.foreground': '#f8f8f2'
      }
    });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(file.content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleFormatCode = () => {
    if (!extensions.find(e => e.id === 'ext-prettier')?.enabled) {
      alert("Prettier Code Formatter extension is disabled. Please enable it in the Extensions tab.");
      return;
    }
    setIsFormatting(true);
    if (editorRef.current) {
      editorRef.current.getAction('editor.action.formatDocument')?.run();
    }
    setTimeout(() => setIsFormatting(false), 600);
  };

  return (
    <div className="code-window" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Editor Header Toolbar */}
      <div 
        style={{ 
          height: '42px', 
          background: '#0e121d', 
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Language Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Code2 size={16} style={{ color: 'var(--accent-cyan)' }} />
            <select
              value={file.language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="input-glass"
              style={{ padding: '4px 8px', fontSize: '0.8rem', background: '#161b29', width: 'auto' }}
            >
              {SUPPORTED_LANGUAGES.map(lang => (
                <option key={lang.id} value={lang.id}>
                  {lang.icon} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Theme Selector */}
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="input-glass"
            style={{ padding: '4px 8px', fontSize: '0.8rem', background: '#161b29', width: 'auto' }}
          >
            {IDE_THEMES.map(t => (
              <option key={t.id} value={t.id}>
                🎨 {t.name}
              </option>
            ))}
          </select>

          {/* Active Linters Badge */}
          {extensions.find(e => e.id === 'ext-linter')?.enabled && (
            <span className="tag-badge tag-emerald" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={12} /> ESLint Active
            </span>
          )}
        </div>

        {/* AI & Editor Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            className="btn-secondary" 
            onClick={handleFormatCode}
            title="Prettier Auto-Format (Alt+Shift+F)"
            style={{ fontSize: '0.75rem', padding: '4px 8px' }}
          >
            <Wand2 size={14} className={isFormatting ? 'spin' : ''} />
            Format
          </button>

          <button 
            className={`btn-secondary ${showDiff ? 'active' : ''}`}
            onClick={() => setShowDiff(!showDiff)}
            title="Toggle Git Diff Mode"
            style={{ fontSize: '0.75rem', padding: '4px 8px' }}
          >
            <Split size={14} />
            {showDiff ? 'Editor View' : 'Git Diff'}
          </button>

          <button 
            className="btn-secondary" 
            onClick={handleCopyCode}
            title="Copy Code"
            style={{ fontSize: '0.75rem', padding: '4px 8px' }}
          >
            {isCopied ? <Check size={14} style={{ color: '#10b981' }} /> : <Copy size={14} />}
          </button>

          <button 
            className="btn-primary" 
            onClick={onRunCode}
            style={{ padding: '4px 12px', fontSize: '0.75rem' }}
          >
            <Play size={14} fill="currentColor" /> Run
          </button>
        </div>
      </div>

      {/* AI Quick Actions Bar */}
      {extensions.find(e => e.id === 'ext-ai-copilot')?.enabled && (
        <div 
          style={{ 
            height: '32px', 
            background: 'rgba(56, 189, 248, 0.06)', 
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '0 16px',
            fontSize: '0.75rem'
          }}
        >
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Sparkles size={14} /> AI Copilot:
          </span>
          <button 
            className="btn-secondary"
            onClick={() => onTriggerAiAction('explain', file.content)}
            style={{ padding: '2px 8px', fontSize: '0.75rem', border: 'none', background: 'rgba(255,255,255,0.06)' }}
          >
            💡 Explain Code
          </button>
          <button 
            className="btn-secondary"
            onClick={() => onTriggerAiAction('fix', file.content)}
            style={{ padding: '2px 8px', fontSize: '0.75rem', border: 'none', background: 'rgba(255,255,255,0.06)' }}
          >
            🐛 Auto-Fix Bugs
          </button>
          <button 
            className="btn-secondary"
            onClick={() => onTriggerAiAction('optimize', file.content)}
            style={{ padding: '2px 8px', fontSize: '0.75rem', border: 'none', background: 'rgba(255,255,255,0.06)' }}
          >
            ⚡ Optimize Performance
          </button>
          <button 
            className="btn-secondary"
            onClick={() => onTriggerAiAction('test', file.content)}
            style={{ padding: '2px 8px', fontSize: '0.75rem', border: 'none', background: 'rgba(255,255,255,0.06)' }}
          >
            🧪 Generate Unit Tests
          </button>
        </div>
      )}

      {/* Main Code Editor Window */}
      <div style={{ flex: 1, position: 'relative' }}>
        {showDiff ? (
          <DiffEditor
            original={file.content}
            modified={file.content + '\n// Zenith AI Modified Version'}
            language={file.language}
            theme={theme === 'light' ? 'light' : 'vs-dark'}
            options={{
              readOnly: false,
              renderSideBySide: true,
              minimap: { enabled: false }
            }}
          />
        ) : (
          <Editor
            height="100%"
            language={file.language}
            value={file.content}
            theme={theme === 'light' ? 'light' : theme === 'synthwave' ? 'synthwave' : theme === 'dracula' ? 'dracula' : 'vs-dark'}
            onChange={(value) => onContentChange(value || '')}
            onMount={handleEditorDidMount}
            options={{
              fontSize: 14,
              fontFamily: "'Fira Code', Consolas, monospace",
              fontLigatures: true,
              minimap: { enabled: true },
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              automaticLayout: true,
              tabSize: 2,
              smoothScrolling: true,
              cursorBlinking: 'smooth',
              cursorSmoothCaretAnimation: 'on',
              bracketPairColorization: { enabled: true },
              suggestOnTriggerCharacters: true
            }}
          />
        )}
      </div>
    </div>
  );
};
