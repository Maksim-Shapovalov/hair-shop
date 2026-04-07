import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("query")?.trim() ?? "";
  const params = new URLSearchParams();

  if (query) {
    params.set("query", query);
  }

  const response = await fetch(`http://localhost:3001/products?${params.toString()}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return NextResponse.json(
      {
        message: "Failed to fetch products",
        status: response.status,
      },
      { status: response.status },
    );
  }

  const data = await response.json();
  return NextResponse.json(data);
}
