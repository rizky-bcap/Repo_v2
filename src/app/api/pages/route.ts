import { NextResponse } from "next/server";
import { mockPages } from "@/lib/mock-data";

// GET /api/pages - List all non-archived pages for the workspace
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const workspaceId = searchParams.get("workspaceId") ?? "workspace-1";
  const includeArchived = searchParams.get("includeArchived") === "true";

  const pages = mockPages.filter((p) => {
    if (p.workspaceId !== workspaceId) return false;
    if (!includeArchived && p.isArchived) return false;
    return true;
  });

  return NextResponse.json({ pages }, { status: 200 });
}

// POST /api/pages - Create a new page
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, parentId, workspaceId, icon } = body;

    if (!title || typeof title !== "string") {
      return NextResponse.json(
        { error: "Title is required and must be a string" },
        { status: 400 }
      );
    }

    const wsId = workspaceId ?? "workspace-1";

    // Determine position: place at end of siblings
    const siblings = mockPages.filter(
      (p) => p.parentId === (parentId ?? null) && p.workspaceId === wsId
    );
    const nextPosition =
      siblings.length > 0
        ? Math.max(...siblings.map((p) => p.position)) + 1
        : 0;

    const now = new Date().toISOString();
    const newPage = {
      id: `page-${Date.now()}`,
      workspaceId: wsId,
      parentId: parentId ?? null,
      title,
      content: {
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [{ type: "text", text: "" }],
          },
        ],
      },
      plainText: "",
      icon: icon ?? null,
      position: nextPosition,
      isArchived: false,
      createdById: "user-1",
      updatedById: "user-1",
      createdAt: now,
      updatedAt: now,
    };

    mockPages.push(newPage);

    return NextResponse.json({ page: newPage }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
