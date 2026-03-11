"use client";

import { useCallback, useEffect, useState } from "react";

export interface PageTreeNode {
  id: string;
  title: string;
  parentId: string | null;
  order: number;
  children: PageTreeNode[];
}

interface UsePageTreeReturn {
  pages: PageTreeNode[];
  isLoading: boolean;
  createPage: (data: { title: string; parentId?: string | null }) => Promise<void>;
  deletePage: (id: string) => Promise<void>;
  movePage: (id: string, data: { parentId?: string | null; order?: number }) => Promise<void>;
  refresh: () => Promise<void>;
}

export function usePageTree(): UsePageTreeReturn {
  const [pages, setPages] = useState<PageTreeNode[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPages = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/pages/tree");
      if (!response.ok) {
        throw new Error("Failed to fetch page tree");
      }
      const data: PageTreeNode[] = await response.json();
      setPages(data);
    } catch (error) {
      console.error("Error fetching page tree:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  const createPage = useCallback(
    async (data: { title: string; parentId?: string | null }) => {
      const response = await fetch("/api/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to create page");
      }

      await fetchPages();
    },
    [fetchPages]
  );

  const deletePage = useCallback(
    async (id: string) => {
      const response = await fetch(`/api/pages/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete page");
      }

      await fetchPages();
    },
    [fetchPages]
  );

  const movePage = useCallback(
    async (id: string, data: { parentId?: string | null; order?: number }) => {
      const response = await fetch(`/api/pages/${id}/move`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to move page");
      }

      await fetchPages();
    },
    [fetchPages]
  );

  return {
    pages,
    isLoading,
    createPage,
    deletePage,
    movePage,
    refresh: fetchPages,
  };
}
