import { CodeIssue } from "@/types";

interface IssueCardProps {
  issue: CodeIssue;
}

const severityColors = {
  critical: "bg-red-100 text-red-800 border-red-300",
  high: "bg-orange-100 text-orange-800 border-orange-300",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-300",
  low: "bg-blue-100 text-blue-800 border-blue-300",
  info: "bg-gray-100 text-gray-800 border-gray-300",
};

const typeLabels = {
  security: "Security",
  performance: "Performance",
  style: "Style",
  bug: "Bug",
  "best-practice": "Best Practice",
};

const typeColors = {
  security: "bg-red-500",
  performance: "bg-purple-500",
  style: "bg-blue-500",
  bug: "bg-orange-500",
  "best-practice": "bg-green-500",
};

export function IssueCard({ issue }: IssueCardProps) {
  return (
    <div className={`rounded-lg border-2 p-4 ${severityColors[issue.severity]}`}>
      <div className="mb-2 flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className={`rounded px-2 py-1 text-xs font-semibold text-white ${typeColors[issue.type]}`}>
            {typeLabels[issue.type]}
          </span>
          <span className="text-xs font-medium uppercase">{issue.severity}</span>
        </div>
        {issue.line && (
          <span className="text-xs font-mono">Line {issue.line}</span>
        )}
      </div>

      <h3 className="mb-2 font-semibold">{issue.title}</h3>
      <p className="mb-3 text-sm">{issue.description}</p>

      <div className="mb-3 rounded bg-white/50 p-3">
        <h4 className="mb-1 text-xs font-semibold uppercase">Suggestion:</h4>
        <p className="text-sm">{issue.suggestion}</p>
      </div>

      {issue.codeExample && (
        <div className="space-y-2">
          <div className="rounded bg-white/50 p-3">
            <h4 className="mb-1 text-xs font-semibold uppercase text-red-700">Before:</h4>
            <pre className="overflow-x-auto text-xs">
              <code>{issue.codeExample.before}</code>
            </pre>
          </div>
          <div className="rounded bg-white/50 p-3">
            <h4 className="mb-1 text-xs font-semibold uppercase text-green-700">After:</h4>
            <pre className="overflow-x-auto text-xs">
              <code>{issue.codeExample.after}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
