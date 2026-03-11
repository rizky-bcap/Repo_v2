'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Table as TiptapTable } from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import TiptapImage from '@tiptap/extension-image';
import TiptapLink from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Typography from '@tiptap/extension-typography';
import TiptapUnderline from '@tiptap/extension-underline';
import { common, createLowlight } from 'lowlight';
import { Toolbar } from './toolbar';

const lowlight = createLowlight(common);

interface EditorProps {
  content?: any;
  onUpdate?: (json: any) => void;
  editable?: boolean;
}

export function Editor({ content, onUpdate, editable = true }: EditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      TiptapTable.configure({
        resizable: true,
      }),
      TableRow,
      TableCell,
      TableHeader,
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      CodeBlockLowlight.configure({
        lowlight,
      }),
      TiptapImage.configure({
        allowBase64: false,
        HTMLAttributes: {
          class: 'editor-image',
        },
      }),
      TiptapLink.configure({
        openOnClick: false,
        autolink: true,
      }),
      Placeholder.configure({
        placeholder: 'Start writing or type / for commands...',
      }),
      Typography,
      TiptapUnderline,
    ],
    content,
    editable,
    onUpdate: ({ editor }) => {
      onUpdate?.(editor.getJSON());
    },
  });

  return (
    <div className="editor-wrapper">
      <Toolbar editor={editor} />
      <div className="mt-2">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
