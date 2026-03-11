import { NextResponse } from "next/server";
import { mockPages } from "@/lib/mock-data";

// GET /api/search?q=query - Search pages by title and plainText
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim().toLowerCase();

  if (!query || query.length === 0) {
    return NextResponse.json(
      { error: "Query parameter 'q' is required" },
      { status: 400 }
    );
  }

  const results = mockPages
    .filter((p) => {
      if (p.isArchived) return false;
      return (
        p.title.toLowerCase().includes(query) ||
        p.plainText.toLowerCase().includes(query)
      );
    })
    .map((p) => ({
      id: p.id,
      title: p.title,
      icon: p.icon,
      parentId: p.parentId,
      // Return a snippet of matching text
      snippet: getSnippet(p.plainText, query),
      updatedAt: p.updatedAt,
    }));

  return NextResponse.json({ query, results, count: results.length }, { status: 200 });
}

function getSnippet(text: string, query: string, contextLength = 80): string {
  const lowerText = text.toLowerCase();
  const matchIndex = lowerText.indexOf(query);

  if (matchIndex === -1) return text.slice(0, contextLength) + "...";

  const start = Math.max(0, matchIndex - 30);
  const end = Math.min(text.length, matchIndex + query.length + contextLength);
  const prefix = start > 0 ? "..." : "";
  const suffix = end < text.length ? "..." : "";

  return prefix + text.slice(start, end) + suffix;
}
