'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, FileText, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PageTreeNode {
  id: string;
  title: string;
  icon?: React.ReactNode;
  children?: PageTreeNode[];
  isExpanded?: boolean;
}

interface TreeItemProps {
  node: PageTreeNode;
  depth: number;
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export function TreeItem({ node, depth, selectedId, onSelect }: TreeItemProps) {
  const [isExpanded, setIsExpanded] = useState(node.isExpanded ?? false);
  const [isHovered, setIsHovered] = useState(false);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selectedId === node.id;

  const handleToggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasChildren) {
      setIsExpanded((prev) => !prev);
    }
  };

  const handleSelect = () => {
    onSelect?.(node.id);
  };

  return (
    <div>
      <div
        className={cn(
          'group flex items-center gap-1 py-1 px-2 cursor-pointer transition-colors duration-100',
          'hover:bg-gray-200/50 rounded-md',
          isSelected && 'bg-gray-200 rounded-md'
        )}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={handleSelect}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Expand/collapse chevron */}
        <button
          onClick={handleToggleExpand}
          className={cn(
            'flex h-5 w-5 shrink-0 items-center justify-center rounded-sm transition-colors',
            hasChildren
              ? 'text-gray-400 hover:text-gray-600 hover:bg-gray-300/50'
              : 'text-transparent pointer-events-none'
          )}
          aria-label={isExpanded ? 'Collapse' : 'Expand'}
        >
          <motion.span
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.15, ease: 'easeInOut' }}
            className="flex items-center justify-center"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </motion.span>
        </button>

        {/* Page icon */}
        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-gray-400">
          {node.icon ?? <FileText className="h-4 w-4" />}
        </span>

        {/* Title */}
        <span className="flex-1 truncate text-sm text-gray-700">
          {node.title}
        </span>

        {/* More actions button (visible on hover) */}
        <button
          className={cn(
            'flex h-5 w-5 shrink-0 items-center justify-center rounded-sm text-gray-400 transition-opacity hover:text-gray-600 hover:bg-gray-300/50',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}
          onClick={(e) => e.stopPropagation()}
          aria-label="More actions"
        >
          <MoreHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Children */}
      <AnimatePresence initial={false}>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pl-4">
              {node.children!.map((child) => (
                <TreeItem
                  key={child.id}
                  node={child}
                  depth={depth + 1}
                  selectedId={selectedId}
                  onSelect={onSelect}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
