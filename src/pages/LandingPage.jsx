import { Link } from "react-router-dom"
import {
  ArrowRight,
  CalendarDays,
  Shield,
  Sparkles,
  Users,
  BarChart3,
  Ticket,
} from "lucide-react"

const features = [
  {
    icon: CalendarDays,
    title: "Plan & Schedule",
    description: "Create, edit, and publish events with an intuitive calendar interface.",
  },
  {
    icon: Users,
    title: "Attendee Management",
    description: "Track registrations, send updates, and manage guest lists effortlessly.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Monitor attendance, revenue, and engagement with live dashboards.",
  },
  {
    icon: Ticket,
    title: "Seamless Registration",
    description: "Let users discover events and register in just a few clicks.",
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="border-b border-slate-200/60 bg-white/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600">
              <CalendarDays className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">EventFlow</span>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-brand-600">
              Features
            </a>
            <a href="#access" className="text-sm font-medium text-slate-600 hover:text-brand-600">
              Get Started
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-indigo-50" />
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-200/30 blur-3xl" />
        <div className="absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
              <Sparkles className="h-4 w-4" />
              Modern Event Management Platform
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
              Manage Events with{" "}
              <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                Confidence
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              EventFlow helps organizers plan unforgettable experiences and gives attendees
              a seamless way to discover and register for events — all in one place.
            </p>
          </div>

          {/* Access Cards */}
          <div id="access" className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-2">
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-brand-300 hover:shadow-lg">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-100 transition group-hover:scale-110" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">User Access</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Browse upcoming events, register your team, and manage your personal
                  event calendar.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/login?role=user"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    Sign in
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/signup"
                    className="inline-flex items-center gap-2 rounded-xl border border-brand-200 px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                  >
                    Sign up
                  </Link>
                </div>
              </div>
            </div>

            <Link
              to="/login?role=admin"
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-indigo-300 hover:shadow-lg"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-indigo-100 transition group-hover:scale-110" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Admin Access</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Create and manage events, monitor registrations, and view analytics from
                  your admin dashboard.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
                  Sign in as Admin
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-slate-200 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">Everything you need</h2>
            <p className="mt-3 text-slate-500">
              Powerful tools for organizers and a delightful experience for attendees.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
                  <feature.icon className="h-7 w-7 text-brand-600" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          © 2026 EventFlow. Built with React & Tailwind CSS.
        </div>
      </footer>
    </div>
  )
}
