import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Button from "../components/common/Button";

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.2),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(99,102,241,0.18),_transparent_30%)]" />
        <header className="relative border-b border-slate-800 bg-slate-950/90 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white shadow-xl">
                P
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-300">
                  ParkEase
                </p>
                <p className="text-xs text-slate-500">Smart Parking Platform</p>
              </div>
            </div>
            <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <Link className="hover:text-white" to="/">
                Home
              </Link>
              <Link className="hover:text-white" to="/slots">
                Slots
              </Link>
              <Link className="hover:text-white" to="/history">
                History
              </Link>
              {isAuthenticated ? (
                <Link to="/dashboard">
                  <Button size="sm">Dashboard</Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button size="sm">Login</Button>
                </Link>
              )}
            </nav>
          </div>
        </header>

        <main className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-blue-300">
                Parking management reimagined
              </p>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Manage parking, payments, and bookings in one elegant dashboard.
              </h1>
              <p className="mt-6 max-w-xl text-slate-400 leading-8">
                ParkEase helps businesses and drivers find the perfect parking
                experience with fast booking, live availability, and modern
                payment workflows.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link to={isAuthenticated ? "/slots" : "/login"}>
                  <Button size="lg" className="min-w-[180px]">
                    {isAuthenticated ? "Book Parking" : "Get Started"}
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="min-w-[180px]"
                  >
                    Explore Dashboard
                  </Button>
                </Link>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl">
                  <p className="text-3xl font-semibold text-white">5,000+</p>
                  <p className="mt-2 text-sm text-slate-400">Monthly users</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl">
                  <p className="text-3xl font-semibold text-white">98%</p>
                  <p className="mt-2 text-sm text-slate-400">Booking success</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl">
                  <p className="text-3xl font-semibold text-white">24/7</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Customer support
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-blue-600/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-blue-300">
                      Live Slot Status
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                      Overview
                    </h2>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-300">
                    17 Available
                  </span>
                </div>

                <div className="grid gap-4">
                  {[
                    { label: "A01", status: "available", type: "Car" },
                    { label: "B02", status: "occupied", type: "Bike" },
                    { label: "C04", status: "maintenance", type: "Truck" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xl font-semibold text-white">
                            Slot {item.label}
                          </p>
                          <p className="mt-1 text-sm text-slate-400">
                            {item.type}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-sm font-semibold ${item.status === "available" ? "bg-emerald-500/15 text-emerald-300" : item.status === "occupied" ? "bg-rose-500/15 text-rose-300" : "bg-amber-500/15 text-amber-300"}`}
                        >
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>

        <section className="bg-slate-900/90 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  title: "Smart Booking",
                  description:
                    "Reserve the best parking spot in seconds with live availability.",
                },
                {
                  title: "Vehicle Management",
                  description:
                    "Add and track vehicles in one secure dashboard.",
                },
                {
                  title: "Payment Flexibility",
                  description:
                    "Checkout securely with payment-ready workflows.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-2xl"
                >
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-800 bg-slate-950/90 px-4 py-8 text-slate-400 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">ParkEase</p>
            <p className="text-sm text-slate-500">
              A polished parking management experience.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-500">
            <span>© 2024 ParkEase</span>
            <span>Terms</span>
            <span>Privacy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
