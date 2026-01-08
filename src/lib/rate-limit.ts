import { getServiceSupabase } from "./supabase";
import { RateLimitInfo } from "@/types";

const FREE_TIER_LIMIT = parseInt(process.env.FREE_TIER_DAILY_LIMIT || "5", 10);
const PRO_TIER_LIMIT = parseInt(process.env.PRO_TIER_DAILY_LIMIT || "100", 10);

export async function checkRateLimit(
  clerkUserId: string
): Promise<RateLimitInfo> {
  const supabase = getServiceSupabase();

  // Get or create user
  const { data: user, error: userError } = await supabase
    .from("users")
    .select("*")
    .eq("clerk_id", clerkUserId)
    .single();

  if (userError && userError.code !== "PGRST116") {
    // PGRST116 is "not found"
    throw new Error("Failed to fetch user data");
  }

  // Create user if doesn't exist
  if (!user) {
    const { data: newUser, error: createError } = await supabase
      .from("users")
      .insert({
        clerk_id: clerkUserId,
        email: "",
        tier: "free",
        reviews_today: 0,
        total_reviews: 0,
        last_review_date: new Date().toISOString().split("T")[0],
      })
      .select()
      .single();

    if (createError) {
      throw new Error("Failed to create user");
    }

    return {
      allowed: true,
      remaining: FREE_TIER_LIMIT - 1,
      limit: FREE_TIER_LIMIT,
      resetAt: getTomorrowMidnight(),
    };
  }

  // Check if we need to reset daily count
  const today = new Date().toISOString().split("T")[0];
  const lastReviewDate = user.last_review_date;

  let reviewsToday = user.reviews_today;

  if (lastReviewDate !== today) {
    reviewsToday = 0;
  }

  const limit = user.tier === "pro" ? PRO_TIER_LIMIT : FREE_TIER_LIMIT;
  const allowed = reviewsToday < limit;

  return {
    allowed,
    remaining: Math.max(0, limit - reviewsToday),
    limit,
    resetAt: getTomorrowMidnight(),
  };
}

export async function incrementReviewCount(clerkUserId: string): Promise<void> {
  const supabase = getServiceSupabase();
  const today = new Date().toISOString().split("T")[0];

  // Get current user data
  const { data: user } = await supabase
    .from("users")
    .select("*")
    .eq("clerk_id", clerkUserId)
    .single();

  if (!user) {
    throw new Error("User not found");
  }

  const reviewsToday =
    user.last_review_date === today ? user.reviews_today + 1 : 1;

  // Update user
  const { error } = await supabase
    .from("users")
    .update({
      reviews_today: reviewsToday,
      total_reviews: user.total_reviews + 1,
      last_review_date: today,
    })
    .eq("clerk_id", clerkUserId);

  if (error) {
    throw new Error("Failed to update review count");
  }
}

function getTomorrowMidnight(): Date {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow;
}
