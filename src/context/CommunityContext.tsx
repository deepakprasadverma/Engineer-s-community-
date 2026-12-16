"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Ambassador,
  CommunityState,
  DiscussionItem,
  HackathonItem,
  INITIAL_COMMUNITY_STATE,
  JobOpportunity,
  LeaderboardUser,
  ProjectItem,
  TeamItem,
} from "@/data/community";

const STORAGE_KEY = "namaste_engineer_live_data_v1";

const AVATAR_GRADIENTS = [
  "from-amber-400 to-orange-500",
  "from-orange-500 to-rose-500",
  "from-emerald-500 to-teal-600",
  "from-sky-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-pink-500 to-rose-600",
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NE";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function slugifyUsername(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return base || `engineer_${Date.now()}`;
}

interface CommunityContextValue extends CommunityState {
  isHydrated: boolean;
  addEngineer: (input: {
    name: string;
    college: string;
    role?: string;
    skills?: string[];
    bio?: string;
    xp?: number;
  }) => LeaderboardUser;
  updateEngineerXp: (username: string, delta: number) => void;
  removeEngineer: (username: string) => void;
  addJob: (input: {
    title: string;
    company: string;
    location: string;
    type: JobOpportunity["type"];
    salary: string;
    skills: string[];
    description: string;
    isBrandFeatured?: boolean;
  }) => JobOpportunity;
  applyToJob: (jobId: string) => void;
  removeJob: (jobId: string) => void;
  addProject: (input: {
    title: string;
    tagline: string;
    author: string;
    college: string;
    tags: string[];
    lookingForTeam: boolean;
    category?: string;
    repoUrl?: string;
  }) => ProjectItem;
  toggleStarProject: (projectId: string) => void;
  removeProject: (projectId: string) => void;
  addHackathon: (input: {
    title: string;
    organizer: string;
    status: HackathonItem["status"];
    mode: HackathonItem["mode"];
    prizePool: string;
    dateRange: string;
    location: string;
    tags: string[];
    description: string;
  }) => HackathonItem;
  registerHackathon: (hackathonId: string) => void;
  removeHackathon: (hackathonId: string) => void;
  addDiscussion: (input: {
    title: string;
    body: string;
    author: string;
    college: string;
    category: DiscussionItem["category"];
    tags?: string[];
  }) => DiscussionItem;
  toggleUpvoteDiscussion: (discussionId: string) => void;
  removeDiscussion: (discussionId: string) => void;
  addAmbassador: (input: {
    name: string;
    college: string;
    points?: number;
  }) => Ambassador;
  removeAmbassador: (username: string) => void;
  addTeam: (input: {
    name: string;
    lead: string;
    college: string;
    needed: string[];
    stack: string[];
    members: string;
  }) => TeamItem;
  removeTeam: (teamId: string) => void;
  importCommunityState: (nextState: CommunityState) => void;
  clearAllData: () => void;
  resetSampleData: () => void;
  starredProjectIds: Record<string, boolean>;
  appliedJobIds: Record<string, boolean>;
  registeredHackathonIds: Record<string, boolean>;
  upvotedDiscussionIds: Record<string, boolean>;
  stats: Array<{ value: string; label: string }>;
}

const CommunityContext = createContext<CommunityContextValue | null>(null);

