import { create } from "zustand";

interface SidebarState {
  isCollapsed: boolean;
  toggleSidebar: () => void;
  setCollapsed: (value: boolean) => void;

  selectedPageId: string | null;
  setSelectedPage: (id: string | null) => void;

  expandedIds: Set<string>;
  toggleExpanded: (id: string) => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  isCollapsed: false,
  toggleSidebar: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
  setCollapsed: (value: boolean) => set({ isCollapsed: value }),

  selectedPageId: null,
  setSelectedPage: (id: string | null) => set({ selectedPageId: id }),

  expandedIds: new Set<string>(),
  toggleExpanded: (id: string) =>
    set((state) => {
      const next = new Set(state.expandedIds);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return { expandedIds: next };
    }),
}));
