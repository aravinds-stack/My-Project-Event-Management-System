import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Phone, MapPinned } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { apiRequest } from "../api/client"
import { localServices } from "../data/localServices"
import BrandMark from "../components/BrandMark"

function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("This device cannot share location. Please allow GPS and try again."))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        })
      },
      () => reject(new Error("Please allow location access so helpers can find you.")),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 5000 }
    )
  })
}

export default function HomePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [status, setStatus] = useState("")
  const [error, setError] = useState("")
  const [sending, setSending] = useState(false)

  const sendAlert = async () => {
    setError("")
    setSending(true)
    setStatus("Finding your location...")

    try {
      const coords = await getCurrentPosition()
      setStatus("Sending alert to respondent and hospital...")
      const data = await apiRequest("/api/alerts", {
        method: "POST",
        body: JSON.stringify(coords),
      })
      navigate(`/alert/${data.alert.id}`, { replace: true, state: { alert: data.alert } })
    } catch (err) {
      setError(err.message)
      setStatus("")
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-6">
      <div className="flex items-start justify-between gap-4">
        <BrandMark />
        <button
          type="button"
          onClick={logout}
          className="rounded-2xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-600"
        >
          Switch device
        </button>
      </div>

      <section className="mt-8 rounded-[2rem] bg-white p-6 shadow-lg">
        <p className="text-lg text-slate-600">Hello,</p>
        <h1 className="text-3xl font-extrabold">{user.name}</h1>
        <p className="mt-2 text-lg">
          Age {user.age} · This device stays logged in.
        </p>
        <div className="mt-4 grid gap-3 text-base sm:grid-cols-2">
          <p className="rounded-2xl bg-guard-50 px-4 py-3">
            <span className="font-bold">Respondent:</span> {user.respondentPhone}
          </p>
          <p className="rounded-2xl bg-guard-50 px-4 py-3">
            <span className="font-bold">Hospital:</span> {user.hospitalPhone}
          </p>
        </div>
      </section>

      <section className="mt-8 text-center">
        <button
          type="button"
          onClick={sendAlert}
          disabled={sending}
          className="mx-auto flex h-64 w-64 flex-col items-center justify-center rounded-full bg-sos text-white shadow-[0_20px_50px_rgba(214,31,58,0.35)] transition hover:bg-sos-dark disabled:opacity-70"
        >
          <span className="text-4xl font-black tracking-wide">EMERGENCY</span>
          <span className="mt-3 text-lg font-bold">Press for help</span>
        </button>
        <p className="mt-5 text-lg text-slate-700">
          This sends your location to the respondent and the nearby hospital.
        </p>
        {status && <p className="mt-3 text-lg font-bold text-guard-700">{status}</p>}
        {error && <p className="mt-3 text-lg font-bold text-sos">{error}</p>}
      </section>

      <section className="mt-10 rounded-[2rem] bg-white p-6 shadow-lg">
        <h2 className="flex items-center gap-2 text-2xl font-extrabold">
          <MapPinned className="h-6 w-6 text-guard-600" />
          Local service directory
        </h2>
        <div className="mt-4 space-y-3">
          {localServices.map((service) => (
            <a
              key={service.name}
              href={`tel:${service.phone}`}
              className="flex items-center justify-between gap-4 rounded-2xl border border-guard-100 px-4 py-4"
            >
              <div>
                <p className="text-sm font-bold uppercase text-guard-700">{service.kind}</p>
                <p className="text-lg font-extrabold">{service.name}</p>
                <p className="text-base text-slate-600">{service.detail}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-2xl bg-guard-600 px-4 py-2 font-bold text-white">
                <Phone className="h-4 w-4" />
                {service.phone}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
