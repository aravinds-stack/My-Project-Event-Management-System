import { useEffect, useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import { Phone } from "lucide-react"
import { apiRequest } from "../api/client"
import MapEmbed from "../components/MapEmbed"
import BrandMark from "../components/BrandMark"

export default function AlertPage() {
  const { id } = useParams()
  const location = useLocation()
  const [alert, setAlert] = useState(location.state?.alert || null)
  const [error, setError] = useState("")
  const [resolving, setResolving] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiRequest(`/api/alerts/${id}`)
        setAlert(data.alert)
      } catch (err) {
        setError(err.message)
      }
    }
    load()
  }, [id])

  const markSafe = async () => {
    setResolving(true)
    try {
      const data = await apiRequest(`/api/alerts/${id}/resolve`, { method: "PATCH" })
      setAlert((current) => ({ ...current, ...data.alert }))
    } catch (err) {
      setError(err.message)
    } finally {
      setResolving(false)
    }
  }

  if (!alert && !error) {
    return <div className="p-8 text-center text-lg">Sending your location...</div>
  }

  if (error && !alert) {
    return <div className="p-8 text-center text-lg text-sos">{error}</div>
  }

  const elder = alert.elder || {}

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-6">
      <BrandMark />
      <div className="mt-6 rounded-[2rem] bg-sos p-6 text-white shadow-lg">
        <p className="text-lg font-bold uppercase tracking-wide">Alert sent</p>
        <h1 className="mt-1 text-3xl font-black">Help is being called</h1>
        <p className="mt-2 text-lg">
          Your location was shared with the respondent and the nearby hospital.
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {(alert.notifications || []).map((note) => (
          <div key={`${note.role}-${note.phone}`} className="rounded-3xl bg-white p-5 shadow">
            <p className="text-sm font-bold uppercase text-guard-700">
              {note.role === "hospital" ? "Nearby hospital" : "Respondent"}
            </p>
            <p className="mt-1 text-2xl font-extrabold">{note.phone}</p>
            <p className="mt-2 text-base text-slate-600">
              {note.delivered
                ? note.channel === "sms"
                  ? "SMS delivered with live location."
                  : "Alert recorded. SMS is simulated until Twilio is connected. Location is ready below."
                : "Could not send SMS. Please call this number now."}
            </p>
            <a
              href={`tel:${note.phone}`}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-guard-600 py-3 font-bold text-white"
            >
              <Phone className="h-5 w-5" />
              Call now
            </a>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h2 className="mb-3 text-2xl font-extrabold">Your live location</h2>
        <MapEmbed latitude={alert.location?.latitude} longitude={alert.location?.longitude} />
        <p className="mt-3 text-center text-lg font-semibold text-slate-700">
          {alert.location?.latitude?.toFixed(5)}, {alert.location?.longitude?.toFixed(5)}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href="tel:108"
          className="flex-1 rounded-2xl bg-sos py-4 text-center text-xl font-extrabold text-white"
        >
          Call 108 ambulance
        </a>
        <a
          href={`tel:${elder.respondentPhone}`}
          className="flex-1 rounded-2xl bg-white py-4 text-center text-xl font-extrabold text-guard-700 shadow"
        >
          Call respondent
        </a>
      </div>

      {error && <p className="mt-4 text-center font-bold text-sos">{error}</p>}

      <button
        type="button"
        onClick={markSafe}
        disabled={resolving || alert.status === "resolved"}
        className="mt-6 w-full rounded-2xl border-2 border-guard-600 py-4 text-xl font-extrabold text-guard-700 disabled:opacity-60"
      >
        {alert.status === "resolved" ? "Marked safe" : resolving ? "Updating..." : "I am safe now"}
      </button>

      <Link to="/home" className="mt-4 block text-center text-lg font-bold text-slate-600">
        Back to home
      </Link>
    </div>
  )
}
