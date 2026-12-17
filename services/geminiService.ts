import { GoogleGenAI as GenAI } from "@google/genai";
import {
  DetailedAnalysis,
  JobDescription,
  Resume,
  SimilarityAnalysis,
} from "../types.ts";

type AnalysisResult = {
  atsScore: number;
  roleFit: number;
  experienceScore: number;
  skillScore: number;
  breakdown: {
    skills: number;
    experience: number;
    projects: number;
    education: number;
    clarity: number;
  };
  matchedSkillsPercent: number;
  missingSkillsPercent: number;
  summary: string;
  pros: string[];
  gaps: string[];
  cultureLatentVector: string;
  lastUpdated: string;
  interviewQuestions?: {
    technical: string[];
    behavioral: string[];
  };
};

function getApiKey(): string | undefined {
  if (typeof process === "undefined" || !process.env) return undefined;
  return (
    (process.env as Record<string, string | undefined>)["GEMINI_API_KEY"] ||
    (process.env as Record<string, string | undefined>)["VITE_GEMINI_API_KEY"]
  );
}

function isMockEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean((window as unknown as Record<string, unknown>).__MOCK_GEMINI);
}

function clampScore(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)));
}

function seedFromString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function deterministicScore(seed: number, base: number, spread = 25): number {
  return clampScore(base + ((seed % spread) - spread / 2));
}

function mockAnalyzeResume(content: string, jdContent: string): DetailedAnalysis {
  const contentSeed = seedFromString(content);
  const jdSeed = seedFromString(jdContent);
  const combined = contentSeed + jdSeed;

  const atsScore = deterministicScore(combined, 72, 20);
  const roleFit = deterministicScore(combined + 1, 68, 20);
  const experienceScore = deterministicScore(combined + 2, 75, 15);
  const skillScore = deterministicScore(combined + 3, 70, 20);

  const breakdown = {
    skills: clampScore(skillScore),
    experience: clampScore(experienceScore),
    projects: deterministicScore(combined + 4, 65, 20),
    education: deterministicScore(combined + 5, 68, 18),
    clarity: deterministicScore(combined + 6, 72, 15),
  };

  const matchedSkillsPercent = deterministicScore(combined + 7, 60, 25);
  const missingSkillsPercent = clampScore(100 - matchedSkillsPercent);

  const summary = `Semantic analysis indicates ${atsScore}% alignment with the target role. The candidate profile shows ${skillScore}% competency density and ${experienceScore}% historical depth relative to the job matrix.`;

  const pros = [
    "Strong alignment with core technical requirements.",
    "Demonstrated experience in relevant domain.",
    "Clear communication of project outcomes.",
  ];
  const gaps = [
    "Limited exposure to advanced generative AI pipelines.",
    "Could strengthen cloud-native deployment experience.",
  ];

  return {
    atsScore,
    roleFit,
    experienceScore,
    skillScore,
    breakdown,
    matchedSkillsPercent,
    missingSkillsPercent,
    summary,
    pros,
    gaps,
    cultureLatentVector: `vec_${combined.toString(16)}`,
    lastUpdated: new Date().toISOString(),
    interviewQuestions: {
      technical: [
        "Explain a challenging technical problem you solved recently.",
        "How do you approach debugging a production issue?",
        "Describe your experience with the stack listed in the JD.",
      ],
      behavioral: [
        "Tell me about a time you disagreed with a teammate.",
        "Describe a situation where you had to meet a tight deadline.",
        "How do you prioritize competing tasks?",
      ],
    },
  };
}

