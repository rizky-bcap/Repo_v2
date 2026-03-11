import { NextResponse } from "next/server";
import { mockPages, mockFavorites, mockRecentActivity } from "@/lib/mock-data";

// GET /api/dashboard - Returns dashboard data: recent, favorites, recently edited
export async function GET() {
  // Recent pages: sorted by updatedAt descending, limit to 5
  const recentPages = [...mockPages]
    .filter((p) => !p.isArchived)
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 5)
    .map(summaryOf);

  // Favorite pages
  const favoritePages = mockFavorites
    .map((id) => mockPages.find((p) => p.id === id))
    .filter((p) => p && !p.isArchived)
    .map((p) => summaryOf(p!));

  // Recently edited: derived from activity log
  const recentlyEdited = mockRecentActivity
    .filter((a) => a.action === "edited")
    .slice(0, 5)
    .map((activity) => {
      const page = mockPages.find((p) => p.id === activity.pageId);
      return {
        ...activity,
        page: page ? summaryOf(page) : null,
      };
    })
    .filter((entry) => entry.page !== null);

  return NextResponse.json(
    { recentPages, favoritePages, recentlyEdited },
    { status: 200 }
  );
}

function summaryOf(page: (typeof mockPages)[number]) {
  return {
    id: page.id,
    title: page.title,
    icon: page.icon,
    parentId: page.parentId,
    updatedAt: page.updatedAt,
  };
}
