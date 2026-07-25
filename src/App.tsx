import React, { useState, useEffect } from "react";
import { UserProfile, RoadmapNode, RoadmapTrack, SkillLevel } from "./types";
import { ROADMAP_TRACKS } from "./roadmapData";
import UserProfileForm from "./components/UserProfileForm";
import InteractiveFlowchart from "./components/InteractiveFlowchart";
import AIInstructor from "./components/AIInstructor";
import CareerTwinSim from "./components/CareerTwinSim";
import DurationPieChart from "./components/DurationPieChart";
import { 
  Sun, 
  Moon, 
  LogOut, 
  BookOpen, 
  Compass, 
  HelpCircle, 
  Trophy, 
  Sparkles, 
  CheckCircle,
  Share2,
  Bell,
  Flame,
  Award,
  Bot,
  Calendar,
  AlertCircle,
  Check,
  User
} from "lucide-react";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [selectedTrack, setSelectedTrack] = useState<RoadmapTrack>(ROADMAP_TRACKS[0]);
  const [selectedNode, setSelectedNode] = useState<RoadmapNode>(ROADMAP_TRACKS[0].nodes[0]);
  const [rightPanelTab, setRightPanelTab] = useState<"notes" | "tutor" | "faqs">("notes");
  const [showNotifications, setShowNotifications] = useState<boolean>(false);

  // Helper inside App to fetch node labels for logging achievements
  const trackNodeLabel = (nodeId: string) => {
    const node = selectedTrack.nodes.find((n) => n.id === nodeId);
    return node ? node.label : "Course Chapter";
  };

  // Helper appending new skill alert notifications
  const addNotification = (
    profile: UserProfile,
    title: string,
    message: string,
    type: "success" | "info" | "reward" | "streak"
  ): UserProfile => {
    const notifications = profile.notifications || [];
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false,
      type
    };
    return {
      ...profile,
      notifications: [newNotif, ...notifications]
    };
  };

  // Helper function: awards XP, handles dynamic level calculation, and schedules a notification pop
  const awardXP = (profile: UserProfile, amount: number, reason: string): UserProfile => {
    const currentXP = profile.xpPoints || 0;
    const newXP = currentXP + amount;
    const profileWithXP: UserProfile = {
      ...profile,
      xpPoints: newXP
    };
    const returnedProfile = addNotification(
      profileWithXP,
      `+${amount} XP Gained! ⚡`,
      `Reason: ${reason}. Total XP: ${newXP} points.`,
      "success"
    );
    return returnedProfile;
  };

  // Helper function to safely unlock gamification badges, append notification and award bonus XP
  const unlockBadge = (profile: UserProfile, badgeId: string): UserProfile => {
    const badges = profile.badges || [];
    const badgeIndex = badges.findIndex((b) => b.id === badgeId);
    if (badgeIndex !== -1 && !badges[badgeIndex].isUnlocked) {
      const updatedBadges = [...badges];
      updatedBadges[badgeIndex] = {
        ...updatedBadges[badgeIndex],
        isUnlocked: true,
        unlockedAt: new Date().toLocaleDateString()
      };
      const updated: UserProfile = {
        ...profile,
        badges: updatedBadges
      };
      
      // Award 200 XP for complete milestone accomplishment
      const updatedWithXP = awardXP(updated, 200, `Unlocked Badge: ${updatedBadges[badgeIndex].title}`);
      const finalized = addNotification(
        updatedWithXP,
        `Unlocked Badge: ${updatedBadges[badgeIndex].title} 🏆`,
        `Achievement requirement met: "${updatedBadges[badgeIndex].requirement}". Keep practicing!`,
        "reward"
      );
      return finalized;
    }
    return profile;
  };

  // Trigger when they practice daily (strike/practice reward)
  const handleClaimDailyReward = () => {
    if (!userProfile) return;

    const todayStr = new Date().toDateString();
    const lastDate = userProfile.lastPracticeDate;
    
    if (lastDate === todayStr) {
      alert("You have already completed your daily check-in and claimed your practicing rewards for today! Keep working on your roadmap nodes to climb the leaderboard.");
      return;
    }

    let currentStreak = userProfile.streakCount || 1;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (lastDate === yesterdayStr) {
      currentStreak += 1;
    } else {
      // Re-started our streak or first timer
      currentStreak = 1;
    }

    let updated = {
      ...userProfile,
      streakCount: currentStreak,
      lastPracticeDate: todayStr
    };

    // Reward with 150 practice XP!
    updated = awardXP(updated, 150, "Claimed Daily Practicing Reward Token");
    
    // Add custom streak alert notification
    updated = addNotification(
      updated,
      `Daily Study Streak Active! 🔥`,
      `Practice reward secured! Your current daily learning streak has extended to ${currentStreak} day(s). Excellent job!`,
      "streak"
    );

    // If streak is at least 2 days, unlock Warrior badge!
    if (currentStreak >= 2) {
      updated = unlockBadge(updated, "streak-warrior");
    }

    setUserProfile(updated);
    localStorage.setItem("route_profile", JSON.stringify(updated));
  };

  // Called when messages are exchanged with the AI Tutor to fulfill achievement tasks
  const handleTutorChatted = () => {
    if (!userProfile) return;
    const isAlreadyUnlocked = userProfile.badges?.find((b) => b.id === "active-scholar")?.isUnlocked;
    if (!isAlreadyUnlocked) {
      const updated = unlockBadge(userProfile, "active-scholar");
      setUserProfile(updated);
      localStorage.setItem("route_profile", JSON.stringify(updated));
    }
  };

  // Helper marking all alerts as read
  const handleMarkNotificationsRead = () => {
    if (!userProfile || !userProfile.notifications) return;
    const readList = userProfile.notifications.map((n) => ({ ...n, isRead: true }));
    const updated = {
      ...userProfile,
      notifications: readList
    };
    setUserProfile(updated);
    localStorage.setItem("route_profile", JSON.stringify(updated));
  };

  // Helper clearing out alert messages
  const handleClearNotifications = () => {
    if (!userProfile) return;
    const updated = {
      ...userProfile,
      notifications: []
    };
    setUserProfile(updated);
    localStorage.setItem("route_profile", JSON.stringify(updated));
  };

  // Load state from localStorage on first boot
  useEffect(() => {
    const savedTheme = localStorage.getItem("route_theme");
    if (savedTheme) {
      setIsDarkMode(savedTheme === "dark");
    }

    const savedProfile = localStorage.getItem("route_profile");
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile) as UserProfile;
        setUserProfile(parsed);
        // Synchronize selected track with what user set
        const track = ROADMAP_TRACKS.find((t) => t.id === parsed.currentTrackId) || ROADMAP_TRACKS[0];
        setSelectedTrack(track);
        setSelectedNode(track.nodes[0]);
      } catch (e) {
        console.error("Failed loading saved profile:", e);
      }
    }
  }, []);

  // Update theme tag
  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem("route_theme", newTheme ? "dark" : "light");
  };

  const handleProfileComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    const track = ROADMAP_TRACKS.find((t) => t.id === profile.currentTrackId) || ROADMAP_TRACKS[0];
    setSelectedTrack(track);
    setSelectedNode(track.nodes[0]);
    localStorage.setItem("route_profile", JSON.stringify(profile));
    setIsEditingProfile(false);
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to log out? Your progress history will be cleared.")) {
      localStorage.removeItem("route_profile");
      setUserProfile(null);
      setIsEditingProfile(false);
    }
  };

  const handleTrackChange = (trackId: string) => {
    const track = ROADMAP_TRACKS.find((t) => t.id === trackId);
    if (track) {
      setSelectedTrack(track);
      setSelectedNode(track.nodes[0]);
      if (userProfile) {
        const updatedProfile = { ...userProfile, currentTrackId: trackId };
        setUserProfile(updatedProfile);
        localStorage.setItem("route_profile", JSON.stringify(updatedProfile));
      }
    }
  };

  const handleToggleNodeStatus = (nodeId: string, status: "todo" | "doing" | "done") => {
    if (!userProfile) return;

    let completed = [...userProfile.completedNodes];
    let processing = [...userProfile.inProgressNodes];
    const wasCompleted = userProfile.completedNodes.includes(nodeId);

    // Filter out node from previous states
    completed = completed.filter((id) => id !== nodeId);
    processing = processing.filter((id) => id !== nodeId);

    if (status === "done") {
      completed.push(nodeId);
    } else if (status === "doing") {
      processing.push(nodeId);
    }

    let updatedProfile: UserProfile = {
      ...userProfile,
      completedNodes: completed,
      inProgressNodes: processing,
    };

    if (status === "done" && !wasCompleted) {
      updatedProfile = awardXP(updatedProfile, 100, `Completed Milestone: ${trackNodeLabel(nodeId)}`);
      updatedProfile = unlockBadge(updatedProfile, "milestone-master");
    }

    setUserProfile(updatedProfile);
    localStorage.setItem("route_profile", JSON.stringify(updatedProfile));
  };

  // Switch active node being viewed in sidebar
  const handleSelectNode = (node: RoadmapNode) => {
    setSelectedNode(node);
  };

  // Helper calculating track-specific percentage progress
  const getTrackStatistics = () => {
    if (!userProfile) return { percent: 0, completed: 0, total: 0 };
    const trackNodes = selectedTrack.nodes.map((n) => n.id);
    const completedInTrack = userProfile.completedNodes.filter((id) => trackNodes.includes(id));
    const total = trackNodes.length;
    return {
      completed: completedInTrack.length,
      total,
      percent: Math.round((completedInTrack.length / (total || 1)) * 100),
    };
  };

  const stats = getTrackStatistics();

  const themeAccent = userProfile?.themeColor || "blue";

  // Build accent styling maps
  const accentText = 
    themeAccent === "emerald" ? "text-emerald-500" :
    themeAccent === "purple" ? "text-purple-500" :
    themeAccent === "amber" ? "text-amber-500" : "text-blue-500";

  const accentTextDark = 
    themeAccent === "emerald" ? "text-emerald-400" :
    themeAccent === "purple" ? "text-purple-400" :
    themeAccent === "amber" ? "text-amber-400" : "text-blue-400";

  const accentBg = 
    themeAccent === "emerald" ? "bg-emerald-600" :
    themeAccent === "purple" ? "bg-purple-600" :
    themeAccent === "amber" ? "bg-amber-500" : "bg-blue-650";

  const accentBgHover = 
    themeAccent === "emerald" ? "hover:bg-emerald-700" :
    themeAccent === "purple" ? "hover:bg-purple-700" :
    themeAccent === "amber" ? "hover:bg-amber-600" : "hover:bg-blue-700";

  const accentRing = 
    themeAccent === "emerald" ? "focus:ring-emerald-500" :
    themeAccent === "purple" ? "focus:ring-purple-500" :
    themeAccent === "amber" ? "focus:ring-amber-500" : "focus:ring-blue-500";

  const accentBorder = 
    themeAccent === "emerald" ? "border-emerald-500/30" :
    themeAccent === "purple" ? "border-purple-500/30" :
    themeAccent === "amber" ? "border-amber-500/30" : "border-blue-500/30";

  const accentBadge = 
    themeAccent === "emerald" ? "bg-emerald-500/10 text-emerald-500" :
    themeAccent === "purple" ? "bg-purple-500/10 text-purple-500" :
    themeAccent === "amber" ? "bg-amber-500/10 text-amber-500" : "bg-blue-500/10 text-blue-500";

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-300 ${
      isDarkMode ? "bg-neutral-950 text-neutral-100" : "bg-slate-50 text-slate-800"
    }`}>
      {/* Animated Ambient background grids and glowing orbs */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[12%] left-[8%] w-[280px] h-[280px] rounded-full bg-blue-500/8 dark:bg-blue-650/10 blur-[80px] animate-float-1" />
        <div className="absolute bottom-[20%] right-[8%] w-[380px] h-[380px] rounded-full bg-emerald-500/8 dark:bg-emerald-600/5 blur-[100px] animate-float-2" />
        <div className="absolute top-[45%] right-[15%] w-[250px] h-[250px] rounded-full bg-purple-500/6 dark:bg-purple-600/5 blur-[90px] animate-float-1" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* GLOBAL BANNER HEADER */}
        <header className={`border-b sticky top-0 z-50 transition-all outline-none ${
          isDarkMode ? "border-neutral-850 bg-neutral-950/80 backdrop-blur" : "border-slate-200/80 bg-white/80 backdrop-blur"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-xl text-white shadow-lg ${
              themeAccent === "emerald" ? "bg-emerald-600 shadow-emerald-500/10" : 
              themeAccent === "purple" ? "bg-purple-600 shadow-purple-500/10" : 
              themeAccent === "amber" ? "bg-amber-500 shadow-amber-500/10" : "bg-blue-650 shadow-blue-500/10"
            }`}>
              <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '60s' }} />
            </div>
            <div>
              <h1 className="text-sm font-bold uppercase tracking-wider font-display flex items-center space-x-1.5">
                <span>Skill Route Map</span>
                <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500">
                  AI Grounded v1.5
                </span>
              </h1>
              <p className={`text-[10px] ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                Beginner-friendly visual roadmap visualization and gamified reward engine.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Dark & Light Trigger */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all ${
                isDarkMode 
                  ? "border-neutral-800 bg-neutral-900 text-amber-400 hover:bg-neutral-850" 
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {userProfile && (
              <div className="relative">
                <button
                  id="notifications-bell"
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    if (!showNotifications) {
                      handleMarkNotificationsRead();
                    }
                  }}
                  className={`relative p-2 rounded-xl border transition-all ${
                    isDarkMode 
                      ? "border-neutral-800 bg-neutral-900 text-neutral-300 hover:bg-neutral-850" 
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                  title="Notifications & Alerts"
                >
                  <Bell className="w-4.5 h-4.5" />
                  {userProfile.notifications && userProfile.notifications.filter(n => !n.isRead).length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown menu */}
                {showNotifications && (
                  <div className={`absolute right-0 mt-2.5 w-80 rounded-2xl border p-4 shadow-2xl z-50 text-left transition-all ${
                    isDarkMode 
                      ? "bg-neutral-900 border-neutral-800 text-neutral-100 shadow-neutral-950/50" 
                      : "bg-white border-slate-200 text-slate-800 shadow-slate-200/50"
                  }`}>
                    <div className="flex justify-between items-center pb-2 border-b border-neutral-800/20 mb-2.5">
                      <span className="text-xs font-bold uppercase tracking-wider font-display flex items-center space-x-1 px-1 py-1">
                        <Bell className="w-3.5 h-3.5 text-blue-500" />
                        <span>Skill Alerts ({userProfile.notifications?.length || 0})</span>
                      </span>
                      {userProfile.notifications && userProfile.notifications.length > 0 && (
                        <button 
                          onClick={handleClearNotifications}
                          className="text-[10px] text-rose-500 hover:underline font-bold"
                        >
                          Clear all
                        </button>
                      )}
                    </div>

                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {userProfile.notifications && userProfile.notifications.length > 0 ? (
                        userProfile.notifications.map((notif) => (
                          <div 
                            key={notif.id} 
                            className={`p-2.5 rounded-xl border relative overflow-hidden transition-all text-[11px] ${
                              !notif.isRead 
                                ? isDarkMode ? "bg-blue-500/5 border-blue-500/20" : "bg-blue-550/5 border-blue-300" 
                                : isDarkMode ? "bg-neutral-850/50 border-neutral-800" : "bg-slate-50/70 border-slate-100"
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <span className="font-bold block text-neutral-200 dark:text-neutral-100 text-[10.5px]">{notif.title}</span>
                              <span className="text-[9px] text-slate-400 font-mono shrink-0 ml-1">{notif.timestamp}</span>
                            </div>
                            <p className={`text-[10px] mt-1 leading-normal ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                              {notif.message}
                            </p>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-6 text-slate-500 text-[10px] italic">
                          No alerts right now. Complete activities to earn badges!
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {userProfile && (
              <button
                id="edit-profile-btn"
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                className={`p-2 rounded-xl border text-blue-500 transition-all ${
                  isDarkMode ? "border-neutral-800 hover:bg-neutral-850" : "border-slate-200 hover:bg-blue-50"
                } ${isEditingProfile ? "bg-blue-500/10 border-blue-500" : ""}`}
                title="Edit & Customize Profile"
              >
                <User className="w-4 h-4" />
              </button>
            )}

            {userProfile && (
              <button
                id="logout-btn"
                onClick={handleLogout}
                className={`p-2 rounded-xl border text-rose-500 transition-all ${
                  isDarkMode ? "border-neutral-800 hover:bg-neutral-850" : "border-slate-200 hover:bg-rose-50"
                }`}
                title="Log Out Profile"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* CORE WRAPPER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!userProfile || isEditingProfile ? (
          /* Profile Gate Form */
          <div className="max-w-2xl mx-auto py-4">
            <UserProfileForm 
              onProfileComplete={handleProfileComplete} 
              isDarkMode={isDarkMode} 
              initialProfile={userProfile}
              onCancel={userProfile ? () => setIsEditingProfile(false) : undefined}
            />
          </div>
        ) : (
          /* Active Classroom Dashboard */
          <div className="space-y-8 animate-fade-in" id="dashboard-space">
            {/* Greeting & Progress bar card */}
            <div className={`p-6 rounded-3xl border shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
              isDarkMode 
                ? "border-neutral-850 bg-neutral-900/60" 
                : "border-slate-100 bg-white"
            }`}>
              <div className="flex items-center space-x-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-md ${
                  themeAccent === "emerald" ? "bg-emerald-500/10 text-emerald-400" :
                  themeAccent === "purple" ? "bg-purple-500/10 text-purple-400" :
                  themeAccent === "amber" ? "bg-amber-500/10 text-amber-400" : "bg-blue-500/10 text-blue-400"
                }`}>
                  {userProfile.avatarUrl || "🎓"}
                </div>
                <div className="space-y-1">
                  <span className={`text-[10px] uppercase tracking-widest font-bold ${accentText}`}>{themeAccent} STUDY PORTAL</span>
                  <h2 className="text-xl font-bold font-display uppercase tracking-wide">
                    Welcome Back, {userProfile.fullName}!
                  </h2>
                  <p className={`text-xs ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                    Studying for position **"{userProfile.targetRole}"** with current level **{userProfile.skillLevel}**.
                  </p>
                </div>
              </div>

              {/* Progress Tracker statistics box */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full md:w-auto">
                <div className="bg-neutral-950/20 px-4 py-2 rounded-xl border border-neutral-800/10 text-left min-w-[120px]">
                  <span className={`block text-[9px] uppercase tracking-widest font-bold ${accentText}`}>Weekly Target</span>
                  <span className="block text-sm font-bold font-mono">{userProfile.studyGoalHours || 10} Hours</span>
                  <span className="block text-[8px] text-slate-400">Personal Study Goal</span>
                </div>

                <div className="w-full md:w-64 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold flex items-center space-x-1">
                      <Trophy className={`w-3.5 h-3.5 ${accentText}`} />
                      <span>Roadmap Progress</span>
                    </span>
                    <span className="font-bold">{stats.percent}% ({stats.completed}/{stats.total})</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-neutral-850 overflow-hidden border border-neutral-800/20">
                    <div 
                      className={`h-full ${accentBg} transition-all duration-500 rounded-full shadow-lg shadow-blue-500/20`}
                      style={{ width: `${stats.percent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* GAMIFICATION REWARDS & DAILY STREAK SECTION */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Daily Streak & XP Claim */}
              <div className={`p-5 rounded-2xl border flex flex-col justify-between shadow-lg relative overflow-hidden ${
                isDarkMode 
                  ? "border-neutral-850 bg-neutral-900/60 text-neutral-100" 
                  : "border-slate-100 bg-white text-slate-800"
              }`}>
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] text-blue-500 uppercase tracking-widest font-bold">Streaks & Practice</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-500 font-bold flex items-center space-x-1">
                      <Flame className="w-3 h-3 animate-bounce" />
                      <span>{userProfile.streakCount || 1} Day Streak</span>
                    </span>
                  </div>
                  
                  <h3 className="text-sm font-bold uppercase tracking-wider font-display mb-1 flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-emerald-500" />
                    <span>Daily practicing rewards</span>
                  </h3>
                  <p className={`text-[11px] leading-relaxed mb-4 ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                    Practice daily to maintain your study triggers! Claiming your daily practice token awards you **+150 XP** points and keeps your learning streak alive.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-950/40 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-400 font-bold">
                        ⚡
                      </div>
                      <div>
                        <span className="block font-bold">My Score Metrics</span>
                        <span className="text-[9px] text-slate-400 dark:text-slate-500 flex items-center space-x-1">
                          <span>Practice scorecard index</span>
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-blue-500 text-sm font-mono">
                      {userProfile.xpPoints || 100} XP
                    </span>
                  </div>

                  {userProfile.lastPracticeDate === new Date().toDateString() ? (
                    <div className="w-full py-2.5 rounded-xl bg-neutral-800/80 text-neutral-500 text-xs font-bold text-center flex items-center justify-center space-x-1">
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Reward Claimed Today (Streak Active)</span>
                    </div>
                  ) : (
                    <button
                      onClick={handleClaimDailyReward}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold font-display uppercase tracking-wider transition-all shadow-md animate-pulse shrink-0 flex items-center justify-center space-x-1"
                    >
                      <span>🔥 Claim Daily Practice Reward (+150 XP)</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Badges and Milestones Portfolio (Spans 2 columns) */}
              <div className={`p-5 rounded-2xl border shadow-lg md:col-span-2 ${
                isDarkMode 
                  ? "border-neutral-850 bg-neutral-900/60 text-neutral-100" 
                  : "border-slate-100 bg-white text-slate-800"
              }`}>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider font-display text-blue-500">My Achievement Badges</h3>
                    <p className={`text-[10px] ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                      Earn certificates and unlock premium badges by completing curriculum units or chatting with the tutor.
                    </p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500">
                    {userProfile.badges?.filter(b => b.isUnlocked).length || 0} / {userProfile.badges?.length || 4} Unlocked
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {userProfile.badges?.map((badge) => {
                    // Match icons
                    let IconComponent = Trophy;
                    if (badge.icon === "Compass") IconComponent = Compass;
                    if (badge.icon === "Bot") IconComponent = Bot;
                    if (badge.icon === "Flame") IconComponent = Flame;

                    return (
                      <div 
                        key={badge.id}
                        className={`p-3 rounded-xl border flex items-start space-x-3 transition-all ${
                          badge.isUnlocked
                            ? isDarkMode
                              ? "bg-neutral-800/80 border-amber-500/30 text-white shadow-md shadow-amber-500/5"
                              : "bg-amber-50/50 border-amber-200 text-slate-800 shadow-sm"
                            : isDarkMode
                              ? "bg-neutral-950/20 border-neutral-850 text-neutral-500 opacity-60"
                              : "bg-slate-50/30 border-slate-200 text-slate-400 opacity-60"
                        }`}
                      >
                        <div className={`p-2 rounded-xl shrink-0 ${
                          badge.isUnlocked 
                            ? "bg-amber-500/15 text-amber-500" 
                            : "bg-slate-500/10 text-slate-400"
                        }`}>
                          <IconComponent className={`w-4 h-4 ${badge.isUnlocked && badge.id === "streak-warrior" ? "animate-pulse" : ""}`} />
                        </div>
                        <div>
                          <div className="flex items-center space-x-1.5">
                            <span className="text-xs font-bold font-display uppercase tracking-wide">{badge.title}</span>
                            {badge.isUnlocked && (
                              <span className="text-[8px] px-1 py-0.5 rounded bg-amber-500/10 text-amber-500 font-bold uppercase tracking-widest">
                                Earned
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 leading-snug mt-0.5">{badge.description}</p>
                          <p className={`text-[9px] italic mt-1 font-sans ${isDarkMode ? "text-neutral-500" : "text-slate-400"}`}>
                            {badge.isUnlocked 
                              ? `Unlocked on ${badge.unlockedAt}`
                              : `Requirement: ${badge.requirement}`}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Track Select Rail banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider font-display text-blue-500">Explore Alternative Learning Paths</h3>
                <p className={`text-[11px] ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>Switch roadmaps at any time to explore their interconnected curriculum diagrams.</p>
              </div>

              {/* Path switches */}
              <div className="flex flex-wrap gap-2">
                {ROADMAP_TRACKS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleTrackChange(t.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      selectedTrack.id === t.id
                        ? `${accentBg} text-white border-transparent shadow-md`
                        : isDarkMode
                          ? "bg-neutral-850 border-neutral-800 hover:bg-neutral-800 text-neutral-300"
                          : "bg-white border-slate-300 hover:bg-slate-100 hover:border-slate-400 text-slate-800 shadow-sm"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* BENTO LAYOUT COLUMN 1: Roadmaps connected flow elements VS Study references & AI tutors */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              {/* Connected flowchart visual structure (3 columns wide) */}
              <div className="lg:col-span-3">
                <InteractiveFlowchart
                  track={selectedTrack}
                  completedNodes={userProfile.completedNodes}
                  inProgressNodes={userProfile.inProgressNodes}
                  selectedNodeId={selectedNode.id}
                  onSelectNode={handleSelectNode}
                  onToggleStatus={handleToggleNodeStatus}
                  isDarkMode={isDarkMode}
                />
              </div>

              {/* Study helper reference cards & dynamic AI Classroom (2 columns wide) */}
              <div className="lg:col-span-2 space-y-6">
                <div className={`rounded-3xl border overflow-hidden p-6 shadow-xl transition-all ${
                  isDarkMode 
                    ? "border-neutral-800 bg-neutral-900 text-neutral-100" 
                    : "border-slate-100 bg-white text-slate-800"
                }`}>
                  {/* Title of selected node */}
                  <div className="mb-4">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-blue-500">Academic Context</span>
                    <h3 className="text-sm font-bold font-display uppercase tracking-wide my-1">
                      {selectedNode.label}
                    </h3>
                    <p className={`text-[11px] leading-relaxed ${isDarkMode ? "text-neutral-400" : "text-slate-500"}`}>
                      {selectedNode.description}
                    </p>
                  </div>

                  {/* Tabs Selector */}
                  <div className={`flex rounded-xl p-1 border mb-4 ${
                    isDarkMode ? "bg-neutral-850 border-neutral-800" : "bg-slate-100/85 border-slate-200"
                  }`}>
                    <button
                      onClick={() => setRightPanelTab("notes")}
                      className={`flex-1 py-2 text-[10px] font-bold uppercase rounded-lg text-center transition-all cursor-pointer ${
                        rightPanelTab === "notes"
                          ? `${accentBg} text-white shadow-md`
                          : isDarkMode 
                            ? "text-neutral-400 hover:text-white" 
                            : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/40"
                      }`}
                    >
                      Reference Notes
                    </button>
                    <button
                      onClick={() => setRightPanelTab("tutor")}
                      className={`flex-1 py-2 text-[10px] font-bold uppercase rounded-lg text-center transition-all cursor-pointer ${
                        rightPanelTab === "tutor"
                          ? `${accentBg} text-white shadow-md`
                          : isDarkMode 
                            ? "text-neutral-400 hover:text-white" 
                            : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/40"
                      }`}
                    >
                      AI Classroom Tutor
                    </button>
                    <button
                      onClick={() => setRightPanelTab("faqs")}
                      className={`flex-1 py-2 text-[10px] font-bold uppercase rounded-lg text-center transition-all cursor-pointer ${
                        rightPanelTab === "faqs"
                          ? `${accentBg} text-white shadow-md`
                          : isDarkMode 
                            ? "text-neutral-400 hover:text-white" 
                            : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/40"
                      }`}
                    >
                      FAQs & Links
                    </button>
                  </div>

                  {/* TAB OUTPUT VIEWS */}
                  {rightPanelTab === "notes" && (
                    <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                      {selectedNode.notes ? (
                        <div className="prose prose-sm prose-slate dark:prose-invert text-[11px] leading-relaxed">
                          {selectedNode.notes.split("\n").map((line, idx) => {
                            if (line.startsWith("###")) {
                              return <h4 key={idx} className="font-bold text-xs uppercase text-blue-500 tracking-wider mt-4">{line.replace("###", "").trim()}</h4>;
                            } else if (line.startsWith("####")) {
                              return <h5 key={idx} className="font-bold text-xs text-emerald-500 mt-2">{line.replace("####", "").trim()}</h5>;
                            } else if (line.startsWith("-") || line.startsWith("*")) {
                              return <li key={idx} className="ml-2 list-disc mt-1">{line.substring(1).trim()}</li>;
                            } else if (line.trim().startsWith("1.") || line.trim().startsWith("2.") || line.trim().startsWith("3.")) {
                              return <li key={idx} className="ml-2 list-decimal mt-1">{line.trim()}</li>;
                            }
                            return <p key={idx} className="my-1.5">{line}</p>;
                          })}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400">Notes are being compiled for this node. Use the AI Tutor to generate an instant explanation!</p>
                      )}
                    </div>
                  )}

                  {rightPanelTab === "tutor" && (
                    <div className="h-[500px]">
                      <AIInstructor 
                        activeTopic={selectedNode.label} 
                        activeTopicDescription={selectedNode.description}
                        userProfile={userProfile} 
                        isDarkMode={isDarkMode} 
                        onTutorQuery={handleTutorChatted}
                      />
                    </div>
                  )}

                  {rightPanelTab === "faqs" && (
                    <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                      {/* FAQs collapsible */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-2 font-display flex items-center space-x-1">
                          <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                          <span>Fequently Asked Questions (FAQs)</span>
                        </h4>
                        
                        {selectedNode.faqs && selectedNode.faqs.length > 0 ? (
                          <div className="space-y-2.5">
                            {selectedNode.faqs.map((faq, i) => (
                              <div key={i} className={`p-3 rounded-xl border ${
                                isDarkMode ? "bg-neutral-850/60 border-neutral-800" : "bg-slate-50 border-slate-200"
                              }`}>
                                <span className="text-[11px] font-bold text-blue-500 font-display">Q: {faq.q}</span>
                                <p className={`text-[10px] leading-relaxed mt-1 ${isDarkMode ? "text-neutral-300" : "text-slate-600"}`}>
                                  A: {faq.a}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[10px] text-slate-500 italic">No custom FAQs exist for this node. Ask our AI Tutor to compile list coordinates!</p>
                        )}
                      </div>

                      {/* Study Resources Links */}
                      <div className="pt-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-2 font-display">🔬 Reference Material & Links:</h4>
                        {selectedNode.resources && selectedNode.resources.length > 0 ? (
                          <div className="space-y-2">
                            {selectedNode.resources.map((res, i) => (
                              <div key={i} className={`p-2.5 rounded-lg border text-[10px] flex justify-between items-center ${
                                isDarkMode ? "bg-neutral-900 border-neutral-850 hover:bg-neutral-850" : "bg-slate-50/50 border-slate-200 hover:bg-slate-50"
                              }`}>
                                <div>
                                  <span className="font-bold block">{res.name}</span>
                                  <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">{res.type} reference</span>
                                </div>
                                <a 
                                  href={res.url} 
                                  target="_blank" 
                                  rel="noreferrer"
                                  className="text-[10px] text-blue-500 hover:underline font-bold"
                                >
                                  Open Link
                                </a>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[10px] text-slate-500 italic">No resources defined yet. Start chat with AI tutor above to query link suggestions!</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Duration Pie Chart Bento Card */}
                <DurationPieChart
                  track={selectedTrack}
                  completedNodes={userProfile.completedNodes}
                  isDarkMode={isDarkMode}
                />
              </div>
            </div>

            {/* Career Simulator Hub Section (Fullwidth 5 columns) */}
            <div className="grid grid-cols-1 pt-4">
              <CareerTwinSim userProfile={userProfile} isDarkMode={isDarkMode} />
            </div>

            {/* Quick Tips footer citation */}
            <footer className="text-center pt-8 border-t border-neutral-850 text-[10px] text-slate-500 font-medium">
              <p>Designed as a client-independent academic assistant referencing standard curriculum. Port 3000 Ingress Node Active.</p>
              <p className="mt-1">All rights protected (C) 2026 Skill Route Map Learning Portal.</p>
            </footer>
          </div>
        )}
      </main>
      </div>
    </div>
  );
}
