'use client';

import { ReactNode } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Sidebar } from '@/components/layout/sidebar';
import { PageTree } from '@/components/page-tree/page-tree';
import { useSidebarStore } from '@/stores/sidebar-store';

interface WorkspaceProviderProps {
  children: ReactNode;
}

export function WorkspaceProvider({ children }: WorkspaceProviderProps) {
  const isCollapsed = useSidebarStore((s) => s.isCollapsed);
  const toggleSidebar = useSidebarStore((s) => s.toggleSidebar);

  return (
    <AppShell
      sidebar={
        <Sidebar isCollapsed={isCollapsed} onToggleCollapse={toggleSidebar}>
          <PageTree />
        </Sidebar>
      }
    >
      {children}
    </AppShell>
  );
}
