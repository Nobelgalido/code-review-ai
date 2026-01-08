import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { analyzeCode } from "@/lib/ai-service";
import { checkRateLimit, incrementReviewCount } from "@/lib/rate-limit";
import { getServiceSupabase } from "@/lib/supabase";

const RequestSchema = z.object({
  code: z.string().min(1, "Code cannot be empty").max(10000, "Code is too long"),
  language: z.enum([
    "javascript",
    "typescript",
    "python",
    "java",
    "go",
    "rust",
    "cpp",
    "csharp",
    "php",
    "ruby",
  ]),
});

export async function POST(request: NextRequest) {
  try {
    // Get authenticated user
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Parse and validate request body
    const body = await request.json();
    const validation = RequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      );
    }

    const { code, language } = validation.data;

    // Check rate limit
    const rateLimit = await checkRateLimit(userId);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: "Rate limit exceeded",
          rateLimit: {
            limit: rateLimit.limit,
            remaining: rateLimit.remaining,
            resetAt: rateLimit.resetAt.toISOString(),
          },
        },
        { status: 429 }
      );
    }

    // Analyze code with AI
    const { issues, summary } = await analyzeCode(code, language);

    // Increment review count
    await incrementReviewCount(userId);

    // Save review to database
    const supabase = getServiceSupabase();

    // Get user's database ID
    const { data: userData } = await supabase
      .from("users")
      .select("id")
      .eq("clerk_id", userId)
      .single();

    if (userData) {
      await supabase.from("code_reviews").insert({
        user_id: userData.id,
        code,
        language,
        issues: JSON.stringify(issues),
        summary,
      });
    }

    // Return updated rate limit info
    const updatedRateLimit = await checkRateLimit(userId);

    return NextResponse.json({
      issues,
      summary,
      rateLimit: {
        limit: updatedRateLimit.limit,
        remaining: updatedRateLimit.remaining,
        resetAt: updatedRateLimit.resetAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("Error in review API:", error);

    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
