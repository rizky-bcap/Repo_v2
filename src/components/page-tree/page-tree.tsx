'use client';

import { useState } from 'react';
import { TreeItem, type PageTreeNode } from './tree-item';

const mockPages: PageTreeNode[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    isExpanded: false,
  },
  {
    id: 'architecture',
    title: 'Architecture',
    isExpanded: true,
    children: [
      {
        id: 'architecture-frontend',
        title: 'Frontend',
      },
      {
        id: 'architecture-backend',
        title: 'Backend',
        children: [
          {
            id: 'architecture-backend-api-design',
            title: 'API Design',
          },
        ],
      },
    ],
  },
  {
    id: 'api-reference',
    title: 'API Reference',
  },
  {
    id: 'deployment-guide',
    title: 'Deployment Guide',
    isExpanded: false,
    children: [
      {
        id: 'deployment-aws-setup',
        title: 'AWS Setup',
      },
    ],
  },
  {
    id: 'team-notes',
    title: 'Team Notes',
  },
];

export function PageTree() {
  const [selectedId, setSelectedId] = useState<string | undefined>(
    'getting-started'
  );

  return (
    <nav className="flex flex-col gap-0.5 py-1" aria-label="Page tree">
      {mockPages.map((page) => (
        <TreeItem
          key={page.id}
          node={page}
          depth={0}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      ))}
    </nav>
  );
}
