import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Phone } from "lucide-react"
import MapEmbed from "../components/MapEmbed"
import BrandMark from "../components/BrandMark"

export default function TrackPage() {
  const { token } = useParams()
  const [alert, setAlert] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(`/api/alerts/track/${token}`)
        const data = await response.json()
        if (!response.ok) throw new Error(data.message || "Could not load this alert.")
        setAlert(data.alert)
      } catch (err) {
        setError(err.message)
      }
    }
    load()
  }, [token])

  if (error) {
    return <div className="p-8 text-center text-lg text-sos">{error}</div>
  }

  if (!alert) {
    return <div className="p-8 text-center text-lg">Loading live location...</div>
  }

  const elder = alert.elder || {}

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-6">
      <BrandMark />
      <div className="mt-6 rounded-[2rem] bg-sos p-6 text-white">
        <p className="text-lg font-bold uppercase">NearbyGuard alert</p>
        <h1 className="text-3xl font-black">{elder.name} needs help</h1>
        <p className="mt-2 text-lg">Age {elder.age} · Phone {elder.phone}</p>
      </div>

      <div className="mt-6">
        <h2 className="mb-3 text-2xl font-extrabold">Live location</h2>
        <MapEmbed latitude={alert.location?.latitude} longitude={alert.location?.longitude} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a href={`tel:${elder.phone}`} className="rounded-2xl bg-guard-600 py-4 text-center text-xl font-extrabold text-white">
          <span className="inline-flex items-center gap-2">
            <Phone className="h-5 w-5" /> Call elder
          </span>
        </a>
        <a href="tel:108" className="rounded-2xl bg-sos py-4 text-center text-xl font-extrabold text-white">
          Call 108
        </a>
      </div>
    </div>
  )
}
