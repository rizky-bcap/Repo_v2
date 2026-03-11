'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { EditorPage } from '@/components/editor/editor-page';

interface PageData {
  title: string;
  content: any;
}

export default function PageEditorRoute() {
  const params = useParams<{ pageId: string }>();
  const pageId = params.pageId;

  const [pageData, setPageData] = useState<PageData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pageId) return;

    setIsLoading(true);
    setError(null);

    fetch(`/api/pages/${pageId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load page');
        return res.json();
      })
      .then((data) => {
        setPageData(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [pageId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
          <p className="text-sm text-gray-500">Loading page...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-sm text-red-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 text-sm text-gray-500 underline hover:text-gray-700"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <EditorPage
      pageId={pageId}
      initialTitle={pageData?.title}
      initialContent={pageData?.content}
    />
  );
}
