"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Signup() {
    const router = useRouter()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const handleSignup = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            // STEP 1 — Register
            const registerRes = await fetch(
                "http://127.0.0.1:8000/api/events/register/",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, email, password }),
                }
            )

            if (!registerRes.ok) {
                const errorData = await registerRes.json()
                setError(errorData.detail || "Signup failed. Please try again.")
                return
            }

            // STEP 2 — Auto Login
            const loginRes = await fetch(
                "http://127.0.0.1:8000/api/events/login/",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password }),
                }
            )

            const loginData = await loginRes.json()

            if (loginRes.ok) {
                localStorage.setItem("token", loginData.access)
                alert("Account created & logged in!")
                router.push("/events")
            } else {
                setError(loginData.detail || "Login after signup failed. Please try again.")
            }
        } catch (err) {
            setError("An unexpected error occurred. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 selection:bg-indigo-500 selection:text-white flex flex-col items-center justify-center relative overflow-hidden py-10 px-4">

            {/* Background Gradients */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

            <div className="relative z-10 w-full max-w-md bg-white/70 dark:bg-slate-800/70 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-indigo-500/10 border border-white/20 p-8 sm:p-10">
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
                        Create Account
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Join us to start booking incredible experiences
                    </p>
                </div>

                <form onSubmit={handleSignup} className="space-y-6">
                    <div className="space-y-5">
                        <div className="group relative">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 transition-colors group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400">
                                Username
                            </label>
                            <input
                                type="text"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="block w-full rounded-xl border-0 py-3.5 px-4 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:focus:ring-indigo-500 sm:text-sm sm:leading-6 dark:bg-slate-900/50 transition-all duration-200"
                                placeholder="Choose a username"
                            />
                        </div>

                        <div className="group relative">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 transition-colors group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400">
                                Email Address
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="block w-full rounded-xl border-0 py-3.5 px-4 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:focus:ring-indigo-500 sm:text-sm sm:leading-6 dark:bg-slate-900/50 transition-all duration-200"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div className="group relative">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 transition-colors group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400">
                                Password
                            </label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="block w-full rounded-xl border-0 py-3.5 px-4 text-slate-900 dark:text-white shadow-sm ring-1 ring-inset ring-slate-300 dark:ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:focus:ring-indigo-500 sm:text-sm sm:leading-6 dark:bg-slate-900/50 transition-all duration-200"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="p-4 rounded-xl text-sm font-medium flex items-center justify-center transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 bg-red-50 text-red-800 ring-1 ring-red-200 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20">
                            {error}
                        </div>
                    )}

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`group relative flex w-full justify-center items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 ${isLoading
                                    ? "bg-indigo-400 cursor-not-allowed"
                                    : "bg-indigo-600 hover:bg-indigo-500 hover:shadow-indigo-500/25 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98]"
                                }`}
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Creating Account...
                                </>
                            ) : (
                                "Create Account & Login"
                            )}
                        </button>
                    </div>
                </form>

                <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    Already have an account?{" "}
                    <button
                        onClick={() => router.push("/login")}
                        className="font-semibold leading-6 text-indigo-600 hover:text-indigo-500 transition-colors"
                    >
                        Sign in
                    </button>
                </p>
                <p className="mt-4 text-center text-xs text-slate-400">
                    <button
                        onClick={() => router.push("/")}
                        className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                    >
                        ← Back to Home
                    </button>
                </p>
            </div>
        </div>
    )
}