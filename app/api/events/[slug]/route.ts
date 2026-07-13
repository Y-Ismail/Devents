import connectDB from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import Event, { type IEvent } from "@/database/event.model";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type RouteContext = {
  params: Promise<{ slug?: string }>;
};

function isValidSlug(slug: string): boolean {
  const trimmedSlug = slug.trim();
  return trimmedSlug.length > 0 && SLUG_PATTERN.test(trimmedSlug);
}

export async function GET(
  _request: NextRequest,
  { params }: RouteContext
): Promise<NextResponse> {
  try {
    const { slug } = await params;
    const normalizedSlug = slug?.trim();

    // Validate the slug before querying the database.
    if (!normalizedSlug || !isValidSlug(normalizedSlug)) {
      return NextResponse.json(
        { success: false, message: "A valid event slug is required." },
        { status: 400 }
      );
    }

    await connectDB();

    // Fetch the matching event and return it as JSON.
    const event = await Event.findOne({ slug: normalizedSlug.toLowerCase() }).lean<IEvent | null>();

    if (!event) {
      return NextResponse.json(
        { success: false, message: `No event found for slug "${normalizedSlug}".` },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Event fetched successfully.", event },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to fetch event:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch event details at this time.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
