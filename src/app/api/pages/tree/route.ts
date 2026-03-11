import { NextResponse } from "next/server";
import { mockPages } from "@/lib/mock-data";

// GET /api/pages/tree - Return flat list with parentId for building a tree on the client
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const workspaceId = searchParams.get("workspaceId") ?? "workspace-1";

  const pages = mockPages
    .filter((p) => p.workspaceId === workspaceId && !p.isArchived)
    .map((p) => ({
      id: p.id,
      parentId: p.parentId,
      title: p.title,
      icon: p.icon,
      position: p.position,
    }))
    .sort((a, b) => a.position - b.position);

  return NextResponse.json({ pages }, { status: 200 });
}
