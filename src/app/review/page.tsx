"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { CodeEditor } from "@/components/features/code-editor";
import { LanguageSelector } from "@/components/features/language-selector";
import { IssueCard } from "@/components/features/issue-card";
import { CodeIssue, Language, RateLimitInfo } from "@/types";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function ReviewPage() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState<Language>("javascript");
  const [loading, setLoading] = useState(false);
  const [issues, setIssues] = useState<CodeIssue[]>([]);
  const [summary, setSummary] = useState("");
  const [rateLimit, setRateLimit] = useState<RateLimitInfo | null>(null);

  const handleReview = async () => {
    if (!code.trim()) {
      toast.error("Please enter some code to review");
      return;
    }

    setLoading(true);
    setIssues([]);
    setSummary("");

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          toast.error(
            `Rate limit exceeded. ${data.rateLimit?.remaining || 0} reviews remaining today.`
          );
          setRateLimit(data.rateLimit);
        } else {
          toast.error(data.error || "Failed to analyze code");
        }
        return;
      }

      setIssues(data.issues);
      setSummary(data.summary);
      setRateLimit(data.rateLimit);

      if (data.issues.length === 0) {
        toast.success("Great! No issues found in your code.");
      } else {
        toast.success(`Found ${data.issues.length} issue(s) to review`);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const criticalCount = issues.filter((i) => i.severity === "critical").length;
  const highCount = issues.filter((i) => i.severity === "high").length;
  const mediumCount = issues.filter((i) => i.severity === "medium").length;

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
              <Link href="/review" className="font-medium text-blue-600">
                Review
              </Link>
              <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
                History
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {rateLimit && (
              <div className="text-sm text-gray-600">
                {rateLimit.remaining}/{rateLimit.limit} reviews left today
              </div>
            )}
            <UserButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">Code Review</h1>
          <p className="text-gray-600">
            Paste your code below to get instant AI-powered feedback
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: Code Input */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <LanguageSelector value={language} onChange={setLanguage} />
              <button
                onClick={handleReview}
                disabled={loading || !code.trim()}
                className="rounded-lg bg-blue-600 px-6 py-2 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Analyzing..." : "Review Code"}
              </button>
            </div>
            <CodeEditor value={code} onChange={setCode} language={language} />
          </div>

          {/* Right: Results */}
          <div className="space-y-4">
            <div className="rounded-lg bg-white p-6 shadow">
              <h2 className="mb-4 text-xl font-bold">Analysis Results</h2>

              {loading && (
                <div className="flex items-center justify-center py-12">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
                </div>
              )}

              {!loading && !summary && (
                <p className="py-12 text-center text-gray-500">
                  Enter code and click "Review Code" to see results
                </p>
              )}

              {!loading && summary && (
                <>
                  {/* Summary */}
                  <div className="mb-6 rounded-lg bg-blue-50 p-4">
                    <h3 className="mb-2 font-semibold text-blue-900">Summary</h3>
                    <p className="text-sm text-blue-800">{summary}</p>
                  </div>

                  {/* Stats */}
                  {issues.length > 0 && (
                    <div className="mb-6 grid grid-cols-3 gap-2">
                      <div className="rounded bg-red-100 p-3 text-center">
                        <div className="text-2xl font-bold text-red-800">{criticalCount}</div>
                        <div className="text-xs text-red-600">Critical</div>
                      </div>
                      <div className="rounded bg-orange-100 p-3 text-center">
                        <div className="text-2xl font-bold text-orange-800">{highCount}</div>
                        <div className="text-xs text-orange-600">High</div>
                      </div>
                      <div className="rounded bg-yellow-100 p-3 text-center">
                        <div className="text-2xl font-bold text-yellow-800">{mediumCount}</div>
                        <div className="text-xs text-yellow-600">Medium</div>
                      </div>
                    </div>
                  )}

                  {/* Issues */}
                  <div className="space-y-4">
                    {issues.map((issue) => (
                      <IssueCard key={issue.id} issue={issue} />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
