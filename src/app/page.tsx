"use client";

import { useState } from "react";
import CodeEditor from "../components/CodeEditor";
import FileTree, { FileNode } from "../components/FileTree";
import { invoke } from "@tauri-apps/api/core";
import { open } from "@tauri-apps/plugin-dialog";
import { readTextFile } from "@tauri-apps/plugin-fs";

export default function AppHome() {
  const [activeTab, setActiveTab] = useState("explorer");
  const [projectOpen, setProjectOpen] = useState(false);
  const [fileTree, setFileTree] = useState<FileNode[]>([]);
  const [activeFile, setActiveFile] = useState<string | null>(null);
  const [fileContent, setFileContent] = useState<string>("// Welcome to CodeBlox.\n// Please open a project or select a file to begin.");

  const handleOpenProject = async () => {
    try {
      const selectedPath = await open({
        directory: true,
        multiple: false,
      });
      if (selectedPath) {
        const treeData = await invoke<FileNode>("read_directory", { path: selectedPath });
        // Set the root node as an array so it spreads correctly
        setFileTree([treeData]);
        setProjectOpen(true);
      }
    } catch (err) {
      console.error("Failed to open project", err);
    }
  };

  const handleFileSelect = async (path: string) => {
    setActiveFile(path);
    try {
      const content = await readTextFile(path);
      setFileContent(content);
    } catch (err) {
      console.error("Failed to read file", err);
      setFileContent(`// Error reading file:\n// ${err}`);
    }
  };

  return (
    <div className="flex h-full w-full flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--brand-color)] selection:text-white">
      {/* Main IDE area spanning the remaining vertical space */}
      <div className="relative flex flex-1 overflow-hidden">

        {projectOpen && (
          <>
            {/* Activity Bar (far left nav) */}
            <nav className="flex w-14 flex-col items-center border-r border-[var(--border-subtle)] bg-[var(--bg-tertiary)] py-4 gap-6 z-10">
              <button
                onClick={() => setActiveTab("explorer")}
                className={`p-2 rounded-xl transition-all duration-200 ${activeTab === 'explorer' ? 'bg-[var(--brand-color)]/20 text-[var(--brand-color)] shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5'}`}
                title="Explorer"
              >
                {/* Folder icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" /></svg>
              </button>

              <button
                onClick={() => setActiveTab("search")}
                className={`p-2 rounded-xl transition-all duration-200 ${activeTab === 'search' ? 'bg-[var(--brand-color)]/20 text-[var(--brand-color)] shadow-[0_0_15px_rgba(99,102,241,0.3)]' : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5'}`}
                title="Search"
              >
                {/* Search icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
              </button>

              <div className="flex-1"></div>

              <button
                className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-white hover:bg-white/5 transition-all duration-200"
                title="Settings"
              >
                {/* Settings icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
              </button>
            </nav>

            {/* Sidebar (Explorer / Search) */}
            <aside className="w-64 flex flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)] relative z-10 transition-all">
              <div className="flex h-12 items-center px-4 font-medium uppercase tracking-wider text-xs text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
                {activeTab === 'explorer' ? 'Explorer' : 'Search'}
              </div>
              <div className="flex-1 overflow-auto p-2">
                {activeTab === 'explorer' && (
                  <div className="flex flex-col gap-1 w-full relative">
                    <FileTree
                      data={fileTree}
                      onSelectFile={handleFileSelect}
                      padding={8}
                    />
                  </div>
                )}
              </div>
            </aside>
          </>
        )}

        {/* Editor Pane container */}
        <main className="flex-1 flex flex-col relative z-0 bg-[var(--background)]">
          {!projectOpen ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8">
              <div className="text-center mb-10">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--brand-color)] to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.4)] flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></svg>
                  </span>
                  <h1 className="text-4xl font-bold tracking-tight text-white">CodeBlox</h1>
                </div>
                <p className="text-[var(--text-secondary)] text-lg">What would you like to build today?</p>
              </div>

              <div className="flex flex-col gap-3 w-full max-w-md">
                <button
                  onClick={handleOpenProject}
                  className="flex items-center gap-4 bg-[var(--bg-tertiary)] hover:bg-[var(--border-subtle)] border border-[var(--border-subtle)] p-4 rounded-xl transition-all hover:scale-[1.02] text-left group"
                >
                  <span className="p-3 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" /></svg>
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">Open Project</h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-0.5">Open a local directory</p>
                  </div>
                </button>

                <button
                  className="flex items-center gap-4 bg-[var(--bg-tertiary)] hover:bg-[var(--border-subtle)] border border-[var(--border-subtle)] p-4 rounded-xl transition-all hover:scale-[1.02] text-left group"
                >
                  <span className="p-3 bg-orange-500/10 text-orange-400 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">Clone Git Repository</h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-0.5">Clone a project from GitHub</p>
                  </div>
                </button>
              </div>

              <div className="mt-12 text-center w-full max-w-sm flex flex-col items-center">
                <h4 className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4 border-b border-[var(--border-subtle)] pb-2 w-full">Recent Projects</h4>
                <div className="text-sm text-[var(--text-secondary)] opacity-50 italic">No recent projects found</div>
              </div>
            </div>
          ) : (
            <>
              {/* Editor Tabs */}
              <div className="flex h-12 w-full items-center bg-[var(--bg-tertiary)] border-b border-[var(--border-subtle)] overflow-x-auto custom-scrollbar">
                <div className="flex h-full items-center px-4 border-r border-[var(--border-subtle)] bg-[var(--background)] border-t-2 border-t-[var(--brand-color)] gap-3 cursor-pointer min-w-32 group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                  <span className="text-sm">{activeFile ? activeFile.split('\\').pop()?.split('/').pop() : "Welcome"}</span>
                  <button className="ml-auto opacity-0 group-hover:opacity-100 hover:bg-white/10 rounded p-0.5 text-[var(--text-secondary)] hover:text-white transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                  </button>
                </div>

                {/* Fake inactive tab */}
                <div className="flex h-full items-center px-4 border-r border-[var(--border-subtle)] hover:bg-[var(--bg-secondary)] gap-3 cursor-pointer transition-colors group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#38bdf8]"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                  <span className="text-[var(--text-secondary)] group-hover:text-white text-sm transition-colors">globals.css</span>
                </div>
              </div>

              {/* Editor Core */}
              <div className="flex-1 overflow-hidden relative">
                <CodeEditor
                  language="typescript" // This could be determined dynamically down the line via extension
                  value={fileContent}
                />
              </div>
            </>
          )}
        </main>

        {projectOpen && (
          <aside className="w-80 flex flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-secondary)] relative z-10">
            <div className="flex h-12 items-center justify-between px-4 border-b border-[var(--border-subtle)]">
              <span className="font-semibold text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--brand-color)] shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-pulse"></span>
                CodeBlox AI
              </span>
              <button className="text-[var(--text-secondary)] hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar flex flex-col gap-4">
              <div className="bg-[var(--bg-tertiary)] p-3 rounded-xl rounded-tl-none border border-[var(--border-subtle)] shadow-sm">
                <p className="text-sm text-[var(--foreground)]">Hello! I'm your CodeBlox Assistant. I have full context of your codebase.</p>
                <p className="text-sm text-[var(--text-secondary)] mt-2">What are we building today?</p>
              </div>

              <div className="bg-[var(--brand-color)]/10 p-3 rounded-xl rounded-tr-none border border-[var(--brand-color)]/30 self-end max-w-[85%]">
                <p className="text-sm text-white">We need to implement the terminal functionality using xterm.js but inside Tauri.</p>
              </div>
            </div>

            <div className="p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              <div className="relative">
                <textarea
                  className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-xl pr-10 pl-3 py-2.5 text-sm resize-none focus:outline-none focus:border-[var(--brand-color)] focus:ring-1 focus:ring-[var(--brand-color)] transition-all min-h-[44px] max-h-[120px]"
                  placeholder="Ask CodeBlox..."
                  rows={1}
                  defaultValue=""
                />
                <button className="absolute right-2 bottom-2.5 p-1 bg-[var(--brand-color)] text-white rounded-lg hover:bg-indigo-400 transition-colors shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                </button>
              </div>
              <div className="flex justify-between items-center mt-2 px-1">
                <span className="text-[10px] text-[var(--text-secondary)]">model: <span className="text-white">Opus</span></span>
                <span className="text-[10px] text-[var(--text-secondary)]">Press <span className="bg-white/10 px-1 rounded text-white font-mono">cmd</span> + <span className="bg-white/10 px-1 rounded text-white font-mono">enter</span></span>
              </div>
            </div>
          </aside>
        )}

      </div>

      {projectOpen && (
        <footer className="h-6 w-full flex items-center justify-between px-3 bg-[var(--brand-color)] text-white text-xs select-none">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 hover:bg-white/20 px-1.5 py-0.5 rounded cursor-pointer transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
              main*
            </span>
            <span className="flex items-center gap-1 hover:bg-white/20 px-1.5 py-0.5 rounded cursor-pointer transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
              0 Errors, 0 Warnings
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hover:bg-white/20 px-1.5 py-0.5 rounded cursor-pointer transition-colors">Ln 5, Col 12</span>
            <span className="hover:bg-white/20 px-1.5 py-0.5 rounded cursor-pointer transition-colors">UTF-8</span>
            <span className="hover:bg-white/20 px-1.5 py-0.5 rounded cursor-pointer transition-colors">TypeScript React</span>
            <span className="hover:bg-white/20 px-1.5 py-0.5 rounded cursor-pointer transition-colors">Prettier</span>
          </div>
        </footer>
      )}
    </div >
  );
}
