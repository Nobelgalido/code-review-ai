export type Language =
  | "javascript"
  | "typescript"
  | "python"
  | "java"
  | "go"
  | "rust"
  | "cpp"
  | "csharp"
  | "php"
  | "ruby";

export type IssueType = "security" | "performance" | "style" | "bug" | "best-practice";

export type Severity = "critical" | "high" | "medium" | "low" | "info";

export interface CodeIssue {
  id: string;
  type: IssueType;
  severity: Severity;
  title: string;
  description: string;
  line?: number;
  column?: number;
  suggestion: string;
  codeExample?: {
    before: string;
    after: string;
  };
}

export interface CodeReview {
  id: string;
  userId?: string;
  code: string;
  language: Language;
  issues: CodeIssue[];
  summary: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  tier: "free" | "pro";
  reviewsToday: number;
  totalReviews: number;
  createdAt: Date;
}

export interface RateLimitInfo {
  allowed: boolean;
  remaining: number;
  limit: number;
  resetAt: Date;
}
