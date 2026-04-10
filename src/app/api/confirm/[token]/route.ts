import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST - confirm guest attendance via QR token
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    const guest = await prisma.guest.findUnique({
      where: { qrToken: token },
    });

    if (!guest) {
      return NextResponse.json({ error: "Guest not found" }, { status: 404 });
    }

    const updated = await prisma.guest.update({
      where: { qrToken: token },
      data: { confirmed: true },
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: "Failed to confirm" },
      { status: 500 }
    );
  }
}
