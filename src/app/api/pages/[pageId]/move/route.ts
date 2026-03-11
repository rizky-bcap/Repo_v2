import { NextResponse } from "next/server";
import { mockPages } from "@/lib/mock-data";

interface RouteContext {
  params: Promise<{ pageId: string }>;
}

// PATCH /api/pages/[pageId]/move - Move a page to a new parent and/or position
export async function PATCH(request: Request, context: RouteContext) {
  const { pageId } = await context.params;

  const index = mockPages.findIndex((p) => p.id === pageId);

  if (index === -1) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const { parentId, position } = body;

    // Prevent moving a page under itself or its own descendants
    if (parentId !== undefined && parentId !== null) {
      if (parentId === pageId) {
        return NextResponse.json(
          { error: "Cannot move a page under itself" },
          { status: 400 }
        );
      }
      if (isDescendant(pageId, parentId)) {
        return NextResponse.json(
          { error: "Cannot move a page under one of its descendants" },
          { status: 400 }
        );
      }
      // Verify target parent exists
      if (!mockPages.find((p) => p.id === parentId)) {
        return NextResponse.json(
          { error: "Target parent page not found" },
          { status: 404 }
        );
      }
    }

    if (parentId !== undefined) {
      mockPages[index].parentId = parentId;
    }

    if (position !== undefined) {
      if (typeof position !== "number" || position < 0) {
        return NextResponse.json(
          { error: "Position must be a non-negative number" },
          { status: 400 }
        );
      }

      // Reorder siblings: shift others to make room
      const targetParentId = mockPages[index].parentId;
      const siblings = mockPages
        .filter(
          (p) =>
            p.parentId === targetParentId &&
            p.id !== pageId &&
            !p.isArchived
        )
        .sort((a, b) => a.position - b.position);

      // Reassign positions for siblings
      let pos = 0;
      for (const sibling of siblings) {
        if (pos === position) pos++;
        const sibIdx = mockPages.findIndex((p) => p.id === sibling.id);
        if (sibIdx !== -1) mockPages[sibIdx].position = pos;
        pos++;
      }

      mockPages[index].position = position;
    }

    mockPages[index].updatedAt = new Date().toISOString();

    return NextResponse.json({ page: mockPages[index] }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

function isDescendant(ancestorId: string, candidateId: string): boolean {
  const children = mockPages.filter((p) => p.parentId === ancestorId);
  for (const child of children) {
    if (child.id === candidateId) return true;
    if (isDescendant(child.id, candidateId)) return true;
  }
  return false;
}
