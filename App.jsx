import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import Home from './components/Home';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('markdown-notes-theme');
    return saved || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('markdown-notes-theme', theme);
    document.documentElement.className = theme === 'light' ? 'light-theme' : '';
  }, [theme]);

  // Debounced Save Logic
  const saveTimeoutRef = React.useRef(null);
  const debouncedSave = (data) => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      localStorage.setItem('markdown-notes-data', JSON.stringify(data));
    }, 1000); // 1 second debounce
  };

  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('markdown-notes-data');
      if (saved) {
        // Schema Migration for Tags
        return JSON.parse(saved).map(note => ({
          ...note,
          tags: note.tags || [],
          theme: note.theme || 'default'
        }));
      } else {
        const initialNote = {
          id: Date.now().toString(),
          content: '# Welcome to Premium Markdown Notes\n\nExperience a truly classy and elegant writing environment designed for both PC and Mobile.\n\n## New Features\n- **Elegant Typography**: Powered by *Playfair Display* and *Spectral*.\n- **Premium UI**: Genuine glassmorphism and smooth transitions.\n- **Tags & Search**: Categorize and find your notes instantly.\n- **Advanced Toolbar**: Complete with Image uploads, Camera integration, and MDX support.\n- **Enhanced Exports**: Copy to Clipboard, Share, PDF/Print, and .md downloads.',
          tags: ['premium', 'welcome'],
          theme: 'default',
          updatedAt: Date.now()
        };
        return [initialNote];
      }
    } catch (e) {
      return [];
    }
  });

  const [activeNoteId, setActiveNoteId] = useState(() => {
    try {
      const saved = localStorage.getItem('markdown-notes-active-id');
      return saved ? JSON.parse(saved) : (notes.length > 0 ? notes[0].id : null);
    } catch {
      return notes.length > 0 ? notes[0].id : null;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [view, setView] = useState('home'); // 'home' or 'editor'
  const [lastDeletedNotes, setLastDeletedNotes] = useState(null);
  const [showUndo, setShowUndo] = useState(false);
  const undoTimerRef = React.useRef(null);

  // On mobile, default to home. On desktop, we might want to stay in editor if there's a note.
  useEffect(() => {
    if (activeNoteId && window.innerWidth > 768) {
      setView('editor');
    }
  }, []);

  useEffect(() => {
    debouncedSave(notes);
  }, [notes]);

  useEffect(() => {
    if (activeNoteId !== undefined) {
      localStorage.setItem('markdown-notes-active-id', JSON.stringify(activeNoteId));
    }
  }, [activeNoteId]);

  const handleAddNote = () => {
    const newNote = {
      id: Date.now().toString(),
      content: '',
      tags: [],
      theme: 'default',
      updatedAt: Date.now()
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setView('editor');
  };

  const handleDeleteNotes = (ids) => {
    const idArray = Array.isArray(ids) ? ids : [ids];
    const deletedNotes = notes.filter(n => idArray.includes(n.id));
    const remainingNotes = notes.filter(n => !idArray.includes(n.id));
    
    // Set buffer for Undo
    setLastDeletedNotes(deletedNotes);
    setShowUndo(true);
    
    // Clear existing timer
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    
    // Auto-hide toast after 5 seconds
    undoTimerRef.current = setTimeout(() => {
      setShowUndo(false);
    }, 5000);

    setNotes(remainingNotes);
    if (idArray.includes(activeNoteId)) {
      setActiveNoteId(remainingNotes.length > 0 ? remainingNotes[0].id : null);
    }
  };

  const handleUndoDelete = () => {
    if (lastDeletedNotes) {
      setNotes(prev => [...lastDeletedNotes, ...prev].sort((a, b) => b.updatedAt - a.updatedAt));
      setShowUndo(false);
      setLastDeletedNotes(null);
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    }
  };

  const handleUpdateNoteContent = (newContent) => {
    if (!activeNoteId) return;
    setNotes((prevNotes) => {
      return prevNotes.map((note) => 
        note.id === activeNoteId 
          ? { ...note, content: newContent, updatedAt: Date.now() } 
          : note
      );
    });
  };

  const handleUpdateNoteTags = (newTags) => {
    if (!activeNoteId) return;
    setNotes((prevNotes) => {
      return prevNotes.map((note) => 
        note.id === activeNoteId 
          ? { ...note, tags: newTags, updatedAt: Date.now() } 
          : note
      );
    });
  };

  const handleUpdateNoteTheme = (newTheme) => {
    if (!activeNoteId) return;
    setNotes((prevNotes) => {
      return prevNotes.map((note) => 
        note.id === activeNoteId 
          ? { ...note, theme: newTheme, updatedAt: Date.now() } 
          : note
      );
    });
  };

  const activeNote = notes.find((note) => note.id === activeNoteId) || null;

  return (
    <div className="app-root" style={{ 
      display: 'flex', 
      width: '100vw', 
      height: '100dvh', 
      overflow: 'hidden', 
      backgroundColor: 'var(--bg-dark)',
      position: 'relative'
    }}>
      <Sidebar 
        notes={notes}
        activeNoteId={activeNoteId}
        onSelectNote={(id) => {
          setActiveNoteId(id);
          setIsSidebarOpen(false);
          setView('editor');
        }}
        onAddNote={() => {
          handleAddNote();
          setIsSidebarOpen(false);
          setView('editor');
        }}
        onDeleteNote={handleDeleteNotes}
        theme={theme}
        onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main 
        className={`app-main-content ${isSidebarOpen ? 'sidebar-open' : ''}`}
        style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          position: 'relative',
          height: '100%',
          overflow: 'hidden',
          transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)'
        }}
      >
        <div 
          key={view} 
          className="animate-fade-in" 
          style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}
        >
          {view === 'home' ? (
            <Home 
              notes={notes}
              onSelectNote={(id) => {
                setActiveNoteId(id);
                setView('editor');
              }}
              onAddNote={handleAddNote}
              onDeleteNotes={handleDeleteNotes}
              onToggleSidebar={() => setIsSidebarOpen(true)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'row', width: '100%', height: '100%' }}>
              {activeNoteId && activeNote ? (
                <Editor 
                  note={activeNote}
                  onChange={handleUpdateNoteContent} 
                  onChangeTags={handleUpdateNoteTags}
                  onChangeTheme={handleUpdateNoteTheme}
                  onToggleSidebar={() => setIsSidebarOpen(true)}
                  onBack={() => setView('home')}
                />
              ) : (
                <div style={{ 
                  flex: 1, display: 'flex', flexDirection: 'column', 
                  alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)'
                }}>
                  <button 
                    className="mobile-only"
                    onClick={() => setIsSidebarOpen(true)}
                    style={{ position: 'absolute', top: '1rem', left: '1.5rem', color: 'var(--text-primary)' }}
                  >
                    <Menu size={24} />
                  </button>
                  <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>No note selected</p>
                  <button 
                    onClick={() => setView('home')}
                    style={{ 
                      padding: '0.5rem 1rem', 
                      background: 'var(--accent-primary)', 
                      color: 'var(--bg-dark)',
                      borderRadius: 'var(--radius-md)',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    Go to Home
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Premium Undo Toast */}
      {showUndo && (
        <div className="toast-container">
          <div className="toast">
            <span>{lastDeletedNotes?.length || 1} note{lastDeletedNotes?.length > 1 ? 's' : ''} deleted</span>
            <button className="toast-undo" onClick={handleUndoDelete}>
              Undo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
