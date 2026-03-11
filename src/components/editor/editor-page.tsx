'use client';

import { useState, useCallback } from 'react';
import { Editor } from './editor';

interface EditorPageProps {
  pageId?: string;
  initialTitle?: string;
  initialContent?: any;
}

export function EditorPage({
  pageId,
  initialTitle = '',
  initialContent,
}: EditorPageProps) {
  const [title, setTitle] = useState(initialTitle);
  const [saveStatus, setSaveStatus] = useState('Last saved: just now');

  const handleUpdate = useCallback((json: any) => {
    setSaveStatus('Last saved: just now');
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Untitled"
        className="text-3xl font-bold border-none outline-none w-full bg-transparent placeholder-gray-300"
      />
      <p className="text-sm text-gray-400 mt-1 mb-6">{saveStatus}</p>
      <Editor content={initialContent} onUpdate={handleUpdate} />
    </div>
  );
}
