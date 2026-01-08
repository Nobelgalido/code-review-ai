"use client";

import { useEffect, useState } from "react";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { CodeReview } from "@/types";
import { format } from "date-fns";

export default function DashboardPage() {
  const [reviews, setReviews] = useState<CodeReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch("/api/reviews");
      const data = await response.json();
      setReviews(data.reviews);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Code Review AI
            </Link>
            <nav className="flex gap-4">
              <Link href="/review" className="text-gray-600 hover:text-gray-900">
                Review
              </Link>
              <Link href="/dashboard" className="font-medium text-blue-600">
                History
              </Link>
            </nav>
          </div>
          <UserButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">Review History</h1>
          <p className="text-gray-600">View your past code reviews</p>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          </div>
        )}

        {!loading && reviews.length === 0 && (
          <div className="rounded-lg bg-white p-12 text-center shadow">
            <p className="mb-4 text-gray-600">No reviews yet</p>
            <Link
              href="/review"
              className="inline-block rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700"
            >
              Start Your First Review
            </Link>
          </div>
        )}

        {!loading && reviews.length > 0 && (
          <div className="space-y-4">
            {reviews.map((review) => {
              const issueCount = Array.isArray(review.issues) ? review.issues.length : 0;
              const criticalCount = Array.isArray(review.issues)
                ? review.issues.filter((i: any) => i.severity === "critical").length
                : 0;

              return (
                <div
                  key={review.id}
                  className="rounded-lg border bg-white p-6 shadow transition hover:shadow-md"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
                          {review.language}
                        </span>
                        <span className="text-sm text-gray-500">
                          {format(new Date(review.createdAt), "MMM d, yyyy 'at' h:mm a")}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{review.summary}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">{issueCount}</div>
                      <div className="text-xs text-gray-500">Issues Found</div>
                      {criticalCount > 0 && (
                        <div className="mt-1 text-xs font-semibold text-red-600">
                          {criticalCount} Critical
                        </div>
                      )}
                    </div>
                  </div>

                  <details className="cursor-pointer">
                    <summary className="text-sm font-medium text-blue-600 hover:text-blue-700">
                      View Code
                    </summary>
                    <pre className="mt-2 overflow-x-auto rounded bg-gray-50 p-4 text-xs">
                      <code>{review.code}</code>
                    </pre>
                  </details>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
