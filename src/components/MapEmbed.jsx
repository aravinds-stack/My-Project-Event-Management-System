export default function MapEmbed({ latitude, longitude, title = "Live location" }) {
  if (!Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude))) {
    return (
      <div className="flex h-72 items-center justify-center rounded-3xl bg-white text-lg text-slate-500">
        Location is not available yet.
      </div>
    )
  }

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${Number(longitude) - 0.01}%2C${Number(latitude) - 0.008}%2C${Number(longitude) + 0.01}%2C${Number(latitude) + 0.008}&layer=mapnik&marker=${latitude}%2C${longitude}`

  return (
    <div className="overflow-hidden rounded-3xl border border-guard-200 bg-white shadow-sm">
      <iframe title={title} src={src} className="h-80 w-full border-0" loading="lazy" />
      <a
        href={`https://www.google.com/maps?q=${latitude},${longitude}`}
        target="_blank"
        rel="noreferrer"
        className="block bg-guard-50 px-5 py-4 text-center text-lg font-bold text-guard-700"
      >
        Open live location in Google Maps
      </a>
    </div>
  )
}
