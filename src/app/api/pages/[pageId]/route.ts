import { NextResponse } from "next/server";
import { mockPages } from "@/lib/mock-data";

interface RouteContext {
  params: Promise<{ pageId: string }>;
}

// GET /api/pages/[pageId] - Get a single page by ID
export async function GET(_request: Request, context: RouteContext) {
  const { pageId } = await context.params;

  const page = mockPages.find((p) => p.id === pageId);

  if (!page) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  return NextResponse.json({ page }, { status: 200 });
}

// PATCH /api/pages/[pageId] - Update page title, content, or icon
export async function PATCH(request: Request, context: RouteContext) {
  const { pageId } = await context.params;

  const index = mockPages.findIndex((p) => p.id === pageId);

  if (index === -1) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const { title, content, plainText, icon } = body;

    if (title !== undefined) {
      if (typeof title !== "string" || title.trim().length === 0) {
        return NextResponse.json(
          { error: "Title must be a non-empty string" },
          { status: 400 }
        );
      }
      mockPages[index].title = title;
    }

    if (content !== undefined) {
      mockPages[index].content = content;
    }

    if (plainText !== undefined) {
      mockPages[index].plainText = plainText;
    }

    if (icon !== undefined) {
      mockPages[index].icon = icon;
    }

    mockPages[index].updatedAt = new Date().toISOString();
    mockPages[index].updatedById = "user-1";

    return NextResponse.json({ page: mockPages[index] }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

// DELETE /api/pages/[pageId] - Archive a page (soft delete)
export async function DELETE(_request: Request, context: RouteContext) {
  const { pageId } = await context.params;

  const index = mockPages.findIndex((p) => p.id === pageId);

  if (index === -1) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  // Archive the page and all its descendants
  const idsToArchive = collectDescendantIds(pageId);
  idsToArchive.push(pageId);

  for (const id of idsToArchive) {
    const idx = mockPages.findIndex((p) => p.id === id);
    if (idx !== -1) {
      mockPages[idx].isArchived = true;
      mockPages[idx].updatedAt = new Date().toISOString();
    }
  }

  return NextResponse.json(
    { message: "Page archived", archivedIds: idsToArchive },
    { status: 200 }
  );
}

function collectDescendantIds(parentId: string): string[] {
  const children = mockPages.filter((p) => p.parentId === parentId);
  const ids: string[] = [];
  for (const child of children) {
    ids.push(child.id);
    ids.push(...collectDescendantIds(child.id));
  }
  return ids;
}
