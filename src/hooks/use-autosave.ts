"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useDebouncedCallback } from "./use-debounce";

type SaveStatus = "idle" | "saving" | "saved" | "error";

interface UseAutosaveProps {
  pageId: string;
  content: unknown;
  title: string;
  delay?: number;
}

interface UseAutosaveReturn {
  saveStatus: SaveStatus;
  lastSavedAt: Date | null;
}

export function useAutosave({
  pageId,
  content,
  title,
  delay = 2000,
}: UseAutosaveProps): UseAutosaveReturn {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const isFirstRender = useRef(true);

  const save = useCallback(
    async (currentContent: unknown, currentTitle: string) => {
      setSaveStatus("saving");

      try {
        const response = await fetch(`/api/pages/${pageId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: currentContent, title: currentTitle }),
        });

        if (!response.ok) {
          throw new Error("Failed to save");
        }

        setSaveStatus("saved");
        setLastSavedAt(new Date());
      } catch {
        setSaveStatus("error");
      }
    },
    [pageId]
  );

  const debouncedSave = useDebouncedCallback(
    (currentContent: unknown, currentTitle: string) => {
      save(currentContent, currentTitle);
    },
    delay
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    debouncedSave(content, title);
  }, [content, title, debouncedSave]);

  return { saveStatus, lastSavedAt };
}