export function CommunityProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CommunityState>(INITIAL_COMMUNITY_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  const [starredProjectIds, setStarredProjectIds] = useState<
    Record<string, boolean>
  >({});
  const [appliedJobIds, setAppliedJobIds] = useState<Record<string, boolean>>(
    {}
  );
  const [registeredHackathonIds, setRegisteredHackathonIds] = useState<
    Record<string, boolean>
  >({});
  const [upvotedDiscussionIds, setUpvotedDiscussionIds] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (parsed.state) setState(parsed.state);
          if (parsed.starredProjectIds)
            setStarredProjectIds(parsed.starredProjectIds);
          if (parsed.appliedJobIds) setAppliedJobIds(parsed.appliedJobIds);
          if (parsed.registeredHackathonIds)
            setRegisteredHackathonIds(parsed.registeredHackathonIds);
          if (parsed.upvotedDiscussionIds)
            setUpvotedDiscussionIds(parsed.upvotedDiscussionIds);
        }
      }
    } catch {
      // Ignore storage read failures
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          state,
          starredProjectIds,
          appliedJobIds,
          registeredHackathonIds,
          upvotedDiscussionIds,
        })
      );
    } catch {
      // Ignore storage write failures
    }
  }, [
    state,
    starredProjectIds,
    appliedJobIds,
    registeredHackathonIds,
    upvotedDiscussionIds,
    isHydrated,
  ]);

  const recomputeRanks = (engineers: LeaderboardUser[]) => {
    return [...engineers]
      .sort((a, b) => b.xp - a.xp)
      .map((u, idx) => ({
        ...u,
        rank: idx + 1,
        level: Math.max(1, Math.floor(u.xp / 500) + 1),
      }));
  };

  const addEngineer = useCallback(
    (input: {
      name: string;
      college: string;
      role?: string;
      skills?: string[];
      bio?: string;
      xp?: number;
    }) => {
      const usernameBase = slugifyUsername(input.name);
      const exists = state.engineers.some((e) => e.username === usernameBase);
      const username = exists
        ? `${usernameBase}_${Math.floor(Math.random() * 900 + 100)}`
        : usernameBase;
      const xp = input.xp ?? 150;
      const newEngineer: LeaderboardUser = {
        rank: state.engineers.length + 1,
        name: input.name.trim(),
        username,
        college: input.college.trim() || "Namaste Engineer Community",
        level: Math.max(1, Math.floor(xp / 500) + 1),
        xp,
        coins: Math.floor(xp / 4),
        projectsCount: 0,
        discussionsCount: 0,
        role: input.role?.trim() || "Software Engineer",
        skills:
          input.skills && input.skills.length > 0
            ? input.skills
            : ["JavaScript", "React", "Git"],
        avatarBg:
          AVATAR_GRADIENTS[state.engineers.length % AVATAR_GRADIENTS.length],
        avatarText: getInitials(input.name),
        bio:
          input.bio?.trim() ||
          `Member of the Namaste Engineer community from ${input.college.trim()}.`,
      };

      setState((prev) => ({
        ...prev,
        engineers: recomputeRanks([newEngineer, ...prev.engineers]),
      }));
      return newEngineer;
    },
    [state.engineers]
  );

  const updateEngineerXp = useCallback((username: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      engineers: recomputeRanks(
        prev.engineers.map((e) =>
          e.username === username
            ? { ...e, xp: Math.max(0, e.xp + delta) }
            : e
        )
      ),
    }));
  }, []);

  const removeEngineer = useCallback((username: string) => {
    setState((prev) => ({
      ...prev,
      engineers: recomputeRanks(
        prev.engineers.filter((e) => e.username !== username)
      ),
    }));
  }, []);

  const addJob = useCallback(
    (input: {
      title: string;
      company: string;
      location: string;
      type: JobOpportunity["type"];
      salary: string;
      skills: string[];
      description: string;
      isBrandFeatured?: boolean;
    }) => {
      const job: JobOpportunity = {
        id: `job-${Date.now()}`,
        title: input.title.trim(),
        company: input.company.trim(),
        location: input.location.trim() || "Remote",
        type: input.type,
        salary: input.salary.trim() || "Competitive",
        posted: "Just now",
        skills: input.skills.length > 0 ? input.skills : ["Engineering"],
        monogram: getInitials(input.company),
        isBrandFeatured: input.isBrandFeatured,
        description: input.description.trim(),
        applicants: 0,
      };
      setState((prev) => ({
        ...prev,
        jobs: [job, ...prev.jobs],
      }));
      return job;
    },
    []
  );

  const applyToJob = useCallback(
    (jobId: string) => {
      if (appliedJobIds[jobId]) return;
      setAppliedJobIds((prev) => ({ ...prev, [jobId]: true }));
      setState((prev) => ({
        ...prev,
        jobs: prev.jobs.map((j) =>
          j.id === jobId ? { ...j, applicants: j.applicants + 1 } : j
        ),
      }));
    },
    [appliedJobIds]
  );

  const removeJob = useCallback((jobId: string) => {
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.filter((j) => j.id !== jobId),
    }));
  }, []);

  const addProject = useCallback(
    (input: {
      title: string;
      tagline: string;
      author: string;
      college: string;
      tags: string[];
      lookingForTeam: boolean;
      category?: string;
      repoUrl?: string;
    }) => {
      const authorUsername = slugifyUsername(
        input.author || "namaste_engineer"
      );
      const project: ProjectItem = {
        id: `proj-${Date.now()}`,
        title: input.title.trim(),
        tagline: input.tagline.trim(),
        author: input.author.trim() || "Community Builder",
        authorUsername,
        college: input.college.trim() || "Namaste Engineer",
        tags: input.tags.length > 0 ? input.tags : ["TypeScript"],
        lookingForTeam: input.lookingForTeam,
        stars: 1,
        comments: 0,
        category: input.category?.trim() || "Community Build",
        repoUrl: input.repoUrl?.trim() || "https://github.com",
        liveUrl: "https://engineers-community.vercel.app",
      };
      setState((prev) => ({
        ...prev,
        projects: [project, ...prev.projects],
      }));
      return project;
    },
    []
  );

  const toggleStarProject = useCallback(
    (projectId: string) => {
      const wasStarred = !!starredProjectIds[projectId];
      setStarredProjectIds((prev) => ({ ...prev, [projectId]: !wasStarred }));
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === projectId
            ? { ...p, stars: Math.max(0, p.stars + (wasStarred ? -1 : 1)) }
            : p
        ),
      }));
    },
    [starredProjectIds]
  );

  const removeProject = useCallback((projectId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId),
    }));
  }, []);

  const addHackathon = useCallback(
    (input: {
      title: string;
      organizer: string;
      status: HackathonItem["status"];
      mode: HackathonItem["mode"];
      prizePool: string;
      dateRange: string;
      location: string;
      tags: string[];
      description: string;
    }) => {
      const hackathon: HackathonItem = {
        id: `hack-${Date.now()}`,
        title: input.title.trim(),
        organizer: input.organizer.trim() || "Namaste Engineer",
        status: input.status,
        mode: input.mode,
        prizePool: input.prizePool.trim() || "Swag & Prizes",
        dateRange: input.dateRange.trim() || "Upcoming",
        location: input.location.trim() || "Online",
        participants: 1,
        tags: input.tags.length > 0 ? input.tags : ["Open Track"],
        description: input.description.trim(),
      };
      setState((prev) => ({
        ...prev,
        hackathons: [hackathon, ...prev.hackathons],
      }));
      return hackathon;
    },
    []
  );

  const registerHackathon = useCallback(
    (hackathonId: string) => {
      if (registeredHackathonIds[hackathonId]) return;
      setRegisteredHackathonIds((prev) => ({ ...prev, [hackathonId]: true }));
      setState((prev) => ({
        ...prev,
        hackathons: prev.hackathons.map((h) =>
          h.id === hackathonId
            ? { ...h, participants: h.participants + 1 }
            : h
        ),
      }));
    },
    [registeredHackathonIds]
  );

  const removeHackathon = useCallback((hackathonId: string) => {
    setState((prev) => ({
      ...prev,
      hackathons: prev.hackathons.filter((h) => h.id !== hackathonId),
    }));
  }, []);

  const addDiscussion = useCallback(
    (input: {
      title: string;
      body: string;
      author: string;
      college: string;
      category: DiscussionItem["category"];
      tags?: string[];
    }) => {
      const item: DiscussionItem = {
        id: `disc-${Date.now()}`,
        title: input.title.trim(),
        body: input.body.trim(),
        author: input.author.trim() || "Community Member",
        authorUsername: slugifyUsername(input.author || "namaste_engineer"),
        college: input.college.trim() || "Namaste Engineer",
        category: input.category,
        tags:
          input.tags && input.tags.length > 0 ? input.tags : [input.category],
        votes: 1,
        replies: 0,
        createdAt: "Just now",
      };
      setState((prev) => ({
        ...prev,
        discussions: [item, ...prev.discussions],
      }));
      return item;
    },
    []
  );

  const toggleUpvoteDiscussion = useCallback(
    (discussionId: string) => {
      const wasUp = !!upvotedDiscussionIds[discussionId];
      setUpvotedDiscussionIds((prev) => ({ ...prev, [discussionId]: !wasUp }));
      setState((prev) => ({
        ...prev,
        discussions: prev.discussions.map((d) =>
          d.id === discussionId
            ? { ...d, votes: Math.max(0, d.votes + (wasUp ? -1 : 1)) }
            : d
        ),
      }));
    },
    [upvotedDiscussionIds]
  );

  const removeDiscussion = useCallback((discussionId: string) => {
    setState((prev) => ({
      ...prev,
      discussions: prev.discussions.filter((d) => d.id !== discussionId),
    }));
  }, []);

  const addAmbassador = useCallback(
    (input: { name: string; college: string; points?: number }) => {
      const ambassador: Ambassador = {
        rank: state.ambassadors.length + 1,
        name: input.name.trim(),
        username: slugifyUsername(input.name),
        college: input.college.trim(),
        points: input.points ?? 100,
        avatarBg:
          AVATAR_GRADIENTS[state.ambassadors.length % AVATAR_GRADIENTS.length],
        avatarText: getInitials(input.name),
      };
      setState((prev) => {
        const next = [...prev.ambassadors, ambassador]
          .sort((a, b) => b.points - a.points)
          .map((a, idx) => ({ ...a, rank: idx + 1 }));
        return { ...prev, ambassadors: next };
      });
      return ambassador;
    },
    [state.ambassadors.length]
  );

  const removeAmbassador = useCallback((username: string) => {
    setState((prev) => {
      const next = prev.ambassadors
        .filter((a) => a.username !== username)
        .sort((a, b) => b.points - a.points)
        .map((a, idx) => ({ ...a, rank: idx + 1 }));
      return { ...prev, ambassadors: next };
    });
  }, []);

  const addTeam = useCallback(
    (input: {
      name: string;
      lead: string;
      college: string;
      needed: string[];
      stack: string[];
      members: string;
    }) => {
      const team: TeamItem = {
        id: `team-${Date.now()}`,
        name: input.name.trim(),
        lead: input.lead.trim() || "Team Lead",
        college: input.college.trim() || "Namaste Engineer",
        needed: input.needed.length > 0 ? input.needed : ["Builder"],
        stack: input.stack.length > 0 ? input.stack : ["TypeScript"],
        members: input.members.trim() || "1 / 4",
      };
      setState((prev) => ({
        ...prev,
        teams: [team, ...prev.teams],
      }));
      return team;
    },
    []
  );

  const removeTeam = useCallback((teamId: string) => {
    setState((prev) => ({
      ...prev,
      teams: prev.teams.filter((t) => t.id !== teamId),
    }));
  }, []);

  const importCommunityState = useCallback((nextState: CommunityState) => {
    setState(nextState);
  }, []);

  const clearAllData = useCallback(() => {
    setState({
      engineers: [],
      jobs: [],
      ambassadors: [],
      projects: [],
      hackathons: [],
      discussions: [],
      teams: [],
    });
    setStarredProjectIds({});
    setAppliedJobIds({});
    setRegisteredHackathonIds({});
    setUpvotedDiscussionIds({});
  }, []);

  const resetSampleData = useCallback(() => {
    setState(INITIAL_COMMUNITY_STATE);
    setStarredProjectIds({});
    setAppliedJobIds({});
    setRegisteredHackathonIds({});
    setUpvotedDiscussionIds({});
  }, []);

  const stats = useMemo(() => {
    const totalApplications = state.jobs.reduce(
      (sum, j) => sum + j.applicants,
      0
    );
    const uniqueCompanies = new Set(state.jobs.map((j) => j.company)).size;
    const hackathonBuilders = state.hackathons.reduce(
      (sum, h) => sum + h.participants,
      0
    );
    return [
      { value: `${state.engineers.length}`, label: "Engineers" },
      { value: `${state.projects.length}`, label: "Projects" },
      { value: `${state.jobs.length}`, label: "Jobs Posted" },
      { value: `${state.teams.length}`, label: "Teams" },
      { value: `${totalApplications}`, label: "Applications" },
      { value: `${state.hackathons.length}`, label: "Hackathons" },
      { value: `${hackathonBuilders}`, label: "Participants" },
      { value: `${state.discussions.length}`, label: "Discussions" },
      { value: `${uniqueCompanies}`, label: "Companies" },
    ];
  }, [state]);

  const value: CommunityContextValue = {
    ...state,
    isHydrated,
    addEngineer,
    updateEngineerXp,
    removeEngineer,
    addJob,
    applyToJob,
    removeJob,
    addProject,
    toggleStarProject,
    removeProject,
    addHackathon,
    registerHackathon,
    removeHackathon,
    addDiscussion,
    toggleUpvoteDiscussion,
    removeDiscussion,
    addAmbassador,
    removeAmbassador,
    addTeam,
    removeTeam,
    importCommunityState,
    clearAllData,
    resetSampleData,
    starredProjectIds,
    appliedJobIds,
    registeredHackathonIds,
    upvotedDiscussionIds,
    stats,
  };

  return (
    <CommunityContext.Provider value={value}>
      {children}
    </CommunityContext.Provider>
  );
}

export function useCommunity() {
  const ctx = useContext(CommunityContext);
  if (!ctx) {
    throw new Error("useCommunity must be used within a CommunityProvider");
  }
  return ctx;
}
