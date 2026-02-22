"use client"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 selection:bg-indigo-500 selection:text-white flex flex-col items-center justify-center relative overflow-hidden">

      {/* Background Gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 text-center space-y-8 p-10 bg-white/60 dark:bg-slate-800/60 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20">

        <div className="space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl mb-4">
            <svg className="w-10 h-10 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            EventXperience
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Discover, book, and manage world-class events seamlessly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 border-t border-slate-200/50 dark:border-slate-700/50">
          <button
            onClick={() => router.push("/login")}
            className="group relative flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 bg-indigo-600 hover:bg-indigo-500 hover:shadow-indigo-500/25 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
          >
            Sign In
          </button>

          <button
            onClick={() => router.push("/signup")}
            className="group relative flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-900 dark:text-white shadow-sm transition-all duration-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
          >
            Create Account
          </button>
        </div>

        <div className="pt-8">
          <button
            onClick={() => router.push("/admin-login")}
            className="text-xs font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors uppercase tracking-wider"
          >
            Admin Portal →
          </button>
        </div>
      </div>
    </div >
  )
}