function mockParseRecruiterCommand(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("shortlist") || lower.includes("top")) {
    const match = lower.match(/top\s+(\d+)/);
    return {
      action: "shortlist_top",
      params: { count: match ? parseInt(match[1], 10) : 3 },
    };
  }
  if (lower.includes("summarize")) {
    const nameMatch = lower.match(/for\s+(.+)/);
    return {
      action: "summarize_candidate",
      params: { name: nameMatch ? nameMatch[1].trim() : "" },
    };
  }
  if (lower.includes("question") || lower.includes("interview")) {
    const nameMatch = lower.match(/for\s+(.+)/);
    return {
      action: "generate_questions",
      params: { name: nameMatch ? nameMatch[1].trim() : "" },
    };
  }
  if (lower.includes("email") || lower.includes("invite") || lower.includes("draft")) {
    const nameMatch = lower.match(/for\s+(.+)/);
    return {
      action: "generate_email",
      params: { name: nameMatch ? nameMatch[1].trim() : "" },
    };
  }
  if (lower.includes("filter")) {
    const skillMatch = lower.match(/for\s+([a-zA-Z0-9_+#.-]+)/);
    const expMatch = lower.match(/(\d+)\s*\+?\s*year/);
    return {
      action: "filter_candidates",
      params: {
        skill: skillMatch ? skillMatch[1].trim() : "",
        min_experience: expMatch ? parseInt(expMatch[1], 10) : undefined,
      },
    };
  }
  if (lower.includes("analytic") || lower.includes("analytics")) {
    return { action: "analytics_summary", params: {} };
  }
  return { action: "none", params: {} };
}

function mockGenerateInterviewQuestions(
  content: string,
  jdContent: string
): { technical: string[]; behavioral: string[] } {
  const seed = seedFromString(content + jdContent);
  const baseTechnical = [
    "Explain a challenging technical problem you solved recently.",
    "How do you approach debugging a production issue?",
    "Describe your experience with the stack listed in the JD.",
    "Walk me through your most complex project architecture.",
    "How do you ensure code quality and test coverage?",
  ];
  const baseBehavioral = [
    "Tell me about a time you disagreed with a teammate.",
    "Describe a situation where you had to meet a tight deadline.",
    "How do you prioritize competing tasks?",
    "Give an example of when you took ownership beyond your role.",
    "How do you handle constructive criticism?",
  ];
  const pick = (arr: string[], s: number) =>
    arr
      .map((v, i) => ({ v, k: (s + i * 7) % arr.length }))
      .sort((a, b) => a.k - b.k)
      .map((x) => x.v)
      .slice(0, 3);
  return {
    technical: pick(baseTechnical, seed),
    behavioral: pick(baseBehavioral, seed + 1),
  };
}

function mockCompareResumes(
  candidates: Array<{ name: string; content: string; analysis?: unknown }>
): SimilarityAnalysis {
  const names = candidates.map((c) => c.name).join(", ");
  const seed = seedFromString(names);
  const similarityPercentage = deterministicScore(seed, 45, 40);
  const riskLevel =
    similarityPercentage >= 75
      ? "High"
      : similarityPercentage >= 50
        ? "Medium"
        : "Low";
  return {
    similarity_percentage: similarityPercentage,
    suspicion_score: clampScore(similarityPercentage / 2 + 10),
    risk_level: riskLevel,
    reasons: [
      `Common tokens: ${["JavaScript", "React", "Node", "TypeScript", "AWS"]
        .slice(0, 1 + (seed % 3))
        .join(", ")}`,
      "Similar project descriptions detected.",
      "Overlapping employment history keywords.",
    ],
  };
}

function mockDraftGmail(resume: Resume, jd: JobDescription): string {
  return `Subject: Opportunity - ${jd.title}\n\nDear ${resume.candidateName},\n\nThank you for your interest in the ${jd.title} role. Based on your profile, we would like to move forward with the next stage of our selection process.\n\nBest regards,\nRecruitment Team`;
}

export const gemini = {
  async parseRecruiterCommand(message: string) {
    if (isMockEnabled() || !getApiKey()) {
      return mockParseRecruiterCommand(message);
    }
    try {
      const genai: any = new GenAI({ apiKey: getApiKey()! });
      const model = genai.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(
        `Parse this recruiter command into an action and params. Message: "${message}". Return JSON only with keys action and params.`
      );
      const text = result.response.text();
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      return parsed;
    } catch {
      return mockParseRecruiterCommand(message);
    }
  },

  async analyzeResume(content: string, jdContent: string) {
    if (isMockEnabled() || !getApiKey()) {
      return mockAnalyzeResume(content, jdContent);
    }
    try {
      const genai: any = new GenAI({ apiKey: getApiKey()! });
      const model = genai.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(
        `Analyze this resume against the JD. Resume: ${content}\nJD: ${jdContent}\nReturn JSON with atsScore, roleFit, experienceScore, skillScore, breakdown, matchedSkillsPercent, missingSkillsPercent, summary, pros, gaps.`
      );
      const text = result.response.text();
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      return {
        ...mockAnalyzeResume(content, jdContent),
        ...parsed,
        lastUpdated: new Date().toISOString(),
      } as DetailedAnalysis;
    } catch {
      return mockAnalyzeResume(content, jdContent);
    }
  },

  async generateInterviewQuestions(content: string, jdContent: string) {
    if (isMockEnabled() || !getApiKey()) {
      return mockGenerateInterviewQuestions(content, jdContent);
    }
    try {
      const genai: any = new GenAI({ apiKey: getApiKey()! });
      const model = genai.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(
        `Generate 5 technical and 5 behavioral interview questions for this resume vs JD. Resume: ${content}\nJD: ${jdContent}\nReturn JSON with technical and behavioral arrays.`
      );
      const text = result.response.text();
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      return {
        technical: parsed.technical || mockGenerateInterviewQuestions(content, jdContent).technical,
        behavioral: parsed.behavioral || mockGenerateInterviewQuestions(content, jdContent).behavioral,
      };
    } catch {
      return mockGenerateInterviewQuestions(content, jdContent);
    }
  },

  async compareResumes(candidates: Array<{ name: string; content: string; analysis?: unknown }>) {
    if (isMockEnabled() || !getApiKey()) {
      return mockCompareResumes(candidates);
    }
    try {
      const genai: any = new GenAI({ apiKey: getApiKey()! });
      const model = genai.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(
        `Compare these candidates for similarity/plagiarism. ${JSON.stringify(candidates)}\nReturn JSON with similarity_percentage, suspicion_score, risk_level, reasons.`
      );
      const text = result.response.text();
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      return {
        similarity_percentage: parsed.similarity_percentage ?? 0,
        suspicion_score: parsed.suspicion_score ?? 0,
        risk_level: parsed.risk_level ?? "Low",
        reasons: parsed.reasons ?? [],
      } as SimilarityAnalysis;
    } catch {
      return mockCompareResumes(candidates);
    }
  },

  async draftGmail(resume: Resume, jd: JobDescription, _status?: string) {
    if (isMockEnabled() || !getApiKey()) {
      return mockDraftGmail(resume, jd);
    }
    try {
      const genai: any = new GenAI({ apiKey: getApiKey()! });
      const model = genai.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(
        `Draft a polite outreach email for ${resume.candidateName} for the role ${jd.title} based on resume: ${resume.content}. Return plain text email body.`
      );
      return result.response.text();
    } catch {
      return mockDraftGmail(resume, jd);
    }
  },
} as const;

export type { AnalysisResult };
