import { FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RecentPage {
  id: string;
  title: string;
  snippet: string;
  updatedAt: string;
}

interface RecentPagesProps {
  pages: RecentPage[];
}

export function RecentPages({ pages }: RecentPagesProps) {
  return (
    <div className="flex flex-col">
      {pages.map((page) => (
        <div
          key={page.id}
          className={cn(
            'flex items-start gap-3 px-3 py-2.5 cursor-pointer transition-colors duration-100',
            'hover:bg-gray-50 rounded-md'
          )}
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-gray-400">
            <FileText className="h-4 w-4" />
          </span>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {page.title}
            </p>
            <p className="text-xs text-gray-400 truncate">{page.snippet}</p>
          </div>

          <span className="shrink-0 text-xs text-gray-400 mt-0.5">
            {page.updatedAt}
          </span>
        </div>
      ))}
    </div>
  );
}
