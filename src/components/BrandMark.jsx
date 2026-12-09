import { Link } from "react-router-dom"
import { Shield } from "lucide-react"

export default function BrandMark({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${light ? "bg-white/20" : "bg-guard-600"}`}>
        <Shield className="h-6 w-6 text-white" />
      </div>
      <div>
        <p className={`text-lg font-extrabold leading-none ${light ? "text-white" : "text-ink"}`}>NearbyGuard</p>
        <p className={`text-sm font-semibold ${light ? "text-white/80" : "text-guard-700"}`}>Network</p>
      </div>
    </Link>
  )
}
