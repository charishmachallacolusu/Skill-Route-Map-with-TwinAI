import React, { useState } from "react";
import { RoadmapTrack, RoadmapNode } from "../types";
import { Clock, BarChart3, HelpCircle, Trophy } from "lucide-react";

interface DurationPieChartProps {
  track: RoadmapTrack;
  completedNodes: string[];
  isDarkMode: boolean;
}

interface ChartSlice {
  id: string;
  label: string;
  category: string;
  originalTimeStr: string;
  value: number; // Duration converted to a numeric weight (weeks/days)
  percentage: number;
  color: string;
}

export default function DurationPieChart({ track, completedNodes, isDarkMode }: DurationPieChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Helper to parse estimatedTime string (e.g., "1 Week" -> 1, "2 Weeks" -> 2)
  const parseTimeToWeeks = (timeStr: string): number => {
    const num = parseInt(timeStr.replace(/[^0-9]/g, ""), 10);
    if (isNaN(num)) return 1;
    // If it contains "day" or "days" (case insensitive), convert to fraction of a week (1/7)
    if (timeStr.toLowerCase().includes("day")) {
      return num / 7;
    }
    return num;
  };

  // Modern soft bright colors for both themes
  const colors = [
    "#3b82f6", // Blue
    "#10b981", // Emerald
    "#f59e0b", // Amber
    "#8b5cf6", // Violet
    "#ec4899", // Pink
    "#06b6d4", // Cyan
    "#ef4444", // Red
    "#14b8a6", // Teal
  ];

  // Map nodes to chart slices
  const totalWeight = track.nodes.reduce((sum, node) => sum + parseTimeToWeeks(node.estimatedTime), 0);
  
  const slices: ChartSlice[] = track.nodes.map((node, index) => {
    const value = parseTimeToWeeks(node.estimatedTime);
    const percentage = totalWeight > 0 ? (value / totalWeight) * 100 : 0;
    return {
      id: node.id,
      label: node.label,
      category: node.category,
      originalTimeStr: node.estimatedTime,
      value,
      percentage,
      color: colors[index % colors.length],
    };
  });

  // SVG trigonometry definitions for donut chart arcs
  const size = 200;
  const radius = 85;
  const innerRadius = 55;
  const center = size / 2;

  let cumulativeAngle = -90; // Start at top (12 o'clock)

  const arcPaths = slices.map((slice, index) => {
    const sliceAngle = (slice.percentage / 100) * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + sliceAngle;
    cumulativeAngle = endAngle;

    // Convert angles to radians
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;

    // Outer circle coordinates
    const x1_out = center + radius * Math.cos(startAngleRad);
    const y1_out = center + radius * Math.sin(startAngleRad);
    const x2_out = center + radius * Math.cos(endAngleRad);
    const y2_out = center + radius * Math.sin(endAngleRad);

    // Inner circle coordinates (for donut hole)
    const x1_in = center + innerRadius * Math.cos(startAngleRad);
    const y1_in = center + innerRadius * Math.sin(startAngleRad);
    const x2_in = center + innerRadius * Math.cos(endAngleRad);
    const y2_in = center + innerRadius * Math.sin(endAngleRad);

    const largeArcFlag = sliceAngle > 180 ? 1 : 0;

    // Donut path calculation formula
    const pathData = `
      M ${x1_out} ${y1_out}
      A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2_out} ${y2_out}
      L ${x2_in} ${y2_in}
      A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x1_in} ${y1_in}
      Z
    `.trim();

    return {
      pathData,
      ...slice,
    };
  });

  // Total duration summary string
  const integerWeeks = Math.floor(totalWeight);
  const totalWeeksStr = integerWeeks === totalWeight 
    ? `${totalWeight} Weeks` 
    : `${totalWeight.toFixed(1)} Weeks`;

  return (
    <div 
      id="duration-chart-container"
      className={`rounded-3xl border p-6 transition-all duration-300 shadow-xl overflow-hidden relative ${
        isDarkMode 
          ? "border-neutral-800 bg-neutral-900/80 text-neutral-100 backdrop-blur" 
          : "border-slate-200 bg-white text-slate-800 shadow-slate-100"
      }`}
    >
      {/* Title */}
      <div className="flex items-center space-x-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-neutral-800/60">
        <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
          <Clock className="w-4.5 h-4.5" />
        </div>
        <div>
          <h3 className={`text-xs font-bold uppercase tracking-wider font-display ${
            isDarkMode ? "text-white" : "text-slate-900"
          }`}>
            Course Duration Breakdown
          </h3>
          <p className={`text-[10px] ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
            Visual percentage weights of curriculum steps
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left Side: SVG Donut Pie Chart */}
        <div className="md:col-span-5 flex flex-col items-center justify-center relative">
          <div className="relative w-[200px] h-[200px]">
            <svg 
              width={size} 
              height={size} 
              viewBox={`0 0 ${size} ${size}`} 
              className="transform hover:rotate-1 transition-transform duration-500"
            >
              <g>
                {arcPaths.map((slice, index) => {
                  const isHovered = hoveredIndex === index;
                  const isCompleted = completedNodes.includes(slice.id);
                  return (
                    <path
                      key={slice.id}
                      d={slice.pathData}
                      fill={slice.color}
                      opacity={hoveredIndex === null ? 1 : isHovered ? 1 : 0.4}
                      className="transition-all duration-300 cursor-pointer stroke-white dark:stroke-neutral-900"
                      strokeWidth={isHovered ? 2 : 1}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      style={{
                        transform: isHovered ? "scale(1.03)" : "scale(1)",
                        transformOrigin: `${center}px ${center}px`,
                      }}
                    />
                  );
                })}
              </g>
            </svg>

            {/* Inner Center Label for Donut Chart */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className={`text-[10px] uppercase font-bold tracking-widest ${
                isDarkMode ? "text-neutral-400" : "text-slate-500"
              }`}>
                TOTAL TIME
              </span>
              <span className={`text-lg font-black font-display tracking-tight ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}>
                {totalWeeksStr}
              </span>
              <span className="text-[9px] text-blue-500 font-bold flex items-center space-x-0.5">
                <span>{track.nodes.length} Steps</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Legend / List with Values */}
        <div className="md:col-span-7 space-y-2">
          {/* Dynamic Tooltip Header for currently hovered item */}
          {hoveredIndex !== null ? (
            <div className={`p-3 rounded-xl border mb-3 transition-all animate-fadeIn ${
              isDarkMode ? "bg-neutral-950/60 border-blue-500/30" : "bg-blue-50/50 border-blue-100"
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-blue-500">
                  {slices[hoveredIndex].category}
                </span>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  isDarkMode ? "bg-neutral-800 text-neutral-300" : "bg-white text-slate-700 shadow-sm"
                }`}>
                  {slices[hoveredIndex].percentage.toFixed(1)}% of course
                </span>
              </div>
              <h4 className={`text-xs font-bold leading-tight mt-1 truncate ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}>
                {slices[hoveredIndex].label}
              </h4>
              <p className="text-[10px] text-emerald-500 font-bold mt-0.5 flex items-center space-x-1">
                <span>Estimated duration: {slices[hoveredIndex].originalTimeStr}</span>
              </p>
            </div>
          ) : (
            <div className={`p-3 rounded-xl border border-dashed mb-3 text-center transition-all ${
              isDarkMode ? "border-neutral-800 bg-neutral-950/20 text-neutral-500" : "border-slate-200 bg-slate-50/50 text-slate-500"
            }`}>
              <p className="text-[10.5px] italic font-medium flex items-center justify-center space-x-1">
                <BarChart3 className="w-3.5 h-3.5 text-blue-500" />
                <span>Hover over any pie slice to inspect detail weights</span>
              </p>
            </div>
          )}

          {/* Slices Legend Grid */}
          <div className="max-h-[145px] overflow-y-auto pr-1 space-y-1.5 custom-scrollbar">
            {slices.map((slice, idx) => {
              const isHovered = hoveredIndex === idx;
              const isCompleted = completedNodes.includes(slice.id);

              return (
                <div
                  key={slice.id}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`p-2 rounded-lg border text-left flex items-center justify-between text-xs transition-all cursor-pointer ${
                    isHovered
                      ? isDarkMode
                        ? "bg-neutral-800/80 border-neutral-700"
                        : "bg-slate-100 border-slate-300"
                      : isDarkMode
                        ? "bg-neutral-950/40 border-neutral-850/60 hover:border-neutral-800"
                        : "bg-slate-50/40 border-slate-100/80 hover:border-slate-200"
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    {/* Circle Color Indicator */}
                    <span 
                      className="w-3 h-3 rounded-full shrink-0 border border-white dark:border-neutral-900 shadow-sm"
                      style={{ backgroundColor: slice.color }}
                    />
                    <div className="truncate">
                      <span className={`block font-bold truncate ${
                        isDarkMode ? "text-neutral-200" : "text-slate-800"
                      }`}>
                        {slice.label}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0 pl-2">
                    {isCompleted && (
                      <span className="text-[8px] bg-emerald-500/10 text-emerald-500 px-1 py-0.5 rounded font-black uppercase">
                        Done
                      </span>
                    )}
                    <span className={`font-mono text-[10px] font-bold ${
                      isDarkMode ? "text-neutral-400" : "text-slate-600"
                    }`}>
                      {slice.originalTimeStr}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
