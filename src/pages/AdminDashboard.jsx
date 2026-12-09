import { useEffect, useRef, useState } from "react"
import {
  Calendar,
  CheckCircle2,
  Clock,
  ImagePlus,
  Plus,
  Trash2,
  Printer,
  TrendingUp,
  Upload,
  Users,
  X,
} from "lucide-react"
import DashboardLayout from "../components/DashboardLayout"
import StatCard from "../components/StatCard"
import EventCard from "../components/EventCard"
import { apiRequest } from "../api/client"
import { downloadEventParticipationPdf } from "../utils/eventParticipationPdf"

const DEFAULT_COVER =
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80"

const emptyForm = {
  title: "",
  description: "",
  date: "",
  time: "",
  location: "",
  category: "Conference",
  capacity: "",
}

export default function AdminDashboard() {
  const [events, setEvents] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [coverPreview, setCoverPreview] = useState(null)
  const [coverError, setCoverError] = useState("")
  const [error, setError] = useState("")
  const fileInputRef = useRef(null)

  const loadEvents = async () => {
    const data = await apiRequest("/api/events")
    setEvents(data)
  }

  useEffect(() => {
    loadEvents().catch((err) => setError(err.message))
  }, [])

  const upcoming = events.filter((e) => e.status === "upcoming")
  const completed = events.filter((e) => e.status === "completed")
  const totalRegistered = events.reduce(
    (sum, e) => sum + (e.registered ?? e.registeredUsers?.length ?? 0),
    0
  )
  const totalCapacity = events.reduce((sum, e) => sum + e.capacity, 0)

  const resetForm = () => {
    setForm(emptyForm)
    setCoverPreview(null)
    setCoverError("")
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const closeModal = () => {
    setShowModal(false)
    resetForm()
  }

  const handleImageUpload = (file) => {
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setCoverError("Please upload a valid image file (JPG, PNG, GIF, WebP).")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setCoverError("Image must be smaller than 5 MB.")
      return
    }

    setCoverError("")
    const reader = new FileReader()
    reader.onload = () => setCoverPreview(reader.result)
    reader.readAsDataURL(file)
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    setError("")
    try {
      const created = await apiRequest("/api/events", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          capacity: Number(form.capacity),
          image: coverPreview || DEFAULT_COVER,
        }),
      })
      setEvents((current) => [created, ...current])
      closeModal()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/api/events/${id}`, { method: "DELETE" })
      setEvents((current) => current.filter((ev) => ev.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  const handleMarkComplete = async (id) => {
    try {
      const updated = await apiRequest(`/api/events/${id}/complete`, { method: "PATCH" })
      setEvents((current) => current.map((ev) => (ev.id === id ? updated : ev)))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <DashboardLayout role="admin">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="mt-1 text-slate-500">Manage events, registrations, and platform analytics.</p>
        {error && (
          <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700">
            {error}
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Events" value={events.length} icon={Calendar} color="brand" trend={`${upcoming.length} upcoming`} />
        <StatCard label="Total Registrations" value={totalRegistered.toLocaleString()} icon={Users} color="emerald" trend={`${totalCapacity ? Math.round((totalRegistered / totalCapacity) * 100) : 0}% capacity used`} />
        <StatCard label="Upcoming Events" value={upcoming.length} icon={Clock} color="amber" />
        <StatCard label="Completed Events" value={completed.length} icon={CheckCircle2} color="rose" trend="All time" />
      </div>

      {/* Analytics summary */}
      <div id="analytics" className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-brand-50 p-2">
            <TrendingUp className="h-5 w-5 text-brand-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Registration Overview</h2>
            <p className="text-sm text-slate-500">Platform-wide attendance metrics</p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {events.slice(0, 3).map((event) => {
            const registeredCount = event.registered ?? event.registeredUsers?.length ?? 0
            const pct = event.capacity ? Math.round((registeredCount / event.capacity) * 100) : 0
            return (
              <div key={event.id} className="rounded-xl bg-slate-50 p-4">
                <p className="truncate text-sm font-medium text-slate-700">{event.title}</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {registeredCount}/{event.capacity} ({pct}%)
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Events management */}
      <div id="events" className="mt-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Event Management</h2>
            <p className="text-sm text-slate-500">Create, update, and remove events.</p>
          </div>
          <button
            onClick={() => {
              resetForm()
              setShowModal(true)
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <Plus className="h-4 w-4" />
            Create Event
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event.id} className="relative">
              <EventCard event={event} showActions={false} />
              <div className="mt-3 flex flex-wrap gap-2">
                {event.status === "upcoming" && (
                  <button
                    onClick={() => handleMarkComplete(event.id)}
                    className="flex-1 rounded-lg border border-emerald-200 bg-emerald-50 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                  >
                    Mark Complete
                  </button>
                )}
                <button
                  onClick={() => downloadEventParticipationPdf(event)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
                <button
                  onClick={() => handleDelete(event.id)}
                  className="flex items-center justify-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Event Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Create New Event</h3>
              <button onClick={closeModal} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              {[
                { key: "title", label: "Event Title", type: "text" },
                { key: "description", label: "Description", type: "textarea" },
                { key: "date", label: "Date", type: "date" },
                { key: "time", label: "Time", type: "text", placeholder: "09:00 AM" },
                { key: "location", label: "Location", type: "text" },
                { key: "capacity", label: "Capacity", type: "number" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-1 block text-sm font-medium text-slate-700">{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      required
                      rows={3}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  ) : (
                    <input
                      type={field.type}
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  )}
                </div>
              ))}
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500"
                >
                  {["Conference", "Workshop", "Networking", "Gala", "Expo","hackathon"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Cover Image
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e.target.files?.[0])}
                />
                {coverPreview ? (
                  <div className="relative overflow-hidden rounded-xl border border-slate-200">
                    <img
                      src={coverPreview}
                      alt="Event cover preview"
                      className="h-44 w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex gap-2 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-white"
                      >
                        Change image
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCoverPreview(null)
                          setCoverError("")
                          if (fileInputRef.current) fileInputRef.current.value = ""
                        }}
                        className="rounded-lg bg-rose-500/90 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault()
                      handleImageUpload(e.dataTransfer.files?.[0])
                    }}
                    className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 py-8 transition hover:border-brand-400 hover:bg-brand-50/50"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100">
                      <ImagePlus className="h-6 w-6 text-brand-600" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-slate-700">
                        Upload cover image
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Drag & drop or click to browse · JPG, PNG, WebP · Max 5 MB
                      </p>
                    </div>
                    <span className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-brand-600 shadow-sm">
                      <Upload className="h-3.5 w-3.5" />
                      Choose file
                    </span>
                  </button>
                )}
                {coverError && (
                  <p className="mt-2 text-sm text-rose-600">{coverError}</p>
                )}
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Create Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
