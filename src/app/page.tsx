import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="text-xl font-bold text-gray-900">Code Review AI</div>
          <div className="flex items-center gap-4">
            <SignedIn>
              <Link
                href="/review"
                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
              >
                Go to App
              </Link>
              <UserButton />
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-4 py-20">
        <div className="text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900 md:text-6xl">
            AI-Powered Code Review
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              In Seconds
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-gray-600">
            Get instant feedback on security vulnerabilities, performance issues, and best
            practices. Built for developers who ship fast.
          </p>

          <div className="flex justify-center gap-4">
            <SignedIn>
              <Link
                href="/review"
                className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white hover:bg-blue-700"
              >
                Start Reviewing
              </Link>
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <button className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white hover:bg-blue-700">
                  Get Started Free
                </button>
              </SignInButton>
            </SignedOut>
            <a
              href="#features"
              className="rounded-lg border-2 border-gray-300 px-8 py-3 text-lg font-semibold text-gray-700 hover:bg-gray-50"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="mt-32 grid gap-8 md:grid-cols-3">
          <div className="rounded-xl bg-white p-8 shadow-lg">
            <div className="mb-4 inline-block rounded-lg bg-red-100 p-3 text-red-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-900">Security Analysis</h3>
            <p className="text-gray-600">
              Detect SQL injection, XSS, authentication issues, and other vulnerabilities
              before they reach production.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-lg">
            <div className="mb-4 inline-block rounded-lg bg-purple-100 p-3 text-purple-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-900">Performance Optimization</h3>
            <p className="text-gray-600">
              Identify inefficient algorithms, memory leaks, and bottlenecks that slow down
              your application.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-lg">
            <div className="mb-4 inline-block rounded-lg bg-green-100 p-3 text-green-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-900">Best Practices</h3>
            <p className="text-gray-600">
              Get suggestions on code style, maintainability, and industry-standard patterns
              for cleaner code.
            </p>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="mt-32">
          <h2 className="mb-12 text-center text-4xl font-bold text-gray-900">
            Simple, Transparent Pricing
          </h2>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div className="rounded-xl border-2 border-gray-200 bg-white p-8">
              <h3 className="mb-2 text-2xl font-bold text-gray-900">Free</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="mb-6 space-y-3">
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  5 reviews per day
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  All languages supported
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Review history
                </li>
              </ul>
              <SignInButton mode="modal">
                <button className="w-full rounded-lg border-2 border-blue-600 px-6 py-3 font-semibold text-blue-600 hover:bg-blue-50">
                  Get Started
                </button>
              </SignInButton>
            </div>

            <div className="rounded-xl border-2 border-blue-600 bg-white p-8 shadow-xl">
              <div className="mb-2 inline-block rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-600">
                COMING SOON
              </div>
              <h3 className="mb-2 text-2xl font-bold text-gray-900">Pro</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">$19</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="mb-6 space-y-3">
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Unlimited reviews
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Priority support
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Advanced analytics
                </li>
              </ul>
              <button
                disabled
                className="w-full rounded-lg bg-gray-300 px-6 py-3 font-semibold text-gray-500 cursor-not-allowed"
              >
                Coming Soon
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-32 border-t bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-gray-600">
          <p>&copy; 2026 Code Review AI. Built with Next.js and Google Gemini AI.</p>
        </div>
      </footer>
    </div>
  );
}
