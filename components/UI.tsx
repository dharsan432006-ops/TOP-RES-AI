import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
} from "recharts";
import { Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { clsx } from "clsx";
import type { ReactNode } from "react";
import type { Resume } from "../types.ts";

function cn(...classes: (string | boolean | undefined | null)[]) {
  return clsx(...classes);
}

/* ---------------------------------------------------------------- CARD */
interface CardProps {
  className?: string;
  onClick?: (e: any) => void;
  children: ReactNode;
}
export function Card({ className, onClick, children }: CardProps) {
  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={cn(
        "rounded-[40px] bg-white border border-gray-100 shadow-sm p-6 transition-all",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- BUTTON */
type ButtonVariant = "primary" | "secondary" | "outline" | "gold";
interface ButtonProps {
  variant?: ButtonVariant;
  isLoading?: boolean;
  className?: string;
  disabled?: boolean;
  children: ReactNode;
  onClick?: (e: any) => void;
}
export function Button({
  variant = "primary",
  isLoading = false,
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none rounded-full";
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-95",
    secondary:
      "bg-white text-indigo-600 border border-indigo-100 shadow-lg shadow-indigo-100 hover:bg-indigo-50 active:scale-95",
    outline:
      "bg-white text-gray-600 border border-gray-100 shadow-sm hover:bg-gray-50 active:scale-95",
    gold: "bg-amber-600 text-white shadow-lg shadow-amber-200 hover:bg-amber-700 active:scale-95",
  };
  return (
    <button
      disabled={disabled || isLoading}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Processing...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

/* ---------------------------------------------------------------- PROGRESS BAR */
interface ProgressBarProps {
  value: number;
  label: string;
}
export function ProgressBar({ value, label }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className="space-y-2">
      <div className="flex justify-between mb-1">
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
          {label}
        </span>
        <span className="text-[10px] font-black text-indigo-600">{clamped}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
        <div
          className="bg-indigo-600 h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- BADGE */
type BadgeVariant = "danger" | "info" | "warning" | "success";
interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}
export function Badge({ variant = "info", className, children }: BadgeProps) {
  const variants: Record<BadgeVariant, string> = {
    danger: "bg-rose-50 text-rose-600 border border-rose-100",
    info: "bg-indigo-50 text-indigo-600 border border-indigo-100",
    warning: "bg-amber-50 text-amber-600 border border-amber-100",
    success: "bg-emerald-50 text-emerald-600 border border-emerald-100",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[9px] font-black uppercase tracking-widest border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- LOADING SPINNER */
interface LoadingSpinnerProps {
  className?: string;
}
export function LoadingSpinner({ className }: LoadingSpinnerProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
      <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest">
        Processing Neural Buffer...
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------- ERROR BANNER */
interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}
export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="bg-rose-50 border border-rose-100 rounded-[32px] p-6 space-y-4">
      <div className="flex items-start gap-4">
        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-rose-900">{message}</p>
        </div>
      </div>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="w-fit text-xs px-6 py-2.5">
          <RefreshCw className="w-3 h-3 mr-1" /> Retry
        </Button>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- RANKING CHART */
interface RankingChartData {
  name: string;
  score: number;
}
interface RankingChartProps {
  data: RankingChartData[];
}
export function RankingChart({ data }: RankingChartProps) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 10 }} />
          <YAxis tick={{ fontSize: 10 }} domain={[0, 100]} />
          <Tooltip />
          <Bar dataKey="score" fill="#6366F1" radius={[4, 4, 0, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ---------------------------------------------------------------- CANDIDATE CHARTS */
interface BreakdownScores {
  skills: number;
  experience: number;
  projects: number;
  education: number;
  clarity: number;
}
interface CandidateChartsProps {
  matched: number;
  missing: number;
  breakdownScores: BreakdownScores;
}
const COLORS = [
  "#6366F1",
  "#8B5CF6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
];
export function CandidateCharts({
  matched,
  missing,
  breakdownScores,
}: CandidateChartsProps) {
  const pieData = [
    { name: "Matched", value: matched },
    { name: "Missing", value: missing },
  ];
  const breakdownData = Object.entries(breakdownScores).map(
    ([key, value], _i) => ({ name: key, value })
  );
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
          ATS Match Distribution
        </h4>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#888"
                label
              >
                {pieData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
          Breakdown Scores
        </h4>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsBarChart
              data={breakdownData}
              margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="value" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </RechartsBarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- INTERVIEW KIT */
interface InterviewKitProps {
  questions: {
    technical: string[];
    behavioral: string[];
  };
}
export function InterviewKit({ questions }: InterviewKitProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h4 className="text-sm font-black text-indigo-600 uppercase tracking-[0.3em] flex items-center gap-3">
          Technical Questions
        </h4>
        <ul className="space-y-4">
          {questions.technical.map((q, i) => (
            <li key={i} className="p-5 bg-indigo-50 rounded-[28px] border border-indigo-100 text-sm text-gray-800">
              {i + 1}. {q}
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-4">
        <h4 className="text-sm font-black text-rose-600 uppercase tracking-[0.3em] flex items-center gap-3">
          Behavioral Questions
        </h4>
        <ul className="space-y-4">
          {questions.behavioral.map((q, i) => (
            <li key={i} className="p-5 bg-rose-50 rounded-[28px] border border-rose-100 text-sm text-gray-800">
              {i + 1}. {q}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- PLAGIARISM CONFLICT ZONE */
interface PlagiarismConflictZoneProps {
  key?: string | number;
  score: number;
  reasons: string[];
  candidates: string[];
  threshold: number;
}
export function PlagiarismConflictZone({
  score,
  reasons,
  candidates,
  threshold,
}: PlagiarismConflictZoneProps) {
  const isAbove = score >= threshold;
  return (
    <div className="p-7 rounded-[40px] border border-rose-200 bg-rose-50/50 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-sm font-black text-rose-700 uppercase tracking-widest flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> Flagged Conflict
          </h4>
          <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">
            Candidates: {candidates.join(", ")}
          </p>
        </div>
        <Badge variant="danger">{score.toFixed(1)}%</Badge>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            isAbove ? "bg-rose-600" : "bg-emerald-600"
          }`}
          style={{ width: `${Math.min(100, score)}%` }}
        />
      </div>
      <div className="mt-4 space-y-2">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
          Matching Reasons
        </p>
        <ul className="space-y-1 text-xs text-gray-700">
          {reasons.map((r, i) => (
            <li key={i} className="flex items-start gap-2 p-2 bg-white rounded-xl border border-gray-100">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0 mt-1" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-[10px] font-bold uppercase tracking-widest">
        {isAbove
          ? `Above threshold (${threshold}%) — Review required`
          : `Below threshold (${threshold}%) — No action needed`}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- SIMILARITY THRESHOLD SLIDER */
interface SimilarityThresholdSliderProps {
  value: number;
  onChange: (value: number) => void;
}
export function SimilarityThresholdSlider({
  value,
  onChange,
}: SimilarityThresholdSliderProps) {
  return (
    <div className="w-64 space-y-3">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
        <span>Threshold</span>
        <span>{value}%</span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        step="5"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
      />
    </div>
  );
}

/* ---------------------------------------------------------------- RANKING TABLE */
interface RankingTableProps {
  resumes: Resume[];
  onShortlist: (id: string, eligible: boolean) => void;
  onPreview: (r: Resume) => void;
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  similarityThreshold: number;
}
export function RankingTable({
  resumes,
  onShortlist,
  onPreview,
  selectedIds,
}: RankingTableProps) {
  if (resumes.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-xl font-black text-gray-400 tracking-tight">
          No candidates to rank.
        </p>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto border border-gray-100 rounded-[32px] shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Candidate
            </th>
            <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              ATS Score
            </th>
            <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Role Fit
            </th>
            <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Skill Score
            </th>
            <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Status
            </th>
            <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {resumes.map((r) => {
            const ats = r.analysis?.atsScore ?? 0;
            const roleFit = r.analysis?.roleFit ?? 0;
            const skill = r.analysis?.skillScore ?? 0;
            const isSelected = selectedIds.includes(r.id);
            return (
              <tr
                key={r.id}
                className={`transition-all hover:bg-gray-50 ${
                  isSelected ? "bg-indigo-50 ring-1 ring-indigo-200" : ""
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4 cursor-pointer" onClick={() => onPreview(r)}>
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                      {r.candidateName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{r.candidateName}</p>
                      <p className="text-[10px] text-gray-500">{r.id.toUpperCase()}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <ProgressBar value={ats} label="ATS" />
                </td>
                <td className="px-6 py-4">
                  <ProgressBar value={roleFit} label="Fit" />
                </td>
                <td className="px-6 py-4">
                  <ProgressBar value={skill} label="Skill" />
                </td>
                <td className="px-6 py-4">
                  <Badge
                    variant={
                      r.status === "Eligible"
                        ? "success"
                        : r.status === "Ineligible"
                          ? "danger"
                          : "info"
                    }
                  >
                    {r.status}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        onShortlist(r.id, r.status === "Eligible");
                      }}
                      className="px-3 py-2 text-[9px]"
                    >
                      {r.status === "Eligible" ? "Shortlisted" : "Shortlist"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPreview(r);
                      }}
                      className="px-3 py-2 text-[9px]"
                    >
                      Preview
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
