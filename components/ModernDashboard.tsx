import { useNavigate } from "react-router-dom";
import {
  Zap,
  Shield,
  BarChart3,
  Rocket,
} from "lucide-react";
import { Card, Button } from "./UI.tsx";

export default function ModernDashboard() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Zap,
      title: "Neural Ingest",
      desc: "Upload and process resumes through the multi-stage semantic pipeline.",
    },
    {
      icon: BarChart3,
      title: "ATS Ranking",
      desc: "Auto-rank candidates against your job matrix with detailed score breakdowns.",
    },
    {
      icon: Shield,
      title: "Plagiarism Audit",
      desc: "Detect similarity conflicts across candidate clusters with risk scoring.",
    },
    {
      icon: Rocket,
      title: "Outreach Matrix",
      desc: "Draft personalized outreach emails for shortlisted candidates instantly.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-indigo-100/30">
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
              <Zap className="w-7 h-7 text-indigo-600" />
              <span className="text-2xl font-black text-gray-900 tracking-tighter">TopRes AI</span>
            </div>
            <div className="flex items-center gap-6">
              <Button
                variant="outline"
                onClick={() => navigate("/login")}
                className="h-12 px-8 text-xs"
              >
                Sign In
              </Button>
              <Button onClick={() => navigate("/gateway")} className="h-12 px-10 text-xs">
                Enter Matrix
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-indigo-50/40 blur-[80px] -z-10" />
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-8xl font-black text-gray-900 tracking-tighter mb-6">
            Neural Resume<span className="text-indigo-600"> Ranker</span>
          </h1>
          <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
            AI-powered recruitment platform. Ingest, analyze, rank, and shortlist
            candidates through a multi-stage semantic pipeline.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              onClick={() => navigate("/login")}
              className="h-16 px-14 text-base shadow-xl"
            >
              Get Started
            </Button>
            <Button variant="outline" onClick={() => navigate("/gateway")} className="h-16 px-14 text-base">
              Explore Demo
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter mb-4">
              Capabilities
            </h2>
            <p className="text-gray-600 text-lg">
              Everything your recruitment matrix needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <Card
                key={i}
                className="p-8 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-indigo-50 rounded-[24px] flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <f.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-indigo-600 rounded-[48px] p-12 lg:p-20 text-white shadow-2xl overflow-hidden relative">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/20 rounded-full blur-[60px]" />
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-black mb-6">Ready to build your matrix?</h2>
              <p className="text-indigo-100 text-lg mb-10 max-w-lg">
                Sign in to start ingesting candidates and running neural analysis.
              </p>
              <Button onClick={() => navigate("/login")} className="h-16 px-14 text-base shadow-xl">
                Enter the Matrix
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 bg-gray-50 py-12 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-indigo-600" />
            <span className="text-xl font-black text-gray-900 tracking-tighter">TopRes AI</span>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            Neural Recruitment Matrix &bull; Built for modern hiring teams
          </p>
          <div className="flex items-center gap-6">
            <Button variant="outline" onClick={() => navigate("/login")} className="h-10 px-6 text-xs">
              Sign In
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
