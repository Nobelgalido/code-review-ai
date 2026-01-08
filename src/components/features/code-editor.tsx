"use client";

import { Editor } from "@monaco-editor/react";
import { Language } from "@/types";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: Language;
  height?: string;
  readOnly?: boolean;
}

export function CodeEditor({
  value,
  onChange,
  language,
  height = "500px",
  readOnly = false,
}: CodeEditorProps) {
  const handleEditorChange = (value: string | undefined) => {
    onChange(value || "");
  };

  return (
    <div className="overflow-hidden rounded-lg border border-gray-700 bg-[#1e1e1e]">
      <Editor
        height={height}
        language={language}
        value={value}
        onChange={handleEditorChange}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: "on",
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: "on",
          readOnly,
          padding: { top: 16, bottom: 16 },
          fontFamily: "var(--font-geist-mono), monospace",
          renderLineHighlight: "all",
          cursorBlinking: "smooth",
          smoothScrolling: true,
        }}
        loading={
          <div className="flex h-full items-center justify-center">
            <div className="text-gray-400">Loading editor...</div>
          </div>
        }
      />
    </div>
  );
}
