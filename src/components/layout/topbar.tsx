'use client';

import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Topbar() {
  return (
    <header
      className={cn(
        'flex h-12 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4'
      )}
    >
      {/* Left: Workspace name */}
      <div className="flex items-center">
        <span className="text-sm font-semibold text-gray-900">DocuFlow</span>
      </div>

      {/* Center: Search input */}
      <div className="flex items-center">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search pages..."
            className="h-8 w-[300px] rounded-full bg-gray-100 pl-9 pr-4 text-sm text-gray-700 placeholder-gray-400 outline-none transition-colors focus:bg-gray-200/70"
          />
        </div>
      </div>

      {/* Right: User avatar */}
      <div className="flex items-center">
        <div className="h-8 w-8 rounded-full bg-gray-300" />
      </div>
    </header>
  );
}
