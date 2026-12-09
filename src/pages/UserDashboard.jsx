import { useEffect, useState } from "react"
import { CalendarCheck, Search, Ticket } from "lucide-react"
import DashboardLayout from "../components/DashboardLayout"
import EventCard from "../components/EventCard"
import StatCard from "../components/StatCard"
import TeamRegistrationModal from "../components/TeamRegistrationModal"
import { apiRequest } from "../api/client"
import { useAuth } from "../context/AuthContext"

function isUserOnEvent(event, userId) {
  const id = String(userId)
  return (
    event.registrations?.some((entry) => String(entry.user) === id) ||
    event.registeredUsers?.some((uid) => String(uid) === id)
  )
}

function teamForUser(event, userId) {
  return event.registrations?.find((entry) => String(entry.user) === String(userId))
}

export default function UserDashboard() {
  const { user } = useAuth()
  const [events, setEvents] = useState([])
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [error, setError] = useState("")
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [formError, setFormError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const loadEvents = async () => {
    const data = await apiRequest("/api/events")
    setEvents(data)
  }

  useEffect(() => {
    loadEvents().catch((err) => setError(err.message))
  }, [])

  const openRegisterForm = (event) => {
    setFormError("")
    setSelectedEvent(event)
  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    if (!selectedEvent) return

    const form = new FormData(e.target)
    const payload = {
      teamLeaderName: form.get("teamLeaderName"),
      teamLeaderEmail: user.email,
      teamMember1Name: form.get("teamMember1Name"),
      teamMember1Email: form.get("teamMember1Email"),
      teamMember2Name: form.get("teamMember2Name"),
    }

    setSubmitting(true)
    setFormError("")
    try {
      const updated = await apiRequest(`/api/events/${selectedEvent.id}/register`, {
        method: "POST",
        body: JSON.stringify(payload),
      })
      setEvents((current) => current.map((ev) => (ev.id === selectedEvent.id ? updated : ev)))
      setSelectedEvent(null)
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const myEvents = events.filter((event) => isUserOnEvent(event, user?.id))
  const registeredIds = myEvents.map((event) => event.id)
  const upcomingMyEvents = myEvents.filter((e) => e.status === "upcoming")

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase())
    const matchesFilter =
      filter === "all" ||
      (filter === "upcoming" && event.status === "upcoming") ||
      (filter === "registered" && registeredIds.includes(event.id))
    return matchesSearch && matchesFilter
  })

  return (
    <DashboardLayout role="user">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.name?.split(" ")[0]}!
        </h1>
        <p className="mt-1 text-slate-500">Discover events and register your team.</p>
        {error && (
          <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700">
            {error}
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <StatCard label="My Registrations" value={registeredIds.length} icon={Ticket} color="brand" />
        <StatCard label="Upcoming Events" value={upcomingMyEvents.length} icon={CalendarCheck} color="emerald" />
        <StatCard label="Available Events" value={events.filter((e) => e.status === "upcoming").length} icon={Search} color="amber" />
      </div>

      {myEvents.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">My Registered Events</h2>
          <p className="mt-1 text-sm text-slate-500">Events you have signed up for.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {myEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isRegistered
                showActions={false}
                team={teamForUser(event, user?.id)}
              />
            ))}
          </div>
        </section>
      )}

      <section id="browse" className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Browse Events</h2>
            <p className="text-sm text-slate-500">Find an event and register your team.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 sm:w-64"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500"
            >
              <option value="all">All Events</option>
              <option value="upcoming">Upcoming Only</option>
              <option value="registered">My Registered</option>
            </select>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Search className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-4 font-medium text-slate-600">No events found</p>
            <p className="mt-1 text-sm text-slate-400">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onRegister={openRegisterForm}
                isRegistered={registeredIds.includes(event.id)}
              />
            ))}
          </div>
        )}
      </section>

      {selectedEvent && (
        <TeamRegistrationModal
          event={selectedEvent}
          user={user}
          submitting={submitting}
          error={formError}
          onClose={() => setSelectedEvent(null)}
          onSubmit={handleRegisterSubmit}
        />
      )}
    </DashboardLayout>
  )
}
