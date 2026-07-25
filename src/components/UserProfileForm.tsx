import React, { useState } from "react";
import { UserProfile, SkillLevel } from "../types";
import { ROADMAP_TRACKS } from "../roadmapData";
import { 
  User, 
  Mail, 
  Briefcase, 
  Code, 
  Compass, 
  Sparkles, 
  BookOpen, 
  Lock, 
  Key, 
  ArrowRight,
  UserPlus,
  LogIn
} from "lucide-react";

interface UserProfileFormProps {
  onProfileComplete: (profile: UserProfile) => void;
  isDarkMode: boolean;
  initialProfile?: UserProfile | null;
  onCancel?: () => void;
}

export default function UserProfileForm({ onProfileComplete, isDarkMode, initialProfile, onCancel }: UserProfileFormProps) {
  const [isLoginMode, setIsLoginMode] = useState(!initialProfile);
  
  // Login State
  const [loginEmail, setLoginEmail] = useState("student@skillroutemap.com");
  const [loginPassword, setLoginPassword] = useState("••••••••");
  
  // Registration State
  const [fullName, setFullName] = useState(initialProfile?.fullName || "");
  const [email, setEmail] = useState(initialProfile?.email || "");
  const [targetRole, setTargetRole] = useState(initialProfile?.targetRole || "Frontend Web Developer");
  const [currentSkills, setCurrentSkills] = useState(initialProfile?.currentSkills || "");
  const [interests, setInterests] = useState(initialProfile?.interests || "");
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(initialProfile?.skillLevel || SkillLevel.BEGINNER);
  const [selectedTrackId, setSelectedTrackId] = useState(initialProfile?.currentTrackId || "frontend");
  
  // Customization States
  const [avatarUrl, setAvatarUrl] = useState(initialProfile?.avatarUrl || "🎓");
  const [studyGoalHours, setStudyGoalHours] = useState<number>(initialProfile?.studyGoalHours || 10);
  const [themeColor, setThemeColor] = useState<"blue" | "emerald" | "purple" | "amber">(initialProfile?.themeColor || "blue");
  
  const [error, setError] = useState("");

  const handleQuickLogin = (roleType: "frontend" | "backend" | "datascience") => {
    let profile: UserProfile;

    if (roleType === "frontend") {
      profile = {
        fullName: "Charishma (Demo FE)",
        email: "charishma.fe@skillroutemap.com",
        targetRole: "Senior Frontend Architect",
        currentSkills: "React 18, Tailwind CSS, Javascript ES6, Basic HTML",
        interests: "Responsive UI/UX, Component Library Design, Visualizing Graphs",
        skillLevel: SkillLevel.ADVANCED,
        currentTrackId: "frontend",
        completedNodes: ["fe-basics", "fe-css-frameworks"],
        inProgressNodes: ["fe-react"],
        streakCount: 5,
        xpPoints: 850,
        lastPracticeDate: new Date().toDateString(),
        avatarUrl: "💻",
        studyGoalHours: 15,
        themeColor: "blue",
        badges: [
          { id: "pioneer", title: "Pioneer Hero", description: "Set up your initial career path & target role", icon: "Compass", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Complete profile setup" },
          { id: "active-scholar", title: "Active Scholar", description: "Successfully queried the dynamic AI Tutor", icon: "Bot", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Submit a question to the AI Tutor" },
          { id: "streak-warrior", title: "Streak Warrior", description: "Maintain a study streak of 2 days or more", icon: "Flame", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "2-Day active study streak" },
          { id: "milestone-master", title: "Milestone Master", description: "Complete at least one curriculum node", icon: "Trophy", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Mark a node as Done" }
        ],
        notifications: [
          { id: "welcome-notif", title: "Welcome back, Charishma! 🎉", message: "Restored your Senior Frontend Architect study milestones.", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isRead: false, type: "success" },
          { id: "streak-warrior-notif", title: "Study Streak Active! 🔥", message: "You have completed lessons for 5 consecutive days! +150 XP rewarded.", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isRead: false, type: "reward" }
        ]
      };
    } else if (roleType === "backend") {
      profile = {
        fullName: "Alex Backend Guest",
        email: "alex.be@skillroutemap.com",
        targetRole: "Cloud Systems Architect",
        currentSkills: "NodeJS, Postgres, REST APIs, JSON APIs",
        interests: "Distributed Microservices, Database Performance Tuning, API security",
        skillLevel: SkillLevel.INTERMEDIATE,
        currentTrackId: "backend",
        completedNodes: ["be-fundamentals"],
        inProgressNodes: ["be-databases"],
        streakCount: 3,
        xpPoints: 620,
        lastPracticeDate: new Date().toDateString(),
        avatarUrl: "🚀",
        studyGoalHours: 10,
        themeColor: "emerald",
        badges: [
          { id: "pioneer", title: "Pioneer Hero", description: "Set up your initial career path & target role", icon: "Compass", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Complete profile setup" },
          { id: "active-scholar", title: "Active Scholar", description: "Successfully queried the dynamic AI Tutor", icon: "Bot", isUnlocked: false, requirement: "Submit a question to the AI Tutor" },
          { id: "streak-warrior", title: "Streak Warrior", description: "Maintain a study streak of 2 days or more", icon: "Flame", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "2-Day active study streak" },
          { id: "milestone-master", title: "Milestone Master", description: "Complete at least one curriculum node", icon: "Trophy", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Mark a node as Done" }
        ],
        notifications: [
          { id: "welcome-notif", title: "Welcome back, Alex! 🎉", message: "Ready to optimize database querying streams?", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isRead: false, type: "success" }
        ]
      };
    } else {
      profile = {
        fullName: "Morgan Data Guest",
        email: "morgan.ds@skillroutemap.com",
        targetRole: "Machine Learning Researcher",
        currentSkills: "Python 3.10, basic statistics, NumPy arrays",
        interests: "Neural Networks, Predictive charts, Interactive analytics engines",
        skillLevel: SkillLevel.BEGINNER,
        currentTrackId: "datascience",
        completedNodes: ["ds-python"],
        inProgressNodes: ["ds-maths"],
        streakCount: 4,
        xpPoints: 740,
        lastPracticeDate: new Date().toDateString(),
        avatarUrl: "🧬",
        studyGoalHours: 20,
        themeColor: "purple",
        badges: [
          { id: "pioneer", title: "Pioneer Hero", description: "Set up your initial career path & target role", icon: "Compass", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Complete profile setup" },
          { id: "active-scholar", title: "Active Scholar", description: "Successfully queried the dynamic AI Tutor", icon: "Bot", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Submit a question to the AI Tutor" },
          { id: "streak-warrior", title: "Streak Warrior", description: "Maintain a study streak of 2 days or more", icon: "Flame", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "2-Day active study streak" },
          { id: "milestone-master", title: "Milestone Master", description: "Complete at least one curriculum node", icon: "Trophy", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Mark a node as Done" }
        ],
        notifications: [
          { id: "welcome-notif", title: "Welcome back, Morgan! 🎉", message: "Data science math frameworks are loaded for study.", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isRead: false, type: "success" }
        ]
      };
    }

    onProfileComplete(profile);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) {
      setError("Please specify a valid Email Address.");
      return;
    }
    setError("");

    // Create a robust default user profile for custom credentials login
    // If they type a custom email, we generate a nice matching name & custom frontend path
    const extractedName = loginEmail.split("@")[0];
    const capitalizedName = extractedName.charAt(0).toUpperCase() + extractedName.slice(1);
    
    const profile: UserProfile = {
      fullName: capitalizedName || "Skill Explorer",
      email: loginEmail,
      targetRole: "Frontend Web Developer",
      currentSkills: "HTML & basic coding concepts",
      interests: "Creative interactive roadmaps",
      skillLevel: SkillLevel.BEGINNER,
      currentTrackId: "frontend",
      completedNodes: [],
      inProgressNodes: [],
      streakCount: 1,
      xpPoints: 100,
      lastPracticeDate: new Date().toDateString(),
      avatarUrl: "🎓",
      studyGoalHours: 10,
      themeColor: "blue",
      badges: [
        { id: "pioneer", title: "Pioneer Hero", description: "Set up your initial career path & target role", icon: "Compass", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Complete profile setup" },
        { id: "active-scholar", title: "Active Scholar", description: "Successfully queried the dynamic AI Tutor", icon: "Bot", isUnlocked: false, requirement: "Submit a question to the AI Tutor" },
        { id: "streak-warrior", title: "Streak Warrior", description: "Maintain a study streak of 2 days or more", icon: "Flame", isUnlocked: false, requirement: "2-Day active study streak" },
        { id: "milestone-master", title: "Milestone Master", description: "Complete at least one curriculum node", icon: "Trophy", isUnlocked: false, requirement: "Mark a node as Done" }
      ],
      notifications: [
        { id: "welcome-notif", title: "Welcome to Skill Route Map! 🎉", message: `Glad to have you with us, ${capitalizedName}! Your roadmap is constructed. Pick any node from the flowchart to begin studying.`, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isRead: false, type: "success" },
        { id: "first-badge-notif", title: "Pioneer Badge Earned! 🏆", message: "You have been awarded 100 XP & the Pioneer badge for launching your personal profile.", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isRead: false, type: "reward" }
      ]
    };

    onProfileComplete(profile);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setError("Please fill in your Name and Email to start your learning journey.");
      return;
    }
    setError("");

    const profile: UserProfile = {
      fullName,
      email,
      targetRole: targetRole || "Software Developer",
      currentSkills: currentSkills || "Curious beginner",
      interests: interests || "Technology",
      skillLevel,
      currentTrackId: selectedTrackId,
      completedNodes: [],
      inProgressNodes: [],
      streakCount: 1,
      xpPoints: 100,
      lastPracticeDate: new Date().toDateString(),
      avatarUrl,
      studyGoalHours,
      themeColor,
      badges: [
        { id: "pioneer", title: "Pioneer Hero", description: "Set up your initial career path & target role", icon: "Compass", isUnlocked: true, unlockedAt: new Date().toLocaleDateString(), requirement: "Complete profile setup" },
        { id: "active-scholar", title: "Active Scholar", description: "Successfully queried the dynamic AI Tutor", icon: "Bot", isUnlocked: false, requirement: "Submit a question to the AI Tutor" },
        { id: "streak-warrior", title: "Streak Warrior", description: "Maintain a study streak of 2 days or more", icon: "Flame", isUnlocked: false, requirement: "2-Day active study streak" },
        { id: "milestone-master", title: "Milestone Master", description: "Complete at least one curriculum node", icon: "Trophy", isUnlocked: false, requirement: "Mark a node as Done" }
      ],
      notifications: [
        { id: "welcome-notif", title: "Welcome to Skill Route Map! 🎉", message: `Glad to have you with us, ${fullName}! Your roadmap is constructed. Pick any node from the flowchart to begin studying.`, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isRead: false, type: "success" },
        { id: "first-badge-notif", title: "Pioneer Badge Earned! 🏆", message: "You have been awarded 100 XP & the Pioneer badge for launching your personal profile.", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isRead: false, type: "reward" }
      ]
    };

    onProfileComplete(profile);
  };

  return (
    <div className="w-full flex items-center justify-center py-2">
      <div 
        id="login-card"
        className={`w-full max-w-2xl rounded-3xl border p-8 shadow-2xl transition-all duration-300 relative overflow-hidden ${
          isDarkMode 
            ? "border-neutral-800 bg-neutral-900/95 text-neutral-100 shadow-neutral-950/80" 
            : "border-slate-200 bg-white/95 text-slate-800 shadow-slate-200/80"
        }`}
      >
        {/* Glow accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500" />

        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-2xl bg-blue-500/10 mb-3 text-blue-500">
            <Sparkles className="w-8 h-8 animate-pulse" />
          </div>
          <h2 className={`text-3xl font-black tracking-tight uppercase font-display ${
            isDarkMode ? "text-white" : "text-slate-900"
          }`}>
            Skill Route Map
          </h2>
          <p className={`mt-2 text-xs font-medium max-w-md mx-auto leading-relaxed ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
            Explore personalized learning paths, interactive curriculum flowcharts, gamified reward credentials, and unified AI tutoring.
          </p>
        </div>

        {/* Tab Selection: Login vs Register */}
        <div className={`flex rounded-xl p-1 border mb-6 ${
          isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-100 border-slate-200"
        }`}>
          <button
            id="tab-login-toggle"
            type="button"
            onClick={() => { setIsLoginMode(true); setError(""); }}
            className={`flex-1 py-3 text-xs font-bold uppercase rounded-lg text-center transition-all flex items-center justify-center space-x-1.5 ${
              isLoginMode
                ? "bg-blue-650 text-white shadow-md"
                : isDarkMode 
                  ? "text-neutral-400 hover:text-white" 
                  : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In</span>
          </button>
          
          <button
            id="tab-register-toggle"
            type="button"
            onClick={() => { setIsLoginMode(false); setError(""); }}
            className={`flex-1 py-3 text-xs font-bold uppercase rounded-lg text-center transition-all flex items-center justify-center space-x-1.5 ${
              !isLoginMode
                ? "bg-blue-650 text-white shadow-md"
                : isDarkMode 
                  ? "text-neutral-400 hover:text-white" 
                  : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Customize Route Map</span>
          </button>
        </div>

        {/* LOGIN FORM VIEW */}
        {isLoginMode ? (
          <div className="space-y-6">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                  isDarkMode ? "text-neutral-300" : "text-slate-700"
                }`}>
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="e.g. charishma@gmail.com"
                    className={`w-full rounded-xl py-3 pl-10 pr-4 text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      isDarkMode 
                        ? "bg-neutral-850 border-neutral-800 text-white placeholder-neutral-500" 
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                  isDarkMode ? "text-neutral-300" : "text-slate-700"
                }`}>
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    id="login-password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className={`w-full rounded-xl py-3 pl-10 pr-4 text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      isDarkMode 
                        ? "bg-neutral-850 border-neutral-800 text-white placeholder-neutral-500" 
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-semibold text-rose-500 text-center">{error}</p>
              )}

              <button
                id="signin-submit-btn"
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-blue-650 hover:bg-blue-700 font-bold font-display uppercase tracking-wider text-xs text-white shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Enter Learning Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Bypass */}
            <div className={`pt-5 border-t ${isDarkMode ? "border-neutral-800/60" : "border-slate-100"}`}>
              <span className={`block text-[10px] font-bold uppercase tracking-widest text-center mb-4 ${
                isDarkMode ? "text-neutral-400" : "text-slate-500"
              }`}>
                ⚡ Single-Click Demo Portals (Recommended)
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => handleQuickLogin("frontend")}
                  className={`p-3.5 rounded-xl border text-left transition-all hover:scale-[1.02] cursor-pointer ${
                    isDarkMode 
                      ? "bg-neutral-850 border-neutral-800 hover:border-blue-500/50 hover:bg-neutral-800" 
                      : "bg-blue-50/40 border-blue-100 hover:border-blue-400 hover:bg-blue-50/80"
                  }`}
                >
                  <span className="block text-[9px] font-black uppercase tracking-wider text-blue-500">Frontend Track</span>
                  <span className={`block text-xs font-bold font-display mt-1 ${isDarkMode ? "text-white" : "text-slate-800"}`}>Charishma</span>
                  <span className="block text-[10px] text-slate-400 dark:text-neutral-400 mt-0.5 font-mono">850 XP • 5d Streak</span>
                </button>

                <button
                  onClick={() => handleQuickLogin("backend")}
                  className={`p-3.5 rounded-xl border text-left transition-all hover:scale-[1.02] cursor-pointer ${
                    isDarkMode 
                      ? "bg-neutral-850 border-neutral-800 hover:border-emerald-500/50 hover:bg-neutral-800" 
                      : "bg-emerald-50/40 border-emerald-100 hover:border-emerald-400 hover:bg-emerald-50/80"
                  }`}
                >
                  <span className="block text-[9px] font-black uppercase tracking-wider text-emerald-500">Backend Track</span>
                  <span className={`block text-xs font-bold font-display mt-1 ${isDarkMode ? "text-white" : "text-slate-800"}`}>Alex Backend</span>
                  <span className="block text-[10px] text-slate-400 dark:text-neutral-400 mt-0.5 font-mono">620 XP • 3d Streak</span>
                </button>

                <button
                  onClick={() => handleQuickLogin("datascience")}
                  className={`p-3.5 rounded-xl border text-left transition-all hover:scale-[1.02] cursor-pointer ${
                    isDarkMode 
                      ? "bg-neutral-850 border-neutral-800 hover:border-purple-500/50 hover:bg-neutral-800" 
                      : "bg-purple-50/40 border-purple-100 hover:border-purple-400 hover:bg-purple-50/80"
                  }`}
                >
                  <span className="block text-[9px] font-black uppercase tracking-wider text-purple-500">Data Science</span>
                  <span className={`block text-xs font-bold font-display mt-1 ${isDarkMode ? "text-white" : "text-slate-800"}`}>Morgan Data</span>
                  <span className="block text-[10px] text-slate-400 dark:text-neutral-400 mt-0.5 font-mono">740 XP • 4d Streak</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* DETAILED REGISTRATION PATH CUSTOMIZER */
          <form onSubmit={handleRegisterSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                  isDarkMode ? "text-neutral-300" : "text-slate-700"
                }`}>Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    id="login-name-input"
                    type="text"
                    placeholder="e.g. Charishma Challacolusu"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full rounded-xl py-3 pl-10 pr-4 text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      isDarkMode 
                        ? "bg-neutral-850 border-neutral-800 text-white placeholder-neutral-500" 
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                  isDarkMode ? "text-neutral-300" : "text-slate-700"
                }`}>Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="login-email-input"
                    type="email"
                    placeholder="e.g. user@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full rounded-xl py-3 pl-10 pr-4 text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      isDarkMode 
                        ? "bg-neutral-850 border-neutral-800 text-white placeholder-neutral-500" 
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                    required
                  />
                </div>
              </div>

              {/* Target Role */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                  isDarkMode ? "text-neutral-300" : "text-slate-700"
                }`}>Target Career Role</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <input
                    id="login-role-input"
                    type="text"
                    placeholder="e.g. Senior Frontend Web Developer"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className={`w-full rounded-xl py-3 pl-10 pr-4 text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      isDarkMode 
                        ? "bg-neutral-850 border-neutral-800 text-white placeholder-neutral-500" 
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                    required
                  />
                </div>
              </div>

              {/* Skill Level Selection */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                  isDarkMode ? "text-neutral-300" : "text-slate-700"
                }`}>Your Current Skill level</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.values(SkillLevel).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSkillLevel(level)}
                      className={`py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        skillLevel === level
                          ? "bg-blue-650 text-white border-blue-500 shadow-md"
                          : isDarkMode
                            ? "bg-neutral-850 border-neutral-800 hover:bg-neutral-800 text-neutral-300"
                            : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Current Skills Text area */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                  isDarkMode ? "text-neutral-300" : "text-slate-700"
                }`}>Current Skills (Comma Separated)</label>
                <div className="relative">
                  <span className="absolute top-3 left-3 text-slate-400">
                    <Code className="w-4 h-4" />
                  </span>
                  <textarea
                    id="login-skills-input"
                    rows={2}
                    placeholder="e.g. HTML, CSS, JavaScript, coding basics"
                    value={currentSkills}
                    onChange={(e) => setCurrentSkills(e.target.value)}
                    className={`w-full rounded-xl py-2 pl-10 pr-4 text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      isDarkMode 
                        ? "bg-neutral-850 border-neutral-800 text-white placeholder-neutral-500" 
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                  />
                </div>
              </div>

              {/* Interests / Passions */}
              <div>
                <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                  isDarkMode ? "text-neutral-300" : "text-slate-700"
                }`}>Learning Interests & Passions</label>
                <div className="relative">
                  <span className="absolute top-3 left-3 text-slate-400">
                    <Compass className="w-4 h-4" />
                  </span>
                  <textarea
                    id="login-interests-input"
                    rows={2}
                    placeholder="e.g. Responsive UI, building tools, algorithms"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    className={`w-full rounded-xl py-2 pl-10 pr-4 text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      isDarkMode 
                        ? "bg-neutral-850 border-neutral-800 text-white placeholder-neutral-500" 
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Customization Experience Panel */}
            <div className={`p-5 rounded-2xl border ${
              isDarkMode ? "bg-neutral-950/40 border-neutral-800" : "bg-slate-50 border-slate-200"
            } space-y-4`}>
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-blue-500 flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Customize Your Study Experience</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Avatar Selection */}
                <div>
                  <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                    isDarkMode ? "text-neutral-300" : "text-slate-700"
                  }`}>
                    Choose Avatar
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["🎓", "🚀", "💻", "🧬", "🎨", "🎮"].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setAvatarUrl(item)}
                        className={`py-1.5 rounded-lg text-lg border transition-all cursor-pointer ${
                          avatarUrl === item
                            ? "bg-blue-650 text-white border-blue-500 shadow-md"
                            : isDarkMode
                              ? "bg-neutral-850 border-neutral-800 hover:bg-neutral-800 text-neutral-300"
                              : "bg-white border-slate-200 hover:bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Theme Selector */}
                <div>
                  <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                    isDarkMode ? "text-neutral-300" : "text-slate-700"
                  }`}>
                    Theme Accent
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(["blue", "emerald", "purple", "amber"] as const).map((color) => {
                      const colorClass = 
                        color === "blue" ? "bg-blue-500" :
                        color === "emerald" ? "bg-emerald-500" :
                        color === "purple" ? "bg-purple-500" : "bg-amber-500";
                      return (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setThemeColor(color)}
                          className={`py-2 px-1 rounded-lg text-[10px] font-bold border flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                            themeColor === color
                              ? "bg-blue-650 text-white border-blue-500 shadow-md"
                              : isDarkMode
                                ? "bg-neutral-850 border-neutral-800 hover:bg-neutral-800 text-neutral-300"
                                : "bg-white border-slate-200 hover:bg-slate-100 text-slate-600"
                          }`}
                        >
                          <span className={`w-2.5 h-2.5 rounded-full ${colorClass}`} />
                          <span className="capitalize">{color}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Weekly Goal Hours */}
                <div>
                  <label className={`block text-[10px] font-bold uppercase tracking-widest mb-2 ${
                    isDarkMode ? "text-neutral-300" : "text-slate-700"
                  }`}>
                    Weekly Target
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[5, 10, 15, 20].map((hours) => (
                      <button
                        key={hours}
                        type="button"
                        onClick={() => setStudyGoalHours(hours)}
                        className={`py-2 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                          studyGoalHours === hours
                            ? "bg-blue-650 text-white border-blue-500 shadow-md"
                            : isDarkMode
                              ? "bg-neutral-850 border-neutral-800 hover:bg-neutral-800 text-neutral-300"
                              : "bg-white border-slate-200 hover:bg-slate-100 text-slate-600"
                        }`}
                      >
                        {hours} Hrs
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Track Selection */}
            <div>
              <label className={`block text-[10px] font-bold uppercase tracking-widest mb-3 ${
                isDarkMode ? "text-neutral-300" : "text-slate-700"
              }`}>Choose Your Initial Learning Roadmap</label>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ROADMAP_TRACKS.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrackId(track.id)}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      selectedTrackId === track.id
                        ? "bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400"
                        : isDarkMode
                          ? "bg-neutral-850 border-neutral-800 hover:border-neutral-700 text-neutral-300"
                          : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <div className={`p-1.5 rounded-lg ${
                        selectedTrackId === track.id 
                          ? "bg-blue-500 text-white" 
                          : "bg-slate-500/10 text-slate-500"
                      }`}>
                        <BookOpen className="w-3.5 h-3.5" />
                      </div>
                      <h4 className={`text-[11px] font-black uppercase tracking-wider font-display ${
                        selectedTrackId === track.id ? "text-blue-600 dark:text-blue-400" : "text-slate-900 dark:text-neutral-100"
                      }`}>
                        {track.name.replace("Roadmap", "")}
                      </h4>
                    </div>
                    <p className={`text-[10px] mt-1.5 line-clamp-2 ${isDarkMode ? "text-neutral-400" : "text-slate-600"}`}>
                      {track.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p id="login-error-msg" className="text-xs font-medium text-rose-500 text-center">{error}</p>
            )}

            {/* Submit */}
            <div className="flex flex-col sm:flex-row gap-3">
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className={`flex-1 py-4 px-6 rounded-xl font-bold font-display uppercase tracking-wider text-xs border transition-all cursor-pointer ${
                    isDarkMode
                      ? "bg-neutral-850 hover:bg-neutral-800 border-neutral-800 text-neutral-300"
                      : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                  }`}
                >
                  Cancel & Go Back
                </button>
              )}
              <button
                id="login-submit-btn"
                type="submit"
                className="flex-1 py-4 px-6 rounded-xl bg-blue-650 hover:bg-blue-700 font-bold font-display uppercase tracking-wider text-xs text-white shadow-lg shadow-blue-500/15 transition-all focus:outline-none cursor-pointer"
              >
                {initialProfile ? "Save Customizations & Apply Accent Theme" : "Enter learning hub & initialize route map"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
