"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const router = useRouter()

    const handleLogin = async (e) => {
        e.preventDefault()

        const res = await fetch("http://127.0.0.1:8000/api/events/admin-login/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        })

        const data = await res.json()

        if (res.ok) {
            localStorage.setItem("token", data.access)
            router.push("/admin")
        } else {
            alert("Invalid admin credentials")
        }
    }

    return (
        <div className="min-h-screen bg-slate-900 selection:bg-indigo-500 selection:text-white flex flex-col items-center justify-center relative overflow-hidden py-10 px-4">

            {/* Background Gradients - Red/Orange theme for Admin */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-red-500/30 rounded-full mix-blend-screen filter blur-[100px] opacity-70 animate-pulse"></div>
            <div className="absolute bottom-0 -right-4 w-72 h-72 bg-orange-500/30 rounded-full mix-blend-screen filter blur-[100px] opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>

            <div className="relative z-10 w-full max-w-md bg-slate-800/80 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-red-500/10 border border-slate-700 p-8 sm:p-10">
                <div className="mb-8 text-center flex flex-col items-center">
                    <div className="w-12 h-12 bg-red-500/20 text-red-500 rounded-2xl flex items-center justify-center mb-4 border border-red-500/30">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">
                        Admin Access
                    </h2>
                    <p className="text-sm text-slate-400">
                        Restricted area. Authorized personnel only.
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-5">
                        <div className="group relative">
                            <label className="block text-sm font-medium text-slate-300 mb-2 transition-colors group-focus-within:text-red-400">
                                Administrator ID
                            </label>
                            <input
                                type="text"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="block w-full rounded-xl border-0 py-3.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 bg-slate-900/50 transition-all duration-200 placeholder:text-slate-600"
                                placeholder="Admin username"
                            />
                        </div>

                        <div className="group relative">
                            <label className="block text-sm font-medium text-slate-300 mb-2 transition-colors group-focus-within:text-red-400">
                                Security Key
                            </label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="block w-full rounded-xl border-0 py-3.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 bg-slate-900/50 transition-all duration-200 placeholder:text-slate-600"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            className="group relative flex w-full justify-center items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 bg-red-600 hover:bg-red-500 hover:shadow-red-500/25 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 active:scale-[0.98]"
                        >
                            Authenticate to System
                        </button>
                    </div>
                </form>

                <p className="mt-8 text-center text-xs text-slate-500">
                    <button
                        onClick={() => router.push("/")}
                        className="hover:text-slate-300 transition-colors"
                    >
                        ← Return to Public Site
                    </button>
                </p>
            </div>
        </div>
    )
}