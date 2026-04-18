import { NextRequest, NextResponse } from "next/server";

const backendBase =
  process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:3001";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  const response = await fetch(`${backendBase.replace(/\/$/, "")}/hairs/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return NextResponse.json(
      { message: "Failed to fetch hair", status: response.status },
      { status: response.status },
    );
  }

  const data = await response.json();
  return NextResponse.json(data);
}
