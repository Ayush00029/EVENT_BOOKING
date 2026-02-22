"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminPage() {
    const router = useRouter()
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [date, setDate] = useState("")
    const [location, setLocation] = useState("")
    const [price, setPrice] = useState("")
    const [seats, setSeats] = useState("")
    const [message, setMessage] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleCreate = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setMessage("")
        const token = localStorage.getItem("token")

        if (!token) {
            setMessage("❌ Admin authentication missing. Please log in again.")
            setIsLoading(false)
            return
        }

        try {
            const res = await fetch("http://127.0.0.1:8000/api/events/create/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    title,
                    description,
                    date,
                    location,
                    price,
                    total_seats: seats,
                    available_seats: seats
                })
            })

            const errData = await res.text()

            if (res.status === 201) {
                setMessage("✨ Event Published Successfully")
                setTitle("")
                setDescription("")
                setDate("")
                setLocation("")
                setPrice("")
                setSeats("")
            } else if (res.status === 403) {
                setMessage("❌ Access Denied: Administrator privileges required")
            } else if (res.status === 401) {
                setMessage("❌ Session expired. Please return to login.")
            } else {
                setMessage(`❌ Validation Error: ${errData}`)
            }
        } catch (error) {
            setMessage(`❌ Network Error: Failed to reach server`)
        } finally {
            setIsLoading(false)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("token")
        router.push("/admin-login")
    }

    return (
        <div className="min-h-screen bg-slate-900 selection:bg-indigo-500 selection:text-white">
            {/* Navigation Bar */}
            <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 transition-all">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white">AdminPortal</span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-800"
                        >
                            Sign out →
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content Dashboard */}
            <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto flex flex-col items-center relative z-10">

                {/* Background Gradients - Red/Orange theme for Admin */}
                <div className="fixed top-1/4 -left-32 w-96 h-96 bg-red-500/20 rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-pulse pointer-events-none"></div>
                <div className="fixed bottom-1/4 -right-32 w-96 h-96 bg-orange-500/20 rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>


                {/* Header Section */}
                <div className="w-full text-center space-y-4 mb-12 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                        Create New Event
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        Design and publish a new experience for your users. The event will instantly be visible on the public booking page.
                    </p>
                </div>

                {/* Dynamic Interactive Form */}
                <div className="w-full bg-slate-800/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-slate-700 overflow-hidden relative z-10">
                    <form onSubmit={handleCreate} className="p-8 sm:p-10 space-y-8">

                        {/* Grid Layout for Inputs */}
                        <div className="grid grid-cols-1 gap-y-8 gap-x-6 sm:grid-cols-2">

                            {/* Event Title - Full Width */}
                            <div className="sm:col-span-2 group">
                                <label className="block text-sm font-medium text-slate-300 mb-2 transition-colors group-focus-within:text-red-400">
                                    Event Title
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="block w-full rounded-xl border-0 py-3.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 bg-slate-900/50 transition-all duration-200"
                                    placeholder="e.g. Summer Music Festival 2026"
                                />
                            </div>

                            {/* Date & Time */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-300 mb-2 transition-colors group-focus-within:text-red-400">
                                    Date & Time
                                </label>
                                <input
                                    type="datetime-local"
                                    required
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="block w-full rounded-xl border-0 py-3.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 bg-slate-900/50 transition-all duration-200 [color-scheme:dark]"
                                />
                            </div>

                            {/* Location */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-300 mb-2 transition-colors group-focus-within:text-red-400">
                                    Venue Location
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="block w-full rounded-xl border-0 py-3.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 bg-slate-900/50 transition-all duration-200"
                                    placeholder="Stadium, City Hall, etc."
                                />
                            </div>

                            {/* Pricing */}
                            <div className="group relative">
                                <label className="block text-sm font-medium text-slate-300 mb-2 transition-colors group-focus-within:text-red-400">
                                    Ticket Price (₹)
                                </label>
                                <div className="pointer-events-none absolute inset-y-0 left-0 top-7 flex items-center pl-4">
                                    <span className="text-slate-500 sm:text-sm">₹</span>
                                </div>
                                <input
                                    type="number"
                                    required
                                    min="0"
                                    step="0.01"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="block w-full rounded-xl border-0 py-3.5 pl-9 pr-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 bg-slate-900/50 transition-all duration-200"
                                    placeholder="0.00"
                                />
                            </div>

                            {/* Capacity */}
                            <div className="group">
                                <label className="block text-sm font-medium text-slate-300 mb-2 transition-colors group-focus-within:text-red-400">
                                    Maximum Capacity
                                </label>
                                <input
                                    type="number"
                                    required
                                    min="1"
                                    value={seats}
                                    onChange={(e) => setSeats(e.target.value)}
                                    className="block w-full rounded-xl border-0 py-3.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 bg-slate-900/50 transition-all duration-200"
                                    placeholder="Number of seats"
                                />
                            </div>

                            {/* Description - Full Width */}
                            <div className="sm:col-span-2 group">
                                <label className="block text-sm font-medium text-slate-300 mb-2 transition-colors group-focus-within:text-red-400">
                                    Event Description
                                </label>
                                <textarea
                                    rows={4}
                                    required
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="block w-full rounded-xl border-0 py-3.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm sm:leading-6 bg-slate-900/50 transition-all duration-200 resize-none"
                                    placeholder="Write a compelling description for your event..."
                                />
                            </div>
                        </div>

                        {/* Error / Success Messaging Center */}
                        {message && (
                            <div className={`p-4 rounded-xl text-sm font-medium flex items-center justify-center transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 ${message.includes("✨")
                                    ? "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20"
                                    : "bg-red-500/10 text-red-400 ring-1 ring-red-500/20"
                                }`}>
                                {message}
                            </div>
                        )}

                        {/* Submit Action */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`group w-full flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 ${isLoading
                                        ? "bg-red-400/50 cursor-not-allowed"
                                        : "bg-red-600 hover:bg-red-500 hover:shadow-red-500/25 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 active:scale-[0.98]"
                                    }`}
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing Event...
                                    </>
                                ) : (
                                    <>
                                        Publish Event Live
                                        <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                                    </>
                                )}
                            </button>
                        </div>

                    </form>
                </div>
            </main>
        </div>
    )
}