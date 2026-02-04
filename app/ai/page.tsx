"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Bot, Send, Sparkles, Loader2, ArrowRight } from "lucide-react";
import { askAI } from "../actions/askAI";
import { saveNoteFromAI } from "../actions/saveNoteFromAI";
import { useRouter } from "next/navigation";

export default function AIPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  async function handleAsk() {
    setLoading(true);
    setAnswer("");
    const result = await askAI(question);
    setAnswer(result);
    setLoading(false);
  }

  async function handleSaveLikeNote() {
    if (!question || !answer) return;
    setSaving(true);
    await saveNoteFromAI(question, answer);
    setSaving(false);
    router.push("/notes");
  }

  if (!mounted) return null;

  return (
    <main className="max-w-4xl mx-auto p-6 min-h-[85vh] flex flex-col justify-center">
      <div className="bg-white rounded-[2rem] shadow-xl shadow-purple-500/5 border border-purple-100 overflow-hidden">

        {/* Header */}
        <div className="bg-purple-50/50 p-8 border-b border-purple-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white p-3 rounded-2xl shadow-sm">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-stone-800">AI Dev Partner</h1>
              <p className="text-stone-500 text-sm">Powered by Groq Llama 3</p>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Question Input */}
          <div className="relative group">
            <textarea
              className="w-full p-6 bg-stone-50 border border-stone-100 rounded-3xl focus:ring-4 focus:ring-purple-100 focus:border-purple-300 resize-none text-stone-800 placeholder-stone-400 text-lg transition-all shadow-inner outline-none"
              placeholder="Ask a coding question (e.g., 'Explain React Server Components')..."
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <div className="absolute bottom-4 right-4">
              <button
                onClick={handleAsk}
                disabled={loading || !question.trim()}
                className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 text-white rounded-xl font-medium shadow-lg shadow-purple-500/30 hover:bg-purple-700 hover:shadow-purple-500/40 disabled:opacity-50 disabled:shadow-none transition-all transform active:scale-95"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>Ask AI</span>
              </button>
            </div>
          </div>

          {/* AI Response Area */}
          {answer && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-4 px-2">
                <h2 className="text-stone-400 text-sm font-bold uppercase tracking-widest">
                  Response
                </h2>
                <button
                  onClick={handleSaveLikeNote}
                  disabled={saving}
                  className="text-xs bg-stone-100 text-stone-600 hover:bg-stone-200 px-3 py-1.5 rounded-full font-medium transition-colors flex items-center gap-1.5"
                >
                  {saving ? (
                    "Saving..."
                  ) : (
                    <>
                      Save as Note <ArrowRight className="w-3 h-3" />
                    </>
                  )}
                </button>
              </div>

              <div className="bg-stone-50 rounded-3xl p-8 border border-stone-100 prose prose-stone prose-lg max-w-none prose-headings:font-bold prose-h2:text-1xl prose-p:leading-relaxed prose-code:text-purple-600 prose-code:bg-purple-50 prose-code:rounded-md prose-code:px-1 prose-pre:bg-stone-900 prose-pre:shadow-lg prose-pre:rounded-2xl">
                <ReactMarkdown>{answer}</ReactMarkdown>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
