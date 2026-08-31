import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  ChartNoAxesCombined,
  MessageCircle,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from 'lucide-react';

import { Logo, Button } from '../components/UI';

export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#070b16] text-white">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Logo />

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="btn-secondary"
          >
            Login
          </Link>

          <Link
            to="/onboarding"
            className="btn-primary"
          >
            Get Started
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 lg:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1.5 text-xs text-indigo-300">
            <Sparkles size={14} />
            AI-powered learning intelligence
          </div>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Your goal. Your skills.{' '}
            <span className="text-indigo-400">
              Your learning path.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            AI analyzes what you already know, identifies your
            skill gaps, and builds a personalized roadmap that
            adapts as you learn.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/onboarding"
              className="btn-primary px-6 py-3"
            >
              Build My Learning Path
              <ArrowRight size={17} />
            </Link>

            <a
              href="#how"
              className="btn-secondary px-6 py-3"
            >
              How it works
            </a>
          </div>
        </div>

        {/* How It Works */}
        <div
          className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4"
          id="how"
        >
          {[
            ['01', 'Tell us your goal', Target],
            ['02', 'Analyze your skills', BrainCircuit],
            ['03', 'Generate roadmap', Route],
            ['04', 'Learn → Track → Adapt', Workflow],
          ].map(([n, t, I]) => (
            <div
              className="card p-5"
              key={n}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-indigo-300">
                  {n}
                </span>

                <I
                  size={20}
                  className="text-indigo-300"
                />
              </div>

              <div className="mt-8 font-semibold">
                {t}
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['AI Skill Gap Analysis', BrainCircuit],
            ['Personalized Roadmaps', Route],
            ['Next Best Action', Target],
            ['Adaptive Learning', Workflow],
            ['Progress Tracking', ChartNoAxesCombined],
            ['AI Learning Assistant', MessageCircle],
          ].map(([t, I]) => (
            <div
              className="card flex items-start gap-4 p-5"
              key={t}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-500/15 text-indigo-300">
                <I size={19} />
              </div>

              <div>
                <div className="font-semibold">
                  {t}
                </div>

                <div className="mt-1 text-sm muted">
                  Built around the learner, not a generic course
                  list.
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Privacy Note */}
        <div className="mt-12 flex items-center justify-center gap-2 text-xs muted">
          <ShieldCheck size={14} />
          Your learning profile stays in your app
        </div>
      </section>
    </div>
  );
}