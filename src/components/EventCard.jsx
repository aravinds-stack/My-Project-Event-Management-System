import { Calendar, MapPin, Users } from "lucide-react"

function registrationCount(event) {
  return event.registered ?? event.registrations?.length ?? event.registeredUsers?.length ?? 0
}

export default function EventCard({ event, onRegister, isRegistered, showActions = true, team }) {
  const spotsLeft = event.capacity - registrationCount(event)
  const isFull = spotsLeft <= 0
  const isCompleted = event.status === "completed"

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative h-44 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
          {event.category}
        </span>
        {isCompleted && (
          <span className="absolute right-3 top-3 rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-white">
            Completed
          </span>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900">{event.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">{event.description}</p>

        <div className="mt-4 space-y-2 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-brand-500" />
            {event.date} · {event.time}
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-500" />
            {event.location}
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-brand-500" />
            {registrationCount(event)}/{event.capacity} registered
          </div>
        </div>

        {team && (
          <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">Team details</p>
            <p className="mt-1">Leader: {team.teamLeaderName} ({team.teamLeaderEmail})</p>
            <p>Member 1: {team.teamMember1Name} ({team.teamMember1Email})</p>
            {team.teamMember2Name ? <p>Member 2: {team.teamMember2Name}</p> : null}
          </div>
        )}

        {showActions && !isCompleted && (
          <button
            onClick={() => onRegister?.(event)}
            disabled={isRegistered || isFull}
            className={`mt-5 w-full rounded-xl py-2.5 text-sm font-semibold transition ${
              isRegistered
                ? "cursor-default bg-emerald-50 text-emerald-700"
                : isFull
                  ? "cursor-not-allowed bg-slate-100 text-slate-400"
                  : "bg-brand-600 text-white hover:bg-brand-700"
            }`}
          >
            {isRegistered ? "Registered ✓" : isFull ? "Event Full" : "Register Now"}
          </button>
        )}
      </div>
    </div>
  )
}
