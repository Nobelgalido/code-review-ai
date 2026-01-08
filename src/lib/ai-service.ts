import { GoogleGenerativeAI } from "@google/generative-ai";
import { CodeIssue, Language } from "@/types";
import { z } from "zod";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const IssueSchema = z.object({
  type: z.enum(["security", "performance", "style", "bug", "best-practice"]),
  severity: z.enum(["critical", "high", "medium", "low", "info"]),
  title: z.string(),
  description: z.string(),
  line: z.number().optional(),
  suggestion: z.string(),
  codeExample: z
    .object({
      before: z.string(),
      after: z.string(),
    })
    .optional(),
});

const ReviewResponseSchema = z.object({
  issues: z.array(IssueSchema),
  summary: z.string(),
});

export async function analyzeCode(
  code: string,
  language: Language
): Promise<{ issues: CodeIssue[]; summary: string }> {
  const prompt = `You are an expert code reviewer. Analyze the following ${language} code and provide a detailed review.

Focus on:
1. Security vulnerabilities (SQL injection, XSS, authentication issues, etc.)
2. Performance problems (inefficient algorithms, memory leaks, etc.)
3. Code style and best practices
4. Potential bugs and edge cases
5. Maintainability issues

Code to review:
\`\`\`${language}
${code}
\`\`\`

Respond with a JSON object containing:
- "issues": An array of issue objects, each with:
  - "type": One of "security", "performance", "style", "bug", or "best-practice"
  - "severity": One of "critical", "high", "medium", "low", or "info"
  - "title": A brief title for the issue
  - "description": A detailed description of the issue
  - "line": The line number where the issue occurs (optional)
  - "suggestion": How to fix the issue
  - "codeExample": An optional object with "before" and "after" code snippets
- "summary": A brief overall summary of the code quality (2-3 sentences)

If the code is excellent with no issues, return an empty issues array and a positive summary.`;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // Extract JSON from the response (handle markdown code blocks)
    let jsonText = text.trim();
    const jsonMatch = jsonText.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      jsonText = jsonMatch[1];
    } else if (jsonText.startsWith("```") && jsonText.endsWith("```")) {
      jsonText = jsonText.slice(3, -3).trim();
      if (jsonText.startsWith("json")) {
        jsonText = jsonText.slice(4).trim();
      }
    }

    const parsed = JSON.parse(jsonText);
    const validated = ReviewResponseSchema.parse(parsed);

    // Add unique IDs to issues
    const issuesWithIds: CodeIssue[] = validated.issues.map((issue, index) => ({
      id: `issue-${Date.now()}-${index}`,
      ...issue,
    }));

    return {
      issues: issuesWithIds,
      summary: validated.summary,
    };
  } catch (error) {
    console.error("Error analyzing code:", error);
    if (error instanceof Error) {
      throw new Error(`AI Error: ${error.message}`);
    }
    throw new Error("Failed to analyze code. Please try again.");
  }
}

export function estimateTokens(code: string): number {
  // Rough estimation: 1 token ≈ 4 characters
  return Math.ceil(code.length / 4);
}
