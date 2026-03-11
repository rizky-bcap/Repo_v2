'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { RecentPages, type RecentPage } from './recent-pages';
import { Favorites, type FavoritePage } from './favorites';
import { FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

const mockRecentPages: RecentPage[] = [
  {
    id: '1',
    title: 'Getting Started',
    snippet: 'Welcome to DocuFlow. This guide will walk you through the basics...',
    updatedAt: '2 hours ago',
  },
  {
    id: '2',
    title: 'API Reference',
    snippet: 'Complete reference for the DocuFlow REST API endpoints...',
    updatedAt: '5 hours ago',
  },
  {
    id: '3',
    title: 'Frontend Architecture',
    snippet: 'Overview of the component structure and state management patterns...',
    updatedAt: '1 day ago',
  },
  {
    id: '4',
    title: 'Deployment Guide',
    snippet: 'Step-by-step instructions for deploying to production environments...',
    updatedAt: '2 days ago',
  },
  {
    id: '5',
    title: 'Team Notes',
    snippet: 'Meeting notes and action items from the last sprint review...',
    updatedAt: '3 days ago',
  },
];

const mockFavorites: FavoritePage[] = [
  { id: '1', title: 'Getting Started' },
  { id: '2', title: 'API Reference' },
  { id: '3', title: 'Architecture' },
  { id: '4', title: 'AWS Setup' },
];

interface RecentEdit {
  id: string;
  user: string;
  userInitials: string;
  pageTitle: string;
  editedAt: string;
}

const mockRecentEdits: RecentEdit[] = [
  { id: '1', user: 'Alice Chen', userInitials: 'AC', pageTitle: 'API Reference', editedAt: '30 minutes ago' },
  { id: '2', user: 'Bob Rivera', userInitials: 'BR', pageTitle: 'Deployment Guide', editedAt: '1 hour ago' },
  { id: '3', user: 'Carol Wu', userInitials: 'CW', pageTitle: 'Frontend Architecture', editedAt: '3 hours ago' },
  { id: '4', user: 'Dan Okafor', userInitials: 'DO', pageTitle: 'Getting Started', editedAt: '5 hours ago' },
];

export function Dashboard() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          {getGreeting()}
        </h1>
        <p className="mt-1 text-sm text-gray-500">Welcome back</p>
      </div>

      {/* Top grid: Recent Pages + Favorites */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Recent Pages - spans 2 columns */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Recent Pages</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentPages pages={mockRecentPages} />
          </CardContent>
        </Card>

        {/* Favorites */}
        <Card>
          <CardHeader>
            <CardTitle>Favorites</CardTitle>
          </CardHeader>
          <CardContent>
            <Favorites pages={mockFavorites} />
          </CardContent>
        </Card>
      </div>

      {/* Recently Edited - full width */}
      <Card>
        <CardHeader>
          <CardTitle>Recently Edited</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col">
            {mockRecentEdits.map((edit) => (
              <div
                key={edit.id}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors duration-100',
                  'hover:bg-gray-50 rounded-md'
                )}
              >
                {/* User avatar placeholder */}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs font-medium text-gray-600">
                  {edit.userInitials}
                </span>

                <span className="flex h-5 w-5 shrink-0 items-center justify-center text-gray-400">
                  <FileText className="h-4 w-4" />
                </span>

                <div className="flex-1 min-w-0">
                  <span className="text-sm text-gray-700">
                    <span className="font-medium text-gray-900">{edit.user}</span>
                    {' edited '}
                    <span className="font-medium text-gray-900">{edit.pageTitle}</span>
                  </span>
                </div>

                <span className="shrink-0 text-xs text-gray-400">
                  {edit.editedAt}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
