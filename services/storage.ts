import { Resume, JobDescription, User, UserRole } from "../types.ts";

const KEYS = {
  RESUMES: "topres_resumes",
  JD: "topres_jd",
  USERS: "topres_users",
  CURRENT_USER: "topres_current_user",
};

const DEFAULT_JD: JobDescription = {
  title: "Senior Product Engineer",
  content: "Join our core team to build the future of HR. We need a high-end engineer with expertise in React, TypeScript, and Generative AI pipelines. 5+ years experience required.",
};

const SEEDED_USERS: User[] = [
  { id: "1", username: "admin", role: UserRole.MASTER_RECRUITER, password: "admin123" },
  { id: "2", username: "recruiter", role: UserRole.RECRUITER, password: "recruiter123" },
  { id: "3", username: "candidate", role: UserRole.CANDIDATE, password: "candidate123" },
];

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export const storage = {
  getResumes: (): Resume[] => getItem<Resume[]>(KEYS.RESUMES, []),
  saveResumes: (resumes: Resume[]): void => setItem(KEYS.RESUMES, resumes),
  getJD: (): JobDescription => {
    const jd = getItem<JobDescription | null>(KEYS.JD, null);
    return jd ?? DEFAULT_JD;
  },
  saveJD: (jd: JobDescription): void => setItem(KEYS.JD, jd),
  getUsers: (): User[] => getItem<User[]>(KEYS.USERS, SEEDED_USERS),
  saveUsers: (users: User[]): void => setItem(KEYS.USERS, users),
  getCurrentUser: (): User | null => getItem<User | null>(KEYS.CURRENT_USER, null),
  setCurrentUser: (user: User | null): void => setItem(KEYS.CURRENT_USER, user),
};
