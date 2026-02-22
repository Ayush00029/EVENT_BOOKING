"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function Events() {
    const router = useRouter()
    const [events, setEvents] = useState([])

    // 🔐 Check login and fetch events
    useEffect(() => {
        const token = localStorage.getItem("token")

        if (!token) {
            router.push("/login")
            return
        }

        fetch("http://127.0.0.1:8000/api/events/")
            .then((res) => res.json())
            .then((data) => setEvents(data))
    }, [])

    // 🎟 Book event
    const handleBooking = async (eventId) => {
        const token = localStorage.getItem("token")

        const res = await fetch("http://127.0.0.1:8000/api/events/book/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                event: eventId,
                quantity: 1,
            }),
        })

        if (res.ok) {
            alert("Booked successfully 🎉")

            // 🔄 Refresh events after booking
            fetch("http://127.0.0.1:8000/api/events/")
                .then((res) => res.json())
                .then((data) => setEvents(data))
        } else {
            alert("Booking failed ❌")
        }
    }

    // 🚪 Logout
    const handleLogout = () => {
        localStorage.removeItem("token")
        router.push("/")
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 selection:bg-indigo-500 selection:text-white">
            {/* Navigation Bar */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">EventXperience</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => router.push("/my-bookings")}
                                className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-2 px-4 py-2 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                                </svg>
                                My Bookings
                            </button>
                            <button
                                onClick={handleLogout}
                                className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                                Sign out →
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content Dashboard */}
            <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                            Discover Events
                        </h1>
                        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
                            Browse and book tickets for upcoming exclusive experiences.
                        </p>
                    </div>
                </div>

                {/* Events Grid */}
                {events.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-800/50 rounded-3xl border border-slate-200 dark:border-slate-700/50 border-dashed">
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">No upcoming events</h3>
                        <p className="text-slate-500 dark:text-slate-400 max-w-sm">Check back later for new exclusive experiences added by our administrators.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {events.map((event) => (
                            <div
                                key={event.id}
                                className="group relative flex flex-col justify-between bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-sm border border-slate-200/50 dark:border-slate-700/50 hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-6 gap-4">
                                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white line-clamp-2 leading-tight">
                                            {event.title}
                                        </h2>
                                        <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 text-sm font-semibold whitespace-nowrap">
                                            ₹{event.price}
                                        </div>
                                    </div>

                                    <p className="text-slate-600 dark:text-slate-300 line-clamp-3 mb-6 leading-relaxed">
                                        {event.description}
                                    </p>

                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400">
                                            <svg className="flex-shrink-0 w-4 h-4 mr-3 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {new Date(event.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                        <div className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400">
                                            <svg className="flex-shrink-0 w-4 h-4 mr-3 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {event.location}
                                        </div>
                                        <div className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400">
                                            <svg className="flex-shrink-0 w-4 h-4 mr-3 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                            {event.available_seats} <span className="ml-1 opacity-70">spots remaining</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 pt-0 mt-auto">
                                    <button
                                        onClick={() => handleBooking(event.id)}
                                        disabled={event.available_seats === 0}
                                        className={`w-full flex items-center justify-center gap-2 rounded-xl py-3.5 px-4 text-sm font-semibold transition-all duration-300 ${event.available_seats === 0
                                                ? "bg-slate-100 text-slate-400 dark:bg-slate-800 z-slate-500 cursor-not-allowed"
                                                : "bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-500 dark:hover:text-white border border-indigo-200 dark:border-indigo-500/20 active:scale-[0.98]"
                                            }`}
                                    >
                                        {event.available_seats === 0 ? "Sold Out" : "Book Ticket Now"}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}