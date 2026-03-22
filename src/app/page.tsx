"use client";

import { useState } from "react";

const CHANNELS = ["Landing Page", "Email Campaign", "Paid Ad", "Product Page", "Checkout Flow"];

export default function ABTestHypothesisPage() {
  const [form, setForm] = useState({
    pageChannel: CHANNELS[0],
    currentMetrics: "",
    problemSolved: "",
    trafficVolume: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.problemSolved) {
      setError("Please fill in the problem being solved.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent mb-2">
            A/B Test Hypothesis Generator
          </h1>
          <p className="text-gray-400">Generate 5 data-driven A/B test hypotheses with experimental designs</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Test Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Page/Channel</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
                value={form.pageChannel}
                onChange={(e) => setForm({ ...form, pageChannel: e.target.value })}
              >
                {CHANNELS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Current Metrics</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 resize-none"
                rows={2}
                placeholder="e.g., Current conversion rate: 3.2%, bounce rate: 58%, avg time on page: 45s..."
                value={form.currentMetrics}
                onChange={(e) => setForm({ ...form, currentMetrics: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Problem Being Solved *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 resize-none"
                rows={3}
                placeholder="e.g., Users are abandoning at the pricing page; too many options causing decision paralysis..."
                value={form.problemSolved}
                onChange={(e) => setForm({ ...form, problemSolved: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Traffic Volume</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                placeholder="e.g., 50,000 visitors/month"
                value={form.trafficVolume}
                onChange={(e) => setForm({ ...form, trafficVolume: e.target.value })}
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Hypotheses"}
            </button>
          </div>

          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated Hypotheses</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your generated hypotheses will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
