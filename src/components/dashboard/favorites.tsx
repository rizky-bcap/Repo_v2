import { Star, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FavoritePage {
  id: string;
  title: string;
}

interface FavoritesProps {
  pages: FavoritePage[];
}

export function Favorites({ pages }: FavoritesProps) {
  return (
    <div className="flex flex-col">
      {pages.map((page) => (
        <div
          key={page.id}
          className={cn(
            'group flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors duration-100',
            'hover:bg-gray-50 rounded-md'
          )}
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center text-amber-400">
            <Star className="h-4 w-4 fill-current" />
          </span>

          <span className="flex-1 truncate text-sm text-gray-700">
            {page.title}
          </span>

          <span className="shrink-0 text-gray-300 opacity-0 transition-opacity group-hover:opacity-100">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      ))}
    </div>
  );
}
