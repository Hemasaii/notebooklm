import React from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  const handleCTA = (): void => {
  console.log("Navigating to /aitree");
  router.push("/aitree").catch((err) => {
    console.error("Routing failed:", err);
  });
};
  return (
    <div className="min-h-screen bg-background text-foreground p-8 font-sans">
      <header className="text-center bg-gradient-to-r from-neutral-900 to-neutral-800 p-8 rounded-xl">
        <h1 className="text-4xl font-bold mb-2">NotebookLM Local</h1>
        <p className="text-lg text-gray-400">
          AI-Powered PDF Structuring & Exploration — Locally Yours
        </p>
        <button
          onClick={handleCTA}
          className="mt-4 px-6 py-2 bg-teal-500 text-white rounded hover:bg-teal-600"
        >
          Get Started
        </button>
      </header>

      <section className="mt-12 grid gap-6 grid-cols-1 md:grid-cols-2">
        {[
          {
            title: "🔒 Local-First Architecture",
            description: "Your data stays with you. No cloud dependency, full privacy.",
          },
          {
            title: "🧠 AI-Powered Structuring",
            description: "Automatically organize and summarize PDFs for faster insights.",
          },
          {
            title: "📄 Seamless PDF Exploration",
            description: "Search, annotate, and navigate documents with intuitive tools.",
          },
          {
            title: "⚡ Google-Free Alternative",
            description: "All the power of NotebookLM, without the cloud or compromise.",
          },
        ].map((feature, index) => (
          <div key={index} className="bg-neutral-900 p-6 rounded-xl shadow-md">
            <h3 className="text-teal-400 font-semibold mb-2">{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </section>

      <footer className="mt-16 text-center text-sm text-gray-500 border-t border-neutral-800 pt-4">
        &copy; 2025 NotebookLM Local. Built for privacy, powered by intelligence.
      </footer>
    </div>
  );
}