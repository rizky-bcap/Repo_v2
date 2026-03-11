export interface MockPage {
  id: string;
  workspaceId: string;
  parentId: string | null;
  title: string;
  content: any;
  plainText: string;
  icon: string | null;
  position: number;
  isArchived: boolean;
  createdById: string;
  updatedById: string;
  createdAt: string;
  updatedAt: string;
}

function tiptapDoc(text: string) {
  return {
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [{ type: "text", text }],
      },
    ],
  };
}

const WORKSPACE_ID = "workspace-1";
const USER_ID = "user-1";

export let mockPages: MockPage[] = [
  {
    id: "page-1",
    workspaceId: WORKSPACE_ID,
    parentId: null,
    title: "Getting Started",
    content: tiptapDoc(
      "Welcome to the documentation app. This guide will walk you through the basics of setting up your workspace and creating your first pages."
    ),
    plainText:
      "Welcome to the documentation app. This guide will walk you through the basics of setting up your workspace and creating your first pages.",
    icon: "🚀",
    position: 0,
    isArchived: false,
    createdById: USER_ID,
    updatedById: USER_ID,
    createdAt: "2026-02-01T10:00:00.000Z",
    updatedAt: "2026-03-10T14:30:00.000Z",
  },
  {
    id: "page-2",
    workspaceId: WORKSPACE_ID,
    parentId: null,
    title: "Architecture",
    content: tiptapDoc(
      "This section covers the high-level architecture of the system, including frontend and backend components."
    ),
    plainText:
      "This section covers the high-level architecture of the system, including frontend and backend components.",
    icon: "🏗️",
    position: 1,
    isArchived: false,
    createdById: USER_ID,
    updatedById: USER_ID,
    createdAt: "2026-02-05T09:00:00.000Z",
    updatedAt: "2026-03-08T11:00:00.000Z",
  },
  {
    id: "page-3",
    workspaceId: WORKSPACE_ID,
    parentId: "page-2",
    title: "Frontend",
    content: tiptapDoc(
      "The frontend is built with Next.js 14 using the App Router, React Server Components, and Tailwind CSS for styling."
    ),
    plainText:
      "The frontend is built with Next.js 14 using the App Router, React Server Components, and Tailwind CSS for styling.",
    icon: null,
    position: 0,
    isArchived: false,
    createdById: USER_ID,
    updatedById: USER_ID,
    createdAt: "2026-02-06T10:00:00.000Z",
    updatedAt: "2026-03-07T16:00:00.000Z",
  },
  {
    id: "page-4",
    workspaceId: WORKSPACE_ID,
    parentId: "page-2",
    title: "Backend",
    content: tiptapDoc(
      "The backend uses Next.js API routes with Prisma ORM for database access and NextAuth for authentication."
    ),
    plainText:
      "The backend uses Next.js API routes with Prisma ORM for database access and NextAuth for authentication.",
    icon: null,
    position: 1,
    isArchived: false,
    createdById: USER_ID,
    updatedById: USER_ID,
    createdAt: "2026-02-06T11:00:00.000Z",
    updatedAt: "2026-03-09T09:45:00.000Z",
  },
  {
    id: "page-5",
    workspaceId: WORKSPACE_ID,
    parentId: null,
    title: "API Reference",
    content: tiptapDoc(
      "Complete API reference for all available endpoints. Each endpoint includes request/response examples and authentication requirements."
    ),
    plainText:
      "Complete API reference for all available endpoints. Each endpoint includes request/response examples and authentication requirements.",
    icon: "📡",
    position: 2,
    isArchived: false,
    createdById: USER_ID,
    updatedById: USER_ID,
    createdAt: "2026-02-10T14:00:00.000Z",
    updatedAt: "2026-03-10T10:00:00.000Z",
  },
  {
    id: "page-6",
    workspaceId: WORKSPACE_ID,
    parentId: null,
    title: "Deployment Guide",
    content: tiptapDoc(
      "Step-by-step instructions for deploying the application to various cloud providers and CI/CD pipelines."
    ),
    plainText:
      "Step-by-step instructions for deploying the application to various cloud providers and CI/CD pipelines.",
    icon: "📦",
    position: 3,
    isArchived: false,
    createdById: USER_ID,
    updatedById: USER_ID,
    createdAt: "2026-02-15T08:00:00.000Z",
    updatedAt: "2026-03-06T12:00:00.000Z",
  },
  {
    id: "page-7",
    workspaceId: WORKSPACE_ID,
    parentId: "page-6",
    title: "AWS Setup",
    content: tiptapDoc(
      "Guide to deploying on AWS using ECS Fargate, RDS PostgreSQL, and CloudFront for CDN. Includes Terraform configurations."
    ),
    plainText:
      "Guide to deploying on AWS using ECS Fargate, RDS PostgreSQL, and CloudFront for CDN. Includes Terraform configurations.",
    icon: null,
    position: 0,
    isArchived: false,
    createdById: USER_ID,
    updatedById: USER_ID,
    createdAt: "2026-02-16T09:00:00.000Z",
    updatedAt: "2026-03-05T15:30:00.000Z",
  },
  {
    id: "page-8",
    workspaceId: WORKSPACE_ID,
    parentId: null,
    title: "Team Notes",
    content: tiptapDoc(
      "Internal team notes, meeting summaries, and action items. Updated weekly during sprint planning."
    ),
    plainText:
      "Internal team notes, meeting summaries, and action items. Updated weekly during sprint planning.",
    icon: "📝",
    position: 4,
    isArchived: false,
    createdById: USER_ID,
    updatedById: USER_ID,
    createdAt: "2026-02-20T13:00:00.000Z",
    updatedAt: "2026-03-11T08:00:00.000Z",
  },
];

export let mockFavorites: string[] = ["page-1", "page-5", "page-2"];

export interface MockActivity {
  id: string;
  pageId: string;
  userId: string;
  action: "created" | "edited" | "archived" | "moved";
  timestamp: string;
}

export let mockRecentActivity: MockActivity[] = [
  {
    id: "activity-1",
    pageId: "page-8",
    userId: USER_ID,
    action: "edited",
    timestamp: "2026-03-11T08:00:00.000Z",
  },
  {
    id: "activity-2",
    pageId: "page-1",
    userId: USER_ID,
    action: "edited",
    timestamp: "2026-03-10T14:30:00.000Z",
  },
  {
    id: "activity-3",
    pageId: "page-5",
    userId: USER_ID,
    action: "edited",
    timestamp: "2026-03-10T10:00:00.000Z",
  },
  {
    id: "activity-4",
    pageId: "page-4",
    userId: USER_ID,
    action: "edited",
    timestamp: "2026-03-09T09:45:00.000Z",
  },
  {
    id: "activity-5",
    pageId: "page-2",
    userId: USER_ID,
    action: "created",
    timestamp: "2026-02-05T09:00:00.000Z",
  },
];
