"use client";

import { useState } from "react";

type Block = {
  time: string;
  label: string;
};

const demoPlan: Block[] = [
  { time: "7:30 – 8:00 AM", label: "Morning routine & breakfast" },
  { time: "8:00 – 9:30 AM", label: "Study for FIN 520 exam" },
  { time: "10:30 – 11:45 AM", label: "Class: Corporate Finance" },
  { time: "1:00 – 2:00 PM", label: "Gym / workout" },
  { time: "3:00 – 4:30 PM", label: "Work on assignment due Friday" },
  { time: "7:00 – 9:00 PM", label: "Review notes + light studying" },
];

export default function Home() {
  const [plan, setPlan] = useState<Block[]>([]);

  const handleGeneratePlan = () => {
    // For now we just use a demo plan.
    // Later this is where we'll call the AI backend.
    setPlan(demoPlan);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          AI Day Planner
        </h1>
        <p className="text-slate-300 mb-6">
          An AI-powered calendar that plans your day for classes, studying, and self-improvement.
        </p>

        <div className="space-y-4 mb-6">
          <button className="w-full py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 font-medium">
            Connect Google Calendar
          </button>

          <button className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 font-medium">
            Import Assignments (Canvas)
          </button>

          <button
            onClick={handleGeneratePlan}
            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-semibold mt-2"
          >
            Generate My Plan for Today
          </button>
        </div>

        {plan.length > 0 && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 space-y-3">
            <h2 className="text-lg font-semibold mb-1">Today&apos;s Plan</h2>
            <ul className="space-y-2 text-sm md:text-base">
              {plan.map((block, idx) => (
                <li
                  key={idx}
                  className="flex items-start justify-between gap-3 bg-slate-900/60 rounded-lg px-3 py-2"
                >
                  <span className="text-slate-400 whitespace-nowrap">
                    {block.time}
                  </span>
                  <span className="text-slate-100 flex-1 text-right">
                    {block.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-xs text-slate-500 mt-6">
          This is just a demo. Soon, these buttons will connect to your real
          calendar and assignments, and an AI agent will build this plan for
          you automatically.
        </p>
      </div>
    </main>
  );
}
