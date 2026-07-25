import React from "react";
import { RoadmapTrack, RoadmapNode } from "../types";
import { Check, Play, Layers, Compass, ArrowDown, HelpCircle, Sparkles, BookOpen } from "lucide-react";

interface InteractiveFlowchartProps {
  track: RoadmapTrack;
  completedNodes: string[];
  inProgressNodes: string[];
  selectedNodeId: string;
  onSelectNode: (node: RoadmapNode) => void;
  onToggleStatus: (nodeId: string, status: "todo" | "doing" | "done") => void;
  isDarkMode: boolean;
}

export default function InteractiveFlowchart({
  track,
  completedNodes,
  inProgressNodes,
  selectedNodeId,
  isDarkMode,
  onSelectNode,
  onToggleStatus,
}: InteractiveFlowchartProps) {
  // Calculate completion percentage for this track
  const doneCount = track.nodes.filter((n) => completedNodes.includes(n.id)).length;
  const progressPercent = Math.round((doneCount / (track.nodes.length || 1)) * 100);

  return (
    <div 
      id="flowchart-container"
      className={`rounded-3xl border transition-all duration-300 shadow-xl overflow-hidden relative ${
        isDarkMode 
          ? "border-neutral-800 bg-neutral-900/80 text-neutral-100 backdrop-blur" 
          : "border-slate-200 bg-white text-slate-800 shadow-slate-100"
      }`}
    >
      {/* Interactive header & progression */}
      <div className={`p-6 border-b transition-colors duration-300 ${
        isDarkMode ? "border-neutral-800/60 bg-neutral-900" : "border-slate-100 bg-slate-50/50"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500 inline-flex items-center space-x-1">
              <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "25s" }} />
              <span>Interactive Learning Path</span>
            </span>
            <h3 className={`text-base font-bold font-display uppercase tracking-wider mt-2 ${
              isDarkMode ? "text-white" : "text-slate-900"
            }`}>
              {track.name}
            </h3>
            <p className={`text-[11px] mt-1 ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
              {track.description}
            </p>
          </div>

          <div className="flex flex-col items-end shrink-0">
            <span className={`text-[11px] font-semibold ${isDarkMode ? "text-neutral-400" : "text-slate-600"}`}>
              Track Completion
            </span>
            <span className="text-xl font-black font-display text-blue-500">
              {progressPercent}%
            </span>
            <div className="w-24 h-1.5 rounded-full bg-slate-200 dark:bg-neutral-800 mt-1 overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Connected Flow Map */}
      <div className="p-6 relative bg-grid-pattern">
        {/* Continuous timeline vertical line background overlay */}
        <div className="absolute left-[34px] sm:left-1/2 top-8 bottom-8 w-1 bg-slate-200 dark:bg-neutral-800 -translate-x-1/2 pointer-events-none z-0 hidden sm:block" />

        <div className="space-y-8 relative z-10">
          {track.nodes.map((node, index) => {
            const isSelected = selectedNodeId === node.id;
            const isDone = completedNodes.includes(node.id);
            const isDoing = inProgressNodes.includes(node.id);

            // Left status bar border styling
            let accentBorderColor = "border-l-4 border-slate-300 dark:border-neutral-700";
            let statusBadgeBg = "bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-neutral-400";
            let timelineBulletBg = "bg-slate-200 text-slate-400 dark:bg-neutral-800 dark:text-neutral-500 ring-slate-100 dark:ring-neutral-900";
            
            if (isDone) {
              accentBorderColor = "border-l-4 border-emerald-500";
              statusBadgeBg = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
              timelineBulletBg = "bg-emerald-500 text-white ring-emerald-100 dark:ring-emerald-950";
            } else if (isDoing) {
              accentBorderColor = "border-l-4 border-blue-500";
              statusBadgeBg = "bg-blue-500/10 text-blue-600 dark:text-blue-400";
              timelineBulletBg = "bg-blue-500 text-white ring-blue-100 dark:ring-blue-950 ring-4 animate-pulse";
            }

            return (
              <div key={node.id} className="relative">
                {/* Visual Connector Line for narrow layouts */}
                <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-slate-200 dark:bg-neutral-800 sm:hidden -translate-x-1/2 -z-10" />

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  
                  {/* Stepper Timeline Badge bullet (Aesthetic alignment indicator) */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 ring-4 font-bold font-display text-sm ${timelineBulletBg} hidden sm:flex`}>
                    {isDone ? (
                      <Check className="w-5 h-5" />
                    ) : isDoing ? (
                      <Play className="w-4 h-4" />
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>

                  {/* Node Card Core Container */}
                  <div 
                    id={`node-${node.id}`}
                    onClick={() => onSelectNode(node)}
                    className={`flex-1 w-full rounded-2xl border p-5 transition-all duration-300 cursor-pointer relative group flex flex-col md:flex-row md:items-center justify-between gap-4 ${accentBorderColor} ${
                      isSelected 
                        ? "ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-neutral-950 scale-[1.02] bg-blue-50/25 dark:bg-blue-950/10 border-blue-400 dark:border-blue-800/80 shadow-lg shadow-blue-500/5" 
                        : isDarkMode
                          ? "border-neutral-800 bg-neutral-950/80 hover:bg-neutral-900 text-neutral-100 hover:border-neutral-700"
                          : "border-slate-200 bg-white hover:bg-slate-50/50 text-slate-800 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    {/* Visual Category Badge tag */}
                    <div className="absolute -top-3 left-4 px-2.5 py-0.5 text-[8.5px] uppercase tracking-wider font-extrabold rounded-lg bg-neutral-900 text-neutral-100 dark:bg-neutral-100 dark:text-neutral-900 border border-neutral-800 dark:border-neutral-200 shadow">
                      {node.category}
                    </div>

                    {/* Left Info Body */}
                    <div className="space-y-1.5 flex-1 pr-2">
                      <div className="flex items-center space-x-2">
                        {/* Bullet count for mobile layout */}
                        <span className="text-xs font-black font-mono text-slate-400 dark:text-neutral-500 sm:hidden">
                          {index + 1}.
                        </span>
                        <h4 className={`text-sm font-bold uppercase tracking-wide font-display transition-colors ${
                          isSelected 
                            ? "text-blue-600 dark:text-blue-400" 
                            : isDarkMode 
                              ? "text-neutral-100 group-hover:text-blue-400" 
                              : "text-slate-900 group-hover:text-blue-600"
                        }`}>
                          {node.label}
                        </h4>
                      </div>

                      <p className={`text-[11px] leading-relaxed font-medium ${
                        isDarkMode ? "text-neutral-400" : "text-slate-600"
                      }`}>
                        {node.description}
                      </p>

                      <div className="flex items-center space-x-2 pt-1">
                        <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                          isDarkMode ? "bg-neutral-900 text-neutral-400" : "bg-slate-100 text-slate-500"
                        }`}>
                          ⏳ Duration: {node.estimatedTime}
                        </span>
                      </div>
                    </div>

                    {/* Right Hand Controllers */}
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-neutral-850">
                      {/* State badge indicator */}
                      <div>
                        {isDone ? (
                          <span className={`text-[9.5px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${statusBadgeBg} flex items-center space-x-1`}>
                            <Check className="w-3 h-3" />
                            <span>Done</span>
                          </span>
                        ) : isDoing ? (
                          <span className={`text-[9.5px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${statusBadgeBg} flex items-center space-x-1`}>
                            <Play className="w-2.5 h-2.5 animate-pulse" />
                            <span>Doing</span>
                          </span>
                        ) : (
                          <span className="text-[9.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 dark:bg-neutral-900 dark:text-neutral-500">
                            Todo
                          </span>
                        )}
                      </div>

                      {/* Operation controllers click-gated */}
                      <div className="flex items-center space-x-1" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onToggleStatus(node.id, "todo")}
                          title="Set state as Todo"
                          className={`p-1.5 rounded-lg border transition-all text-[10px] ${
                            !isDone && !isDoing
                              ? "bg-slate-900 text-white border-slate-900 dark:bg-neutral-100 dark:text-neutral-950"
                              : isDarkMode
                                ? "bg-neutral-900 text-neutral-400 border-neutral-800 hover:bg-neutral-850"
                                : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                          }`}
                        >
                          <Layers className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onToggleStatus(node.id, "doing")}
                          title="Set state as In Progress"
                          className={`p-1.5 rounded-lg border transition-all text-[10px] ${
                            isDoing
                              ? "bg-blue-600 text-white border-blue-600 shadow-md"
                              : isDarkMode
                                ? "bg-neutral-900 text-blue-400 border-neutral-800 hover:bg-blue-950/30"
                                : "bg-slate-100 text-blue-600 border-slate-200 hover:bg-blue-50"
                          }`}
                        >
                          <Play className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onToggleStatus(node.id, "done")}
                          title="Mark Node Completed"
                          className={`p-1.5 rounded-lg border transition-all text-[10px] ${
                            isDone
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                              : isDarkMode
                                ? "bg-neutral-900 text-emerald-400 border-neutral-800 hover:bg-emerald-950/30"
                                : "bg-slate-100 text-emerald-600 border-slate-200 hover:bg-emerald-50"
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
