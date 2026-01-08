import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = getServiceSupabase();

    // Get user's database ID
    const { data: userData } = await supabase
      .from("users")
      .select("id")
      .eq("clerk_id", userId)
      .single();

    if (!userData) {
      return NextResponse.json({ reviews: [] });
    }

    // Get reviews
    const { data: reviews, error } = await supabase
      .from("code_reviews")
      .select("*")
      .eq("user_id", userData.id)
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      throw error;
    }

    // Parse issues from JSON
    const parsedReviews = reviews?.map((review) => ({
      ...review,
      issues: typeof review.issues === "string" ? JSON.parse(review.issues) : review.issues,
    }));

    return NextResponse.json({ reviews: parsedReviews || [] });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json(
      { error: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}
