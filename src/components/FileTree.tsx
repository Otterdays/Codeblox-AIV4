"use client";

import { useState } from "react";

export interface FileNode {
    name: string;
    path: string;
    is_dir: boolean;
    children?: FileNode[];
}

interface FileTreeProps {
    data: FileNode[];
    onSelectFile: (path: string) => void;
    padding?: number;
}

export default function FileTree({ data, onSelectFile, padding = 12 }: FileTreeProps) {
    const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({});

    const toggleFolder = (path: string) => {
        setExpandedFolders(prev => ({
            ...prev,
            [path]: !prev[path]
        }));
    };

    return (
        <div className="flex flex-col w-full text-sm font-sans select-none overflow-x-hidden">
            {data.map((node) => {
                const isExpanded = expandedFolders[node.path];

                return (
                    <div key={node.path} className="flex flex-col whitespace-nowrap">
                        <div
                            className="flex items-center gap-1.5 py-[5px] pr-2 hover:bg-white/5 cursor-pointer text-[var(--text-secondary)] hover:text-white transition-colors"
                            style={{ paddingLeft: `${padding}px` }}
                            onClick={() => {
                                if (node.is_dir) {
                                    toggleFolder(node.path);
                                } else {
                                    onSelectFile(node.path);
                                }
                            }}
                        >
                            {node.is_dir ? (
                                <>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="12" height="12"
                                        viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        className={`transition-transform duration-200 ${isExpanded ? 'rotate-90 text-[var(--foreground)]' : ''}`}
                                    >
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-blue-400 opacity-80" stroke="none">
                                        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
                                    </svg>
                                </>
                            ) : (
                                <>
                                    <span className="w-3"></span>{/* alignment spacer for files */}
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-secondary)]">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
                                    </svg>
                                </>
                            )}
                            <span className={`truncate ${!node.is_dir && 'text-[var(--foreground)]'}`}>{node.name}</span>
                        </div>

                        {node.is_dir && isExpanded && node.children && (
                            <FileTree
                                data={node.children}
                                onSelectFile={onSelectFile}
                                padding={padding + 12}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
