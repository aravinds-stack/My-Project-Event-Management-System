import { X } from "lucide-react"

export default function TeamRegistrationModal({ event, user, onClose, onSubmit, submitting, error }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Register team</h3>
            <p className="mt-1 text-sm text-slate-500">{event.title}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="teamLeaderName" className="mb-1 block text-sm font-medium text-slate-700">
              Team Leader Name
            </label>
            <input
              id="teamLeaderName"
              name="teamLeaderName"
              type="text"
              defaultValue={user?.name || ""}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div>
            <label htmlFor="teamLeaderEmail" className="mb-1 block text-sm font-medium text-slate-700">
              Team Leader Email
            </label>
            <input
              id="teamLeaderEmail"
              name="teamLeaderEmail"
              type="email"
              value={user?.email || ""}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none"
            />
            <p className="mt-1 text-xs text-slate-400">Taken from your user account email.</p>
          </div>

          <div>
            <label htmlFor="teamMember1Name" className="mb-1 block text-sm font-medium text-slate-700">
              Team Member 1 Name
            </label>
            <input
              id="teamMember1Name"
              name="teamMember1Name"
              type="text"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div>
            <label htmlFor="teamMember1Email" className="mb-1 block text-sm font-medium text-slate-700">
              Team Member 1 Email
            </label>
            <input
              id="teamMember1Email"
              name="teamMember1Email"
              type="email"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div>
            <label htmlFor="teamMember2Name" className="mb-1 block text-sm font-medium text-slate-700">
              Team Member 2 Name <span className="font-normal text-slate-400">(Optional)</span>
            </label>
            <input
              id="teamMember2Name"
              name="teamMember2Name"
              type="text"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {submitting ? "Registering..." : "Confirm registration"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
