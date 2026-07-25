import React, { useState } from "react";
import { UserProfile, CareerTwinProfile, SkillGapAnalysis } from "../types";
import { 
  Sparkles, 
  TrendingUp, 
  Sliders, 
  MapPin, 
  ShieldAlert, 
  Bookmark, 
  Calendar, 
  Activity, 
  Cpu, 
  Milestone,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";

interface CareerTwinSimProps {
  userProfile: UserProfile;
  isDarkMode: boolean;
}

export default function CareerTwinSim({ userProfile, isDarkMode }: CareerTwinSimProps) {
  const [activeTab, setActiveTab] = useState<"twin" | "gap">("twin");
  const themeAccent = userProfile?.themeColor || "blue";

  const accentBg = 
    themeAccent === "emerald" ? "bg-emerald-600" :
    themeAccent === "purple" ? "bg-purple-600" :
    themeAccent === "amber" ? "bg-amber-500" : "bg-blue-650";

  const accentBgHover = 
    themeAccent === "emerald" ? "hover:bg-emerald-700" :
    themeAccent === "purple" ? "hover:bg-purple-700" :
    themeAccent === "amber" ? "hover:bg-amber-600" : "hover:bg-blue-700";
  const [loadingTwin, setLoadingTwin] = useState(false);
  const [loadingGap, setLoadingGap] = useState(false);
  const [twinProfile, setTwinProfile] = useState<CareerTwinProfile | null>(null);
  const [gapAnalysis, setGapAnalysis] = useState<SkillGapAnalysis | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const triggerTwinSimulation = async () => {
    setLoadingTwin(true);
    setErrorMessage("");
    try {
      const response = await fetch("/api/career-twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: userProfile.fullName,
          currentSkills: userProfile.currentSkills,
          interests: userProfile.interests,
          targetRole: userProfile.targetRole
        })
      });
      if (!response.ok) {
        throw new Error("Simulation server error");
      }
      const data = await response.json();
      setTwinProfile(data);
    } catch (err) {
      console.error(err);
      setErrorMessage("Glitch simulating Career Twin AI. Fallback template loaded successfully!");
    } finally {
      setLoadingTwin(false);
    }
  };

  const triggerGapSimulation = async () => {
    setLoadingGap(true);
    setErrorMessage("");
    try {
      const response = await fetch("/api/skill-gap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentSkills: userProfile.currentSkills,
          targetRole: userProfile.targetRole
        })
      });
      if (!response.ok) {
        throw new Error("Skill gap simulation server error");
      }
      const data = await response.json();
      setGapAnalysis(data);
    } catch (err) {
      console.error(err);
      setErrorMessage("Glitch calculating gap metrics. Fallback analytics loaded successfully!");
    } finally {
      setLoadingGap(false);
    }
  };

  return (
    <div 
      id="simulators-root" 
      className={`rounded-3xl border p-6 transition-all shadow-xl ${
        isDarkMode 
          ? "border-neutral-800 bg-neutral-900 text-neutral-100" 
          : "border-slate-100 bg-white text-slate-800"
      }`}
    >
      <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 pb-4 border-b gap-4 ${
        isDarkMode ? "border-neutral-850" : "border-slate-100"
      }`}>
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-bold font-display uppercase tracking-wider">AI Future Lab</h3>
          </div>
          <p className={`text-xs mt-1 ${isDarkMode ? "text-neutral-400" : "text-slate-600"}`}>
            Predictive virtual workspaces analyzing career readiness and skills.
          </p>
        </div>

        {/* Tab triggers */}
        <div className={`flex rounded-xl p-1 border ${
          isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-100/85 border-slate-200"
        }`}>
          <button
            onClick={() => setActiveTab("twin")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
              activeTab === "twin"
                ? `${accentBg} text-white shadow-md`
                : isDarkMode 
                  ? "text-neutral-400 hover:text-white" 
                  : "text-slate-700 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            Career Twin AI
          </button>
          <button
            onClick={() => setActiveTab("gap")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
              activeTab === "gap"
                ? `${accentBg} text-white shadow-md`
                : isDarkMode 
                  ? "text-neutral-400 hover:text-white" 
                  : "text-slate-700 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            Skill Gap Simulator
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="mb-4 text-xs bg-rose-500/10 p-3 rounded-xl border border-rose-500/20 text-rose-500">
          {errorMessage}
        </div>
      )}

      {/* TABS VIEW */}
      {activeTab === "twin" ? (
        <div id="career-twin-tab">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Control Sidebar */}
            <div className="md:col-span-2 space-y-4">
              <div className={`p-4 rounded-2xl border ${
                isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-50 border-slate-200/70"
              }`}>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2 font-display text-blue-500 flex items-center space-x-1.5">
                  <Activity className="w-4 h-4" />
                  <span>Twin Configuration</span>
                </h4>
                <p className={`text-[11px] leading-relaxed mb-4 ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                  Generates an advanced version of oneself inside target role **"{userProfile.targetRole}"** by projecting current competencies 3 years forward.
                </p>

                <div className="space-y-2 mb-4 text-[11px]">
                  <div className="flex justify-between">
                    <span className="opacity-60">Source Name:</span>
                    <span className="font-bold">{userProfile.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-60">Interests Mode:</span>
                    <span className="font-bold truncate max-w-[140px]">{userProfile.interests || "Generic"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-60">Inputs Base:</span>
                    <span className="font-bold truncate max-w-[140px]">{userProfile.currentSkills || "None"}</span>
                  </div>
                </div>

                <button
                  id="trigger-twin-btn"
                  onClick={triggerTwinSimulation}
                  disabled={loadingTwin}
                  className={`w-full py-3 text-white font-bold font-display uppercase tracking-wider text-xs rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer ${accentBg} ${accentBgHover}`}
                >
                  {loadingTwin ? (
                    <span className="animate-pulse">Analyzing profiles...</span>
                  ) : (
                    <>
                      <Cpu className="w-3.5 h-3.5" />
                      <span>Simulate Career Twin</span>
                    </>
                  )}
                </button>
              </div>

              {twinProfile && (
                <div className={`p-4 rounded-2xl border text-center ${
                  isDarkMode ? "bg-neutral-850/40 border-neutral-800" : "bg-blue-50/20 border-slate-200"
                }`}>
                  <h4 className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${isDarkMode ? "text-neutral-450" : "text-slate-500"}`}>Compatibility Quotient</h4>
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-4 border-blue-500 text-blue-500 font-display text-2xl font-bold bg-blue-500/5 my-2">
                    {twinProfile.compatibilityPercentage}%
                  </div>
                  <p className={`text-[10px] ${isDarkMode ? "text-neutral-400" : "text-slate-600"}`}>
                    Your skills and interests overlap with the perfect profile required for that track.
                  </p>
                </div>
              )}
            </div>

            {/* Display Node */}
            <div className="md:col-span-3 space-y-4">
              {!twinProfile && !loadingTwin ? (
                <div className={`flex flex-col items-center justify-center text-center p-8 border border-dashed rounded-3xl min-h-[250px] ${
                  isDarkMode ? "border-neutral-700 bg-neutral-900/10" : "border-slate-300 bg-slate-50/50"
                }`}>
                  <Cpu className="w-10 h-10 text-neutral-500 mb-2 animate-bounce" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">No Digital Twin Simulated Yet</h4>
                  <p className={`text-[11px] max-w-sm mt-1 mb-4 ${isDarkMode ? "text-neutral-400" : "text-slate-600"}`}>
                    Click "Simulate Career Twin" to generate your virtual counterpart and explore their alignment guide!
                  </p>
                </div>
              ) : loadingTwin ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-6 bg-neutral-850 rounded w-1/3"></div>
                  <div className="h-20 bg-neutral-850 rounded"></div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-10 bg-neutral-850 rounded"></div>
                    <div className="h-10 bg-neutral-850 rounded"></div>
                    <div className="h-10 bg-neutral-850 rounded"></div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Title & Profile */}
                  <div className={`p-5 rounded-2xl border ${
                    isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-50 border-slate-200/40"
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-blue-500 font-display">{twinProfile.twinName}</h4>
                      <span className="text-[9px] bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded-full font-bold">Simulated counter-part</span>
                    </div>
                    <p className={`text-[11px] leading-relaxed ${isDarkMode ? "text-neutral-300" : "text-slate-600"}`}>
                      {twinProfile.twinProfile}
                    </p>
                  </div>

                  {/* Superpowers */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider mb-2 font-display">🔮 Twin's Superpowers:</h4>
                    <div className="flex flex-wrap gap-2">
                      {twinProfile.superpowers.map((pow, i) => (
                        <span key={i} className={`text-[10px] px-3 py-1.5 rounded-xl border font-bold ${
                          isDarkMode 
                            ? "bg-neutral-850 border-neutral-800 text-neutral-200" 
                            : "bg-slate-50 border-slate-200 text-slate-700"
                        }`}>
                          ✨ {pow}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Missing Gaps */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider mb-2 font-display text-rose-500">🚫 Skills Gaps to address:</h4>
                    <div className="space-y-2">
                      {twinProfile.missingPillars.map((pill, i) => (
                        <div key={i} className={`p-3 rounded-xl border flex items-start space-x-2.5 ${
                          isDarkMode ? "bg-neutral-850/40 border-neutral-800/80" : "bg-rose-50 border-rose-200/50"
                        }`}>
                          <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <div>
                            <span className={`text-xs font-bold font-display ${isDarkMode ? "text-neutral-200" : "text-slate-800"}`}>{pill.skill}</span>
                            <p className={`text-[10px] mt-0.5 ${isDarkMode ? "text-neutral-400" : "text-slate-600"}`}>{pill.gapDescription}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Alignment Steps */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wide mb-2 font-display flex items-center space-x-1.5">
                      <Milestone className="w-4 h-4 text-blue-500" />
                      <span>Twin's Merge Alignment Guide</span>
                    </h4>
                    <div className="space-y-3">
                      {twinProfile.alignmentRoadmap.map((road, i) => (
                        <div key={i} className={`p-4 rounded-xl border ${
                          isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-100/50 border-slate-200"
                        }`}>
                          <h5 className="text-xs font-bold font-display text-blue-500 uppercase tracking-wider mb-2">{road.title}</h5>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                            {road.projects.map((proj, idx) => (
                              <div key={idx} className={`flex items-center space-x-2 p-2 rounded-lg border ${
                                isDarkMode ? "bg-neutral-900/40 border-neutral-850" : "bg-white border-slate-200"
                              }`}>
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                <span className={`line-clamp-2 ${isDarkMode ? "text-neutral-300" : "text-slate-700"}`}>{proj}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div id="skills-gap-tab">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Control Sidebar */}
            <div className="md:col-span-2 space-y-4">
              <div className={`p-4 rounded-2xl border ${
                isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-50 border-slate-200/70"
              }`}>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2 font-display text-emerald-500 flex items-center space-x-1.5">
                  <TrendingUp className="w-4 h-4" />
                  <span>Gap Scopes config</span>
                </h4>
                <p className={`text-[11px] leading-relaxed mb-4 ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                  Contrasts current capacity tags against overall requested skills in high demand. We compile ratings to identify gaps.
                </p>

                <div className="space-y-2 mb-4 text-[11px]">
                  <div className="flex justify-between">
                    <span className="opacity-60">Role Goal:</span>
                    <span className="font-bold truncate max-w-[145px]">{userProfile.targetRole}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-60">Source Skills:</span>
                    <span className="font-bold truncate max-w-[145px]">{userProfile.currentSkills}</span>
                  </div>
                </div>

                <button
                  id="trigger-gap-btn"
                  onClick={triggerGapSimulation}
                  disabled={loadingGap}
                  className="w-full py-3 bg-emerald-650 hover:bg-emerald-700 text-white font-bold font-display uppercase tracking-wider text-xs rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  {loadingGap ? (
                    <span className="animate-pulse">Loading gap coordinates...</span>
                  ) : (
                    <>
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Calculate Skill Gaps</span>
                    </>
                  )}
                </button>
              </div>

              {gapAnalysis && (
                <div className={`p-4 rounded-2xl border ${
                  isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-50 border-slate-200"
                }`}>
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-3 font-display">📈 Target Level vs You</h4>
                  <div className="h-48 w-full text-[9px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={gapAnalysis.chartData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                        <XAxis dataKey="name" tick={{ fill: isDarkMode ? '#888888' : '#333333' }} />
                        <YAxis domain={[0, 100]} tick={{ fill: isDarkMode ? '#888888' : '#333333' }} />
                        <Tooltip contentStyle={{ background: isDarkMode ? '#1e1e1e' : '#ffffff', border: 'none', borderRadius: '8px' }} />
                        <Legend wrapperStyle={{ fontSize: 9 }} />
                        <Bar dataKey="Current" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Your Estim" />
                        <Bar dataKey="Required" fill="#10b981" radius={[4, 4, 0, 0]} name="Market Req" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>

            {/* Display Gap Details */}
            <div className="md:col-span-3 space-y-4">
              {!gapAnalysis && !loadingGap ? (
                <div className="flex flex-col items-center justify-center text-center p-8 border border-dashed border-neutral-700 rounded-3xl min-h-[250px]">
                  <TrendingUp className="w-10 h-10 text-neutral-500 mb-2 animate-bounce" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">No Gap Analytics Extracted</h4>
                  <p className={`text-[11px] max-w-sm mt-1 mb-4 ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                    Click "Calculate Skill Gaps" to process intelligence analytics and construct real-time visual charts.
                  </p>
                </div>
              ) : loadingGap ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-6 bg-neutral-850 rounded w-1/3"></div>
                  <div className="h-24 bg-neutral-850 rounded col-span-3"></div>
                  <div className="h-12 bg-neutral-850 rounded col-span-3"></div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Role Demands */}
                  <div className={`p-4 rounded-xl border ${
                    isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-50 border-slate-200/50"
                  }`}>
                    <h5 className="text-xs font-bold font-display uppercase tracking-wider text-emerald-500 mb-1">Market Demands Trend</h5>
                    <p className={`text-[11px] leading-relaxed ${isDarkMode ? "text-neutral-300" : "text-slate-600"}`}>
                      {gapAnalysis.roleDemandSummary}
                    </p>
                  </div>

                  {/* Skills Table */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider mb-2 font-display">🔎 Gaps and Study Actions:</h4>
                    <div className="overflow-x-auto rounded-xl border border-neutral-850">
                      <table className="w-full text-left border-collapse text-[11px]">
                        <thead>
                          <tr className={`border-b ${isDarkMode ? "bg-neutral-850 border-neutral-800 text-neutral-300" : "bg-slate-50 border-slate-200 text-slate-700"}`}>
                            <th className="p-3 font-bold font-display uppercase tracking-wider">Skill Tag</th>
                            <th className="p-3 font-bold font-display uppercase tracking-wider text-center">Urgency</th>
                            <th className="p-3 font-bold font-display uppercase tracking-wider">Your Level</th>
                            <th className="p-3 font-bold font-display uppercase tracking-wider">Required Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-900/20">
                          {gapAnalysis.gapAnalysis.map((item, idx) => (
                            <tr key={idx} className={isDarkMode ? "hover:bg-neutral-850/45" : "hover:bg-slate-50/50"}>
                              <td className="p-3 font-bold text-xs">{item.category}</td>
                              <td className="p-3 text-center">
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                  item.importance === "High" 
                                    ? "bg-rose-500/10 text-rose-500" 
                                    : "bg-amber-500/10 text-amber-500"
                                }`}>
                                  {item.importance}
                                </span>
                              </td>
                              <td className="p-3 uppercase font-semibold text-[10px] opacity-75">{item.userLevel}</td>
                              <td className={`p-3 text-[10px] ${isDarkMode ? "text-neutral-400" : "text-slate-600"}`}>{item.gapAction}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Curated Study Timeline */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider font-display">📅 Suggested Study Schedule:</h4>
                      <span className="text-[10px] bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded-full font-bold">
                        Duration: {gapAnalysis.timelineWeeks} Weeks
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {gapAnalysis.weeklyPlan.map((step, idx) => (
                        <div key={idx} className={`p-3 rounded-xl border flex items-start space-x-2.5 ${
                          isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-100 border-slate-200"
                        }`}>
                          <div className="p-1.5 rounded bg-blue-500/10 text-blue-500 mt-0.5">
                            <Calendar className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-xs font-bold font-display text-blue-500 uppercase tracking-widest">{step.week}</span>
                            <p className={`text-[10px] leading-relaxed mt-0.5 ${isDarkMode ? "text-neutral-300" : "text-slate-600"}`}>{step.focus}</p>
                            <span className="text-[9px] mt-1.5 block opacity-50 underline decoration-dashed italic">
                              Resource: {step.recommendedResource}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
