"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function MyBookings() {
    const router = useRouter()
    const [bookings, setBookings] = useState([])

    useEffect(() => {
        const token = localStorage.getItem("token")

        if (!token) {
            router.push("/login")
            return
        }

        fetch("http://127.0.0.1:8000/api/events/my-bookings/", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => res.json())
            .then((data) => setBookings(data))
    }, [])

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 selection:bg-indigo-500 selection:text-white">
            {/* Navigation Bar */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => router.push("/events")}
                                className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                title="Back to Events"
                            >
                                <svg className="w-4 h-4 text-slate-600 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                            </button>
                            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white ml-2">My Bookings</span>
                        </div>
                        <button
                            onClick={() => {
                                localStorage.removeItem("token")
                                router.push("/")
                            }}
                            className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Sign out →
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content Dashboard */}
            <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">

                {/* Header Section */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
                        Your Tickets
                    </h1>
                    <p className="text-lg text-slate-500 dark:text-slate-400">
                        View and manage your upcoming event experiences.
                    </p>
                </div>

                {/* Bookings List */}
                {bookings.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-800/50 rounded-3xl border border-slate-200 dark:border-slate-700/50 border-dashed">
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-4xl">
                            🎫
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No tickets yet</h3>
                        <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">You haven't booked any events yet. Discover amazing experiences waiting for you.</p>
                        <button
                            onClick={() => router.push("/events")}
                            className="group relative flex justify-center items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 bg-indigo-600 hover:bg-indigo-500 hover:shadow-indigo-500/25 hover:shadow-lg"
                        >
                            Browse Events
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {bookings.map((booking) => (
                            <div
                                key={booking.id}
                                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 dark:border-slate-700/50 hover:shadow-md transition-all duration-300 gap-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center flex-shrink-0 text-indigo-600 dark:text-indigo-400">
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Event ID: {booking.event}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
                                            {booking.quantity} {booking.quantity === 1 ? 'Ticket' : 'Tickets'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-700">
                                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 hidden sm:block">Total Paid</span>
                                    <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                                        ₹{booking.total_price}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}