'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Plus, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  children?: ReactNode;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ children, isCollapsed, onToggleCollapse }: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 0 : 240 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="relative shrink-0 overflow-hidden border-r border-gray-200 bg-gray-50"
    >
      <div className="flex h-full w-[240px] flex-col">
        {/* Top section: Pages label + add button */}
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
            Pages
          </span>
          <button
            className="flex h-6 w-6 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-600"
            aria-label="Create new page"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Middle: Page tree container */}
        <div id="page-tree-container" className="flex-1 overflow-y-auto px-2">
          {children}
        </div>

        {/* Bottom: Branding */}
        <div className="px-4 py-3">
          <span className="text-xs text-gray-400">DocuFlow</span>
        </div>
      </div>

      {/* Collapse toggle button */}
      <button
        onClick={onToggleCollapse}
        className={cn(
          'absolute top-3 -right-3 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 shadow-sm transition-colors hover:text-gray-600',
          isCollapsed && 'right-auto -right-3'
        )}
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </button>
    </motion.aside>
  );
}
