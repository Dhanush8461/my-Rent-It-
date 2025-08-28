import { NextResponse } from "next/server";
import prisma from "@/app/libs/prismadb";
import getCurrentUser from "@/app/actions/getCurrentUser";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ✅ Fetch deliveries for this user
    const deliveries = await prisma.delivery.findMany({
      where: {
        reservation: {
          userId: currentUser.id,
        },
      },
      include: {
        reservation: {
          include: {
            listing: true, // product details
          },
        },
        address: true, // delivery address
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(deliveries);
  } catch (error) {
    console.error("Deliveries error:", error);
    return NextResponse.json(
      { error: "Failed to load deliveries" },
      { status: 500 }
    );
  }
}
