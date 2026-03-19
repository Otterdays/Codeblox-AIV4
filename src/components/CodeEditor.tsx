"use client";

import Editor, { useMonaco } from "@monaco-editor/react";
import { useEffect, useState } from "react";

interface CodeEditorProps {
    language?: string;
    defaultValue?: string;
    value?: string;
    onChange?: (value: string | undefined) => void;
}

export default function CodeEditor({
    language = "typescript",
    defaultValue = "// Welcome to CodeBlox-IDE\n// Start coding here...",
    value,
    onChange,
}: CodeEditorProps) {
    const monaco = useMonaco();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (monaco) {
            // Define a custom theme that matches our Tailwind variables
            monaco.editor.defineTheme("codeblox-dark", {
                base: "vs-dark",
                inherit: true,
                rules: [
                    { token: "", background: "0A0A0E" },
                    // Add custom syntax colors here if desired
                ],
                colors: {
                    "editor.background": "#0A0A0E",
                    "editor.foreground": "#EDEDF0",
                    "editorLineNumber.foreground": "#8B8D98",
                    "editor.lineHighlightBackground": "#1C1D26",
                    "editorCursor.foreground": "#6366f1",
                    "editorIndentGuide.background": "#2A2C38",
                    "editorIndentGuide.activeBackground": "#6366f1",
                },
            });
            monaco.editor.setTheme("codeblox-dark");
        }
    }, [monaco]);

    if (!mounted) {
        return <div className="flex-1 flex items-center justify-center text-[var(--text-secondary)]">Loading editor...</div>;
    }

    return (
        <div className="flex-1 h-full w-full relative">
            <Editor
                height="100%"
                width="100%"
                language={language}
                defaultValue={defaultValue}
                value={value}
                theme="codeblox-dark"
                onChange={onChange}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    fontFamily: 'var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                    wordWrap: "on",
                    padding: { top: 16, bottom: 16 },
                    scrollBeyondLastLine: false,
                    smoothScrolling: true,
                    cursorBlinking: "smooth",
                    cursorSmoothCaretAnimation: "on",
                    formatOnPaste: true,
                }}
                loading={
                    <div className="flex h-full items-center justify-center text-[var(--text-secondary)]">
                        Loading Monaco...
                    </div>
                }
            />
        </div>
    );
}
