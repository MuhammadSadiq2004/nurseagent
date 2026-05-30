import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center shadow-md">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="white"/>
              </svg>
            </div>
            <span className="text-lg font-bold text-slate-800 tracking-tight">NurseAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-500 hover:text-teal-600 transition-colors font-medium">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-500 hover:text-teal-600 transition-colors font-medium">How it works</a>
            <a href="#stats" className="text-sm text-slate-500 hover:text-teal-600 transition-colors font-medium">Impact</a>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:from-teal-600 hover:to-cyan-700 transition-all duration-200"
          >
            Open Dashboard
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background gradient blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-100 rounded-full opacity-60 blur-3xl -translate-y-1/2" />
          <div className="absolute top-20 right-1/4 w-80 h-80 bg-cyan-100 rounded-full opacity-50 blur-3xl" />
          <div className="absolute bottom-0 left-10 w-64 h-64 bg-emerald-100 rounded-full opacity-40 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left: Text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                AI-Powered Patient Monitoring
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight">
                Smart Nursing,
                <br />
                <span className="bg-gradient-to-r from-teal-500 to-cyan-600 bg-clip-text text-transparent">
                  Safer Patients.
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-lg">
                Real-time vitals monitoring, AI-assisted triage, and instant voice calls — everything a nurse needs to deliver faster, smarter care.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 lg:justify-start justify-center">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:from-teal-600 hover:to-cyan-700 transition-all duration-200 text-sm"
                >
                  Enter Nurse Dashboard
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 text-slate-600 font-semibold px-6 py-4 rounded-2xl border border-slate-200 hover:border-teal-300 hover:text-teal-600 transition-all duration-200 text-sm bg-white shadow-sm"
                >
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
                  </svg>
                  See how it works
                </a>
              </div>

              {/* Trust badges */}
              <div className="mt-10 flex items-center gap-6 lg:justify-start justify-center flex-wrap">
                {["HIPAA Compliant", "Real-time AI", "24/7 Monitoring"].map((badge) => (
                  <div key={badge} className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" className="text-teal-500">
                      <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {badge}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Dashboard Preview Card */}
            <div className="flex-1 w-full max-w-xl lg:max-w-none">
              <div className="relative">
                {/* Outer glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-3xl blur-2xl opacity-20 scale-105" />
                {/* Dashboard mockup */}
                <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
                  {/* Top bar */}
                  <div className="bg-slate-50 border-b border-slate-100 px-5 py-3 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <div className="flex-1 mx-4">
                      <div className="bg-white rounded-lg px-3 py-1 text-xs text-slate-400 border border-slate-200 text-center">
                        nurse-ai.demo/dashboard
                      </div>
                    </div>
                  </div>

                  {/* Dashboard content */}
                  <div className="flex" style={{height: "340px"}}>
                    {/* Sidebar */}
                    <div className="w-40 bg-slate-50 border-r border-slate-100 p-3 flex flex-col gap-1 shrink-0">
                      <div className="flex items-center gap-2 p-2 mb-3">
                        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600" />
                        <span className="text-xs font-bold text-slate-700">NurseAI</span>
                      </div>
                      <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-teal-500 text-white text-xs font-medium">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
                        Dashboard
                      </button>
                      {["Patients", "Vitals", "AI Calls", "Reports"].map((item) => (
                        <button key={item} className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-500 text-xs font-medium hover:bg-slate-200 transition-colors">
                          <div className="w-2 h-2 rounded-full bg-slate-300" />
                          {item}
                        </button>
                      ))}
                    </div>

                    {/* Main content */}
                    <div className="flex-1 p-4 overflow-hidden">
                      <p className="text-xs font-bold text-slate-800 mb-3">Patient Overview</p>
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        {[
                          { label: "Active Patients", value: "24", color: "teal", icon: "👥" },
                          { label: "Critical Alerts", value: "3", color: "red", icon: "🚨" },
                          { label: "Stable", value: "18", color: "green", icon: "✅" },
                          { label: "AI Calls Today", value: "7", color: "blue", icon: "🤖" },
                        ].map((stat) => (
                          <div key={stat.label} className={`rounded-xl p-2.5 ${stat.color === 'teal' ? 'bg-teal-50 border border-teal-100' : stat.color === 'red' ? 'bg-red-50 border border-red-100' : stat.color === 'green' ? 'bg-green-50 border border-green-100' : 'bg-blue-50 border border-blue-100'}`}>
                            <div className="text-xs mb-0.5">{stat.icon}</div>
                            <div className={`text-lg font-bold ${stat.color === 'teal' ? 'text-teal-700' : stat.color === 'red' ? 'text-red-600' : stat.color === 'green' ? 'text-green-700' : 'text-blue-600'}`}>{stat.value}</div>
                            <div className="text-xs text-slate-500">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                      {/* Mini patient list */}
                      <div className="space-y-1.5">
                        {[
                          { name: "Sarah M.", room: "101", status: "critical", vitals: "HR: 112" },
                          { name: "James K.", room: "203", status: "stable", vitals: "HR: 76" },
                          { name: "Ana P.", room: "305", status: "moderate", vitals: "HR: 94" },
                        ].map((p) => (
                          <div key={p.name} className="flex items-center justify-between bg-slate-50 rounded-lg px-2.5 py-1.5">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${p.status === 'critical' ? 'bg-red-500 animate-pulse' : p.status === 'stable' ? 'bg-green-500' : 'bg-amber-400'}`} />
                              <span className="text-xs font-medium text-slate-700">{p.name}</span>
                              <span className="text-xs text-slate-400">Rm {p.room}</span>
                            </div>
                            <span className="text-xs font-mono text-slate-500">{p.vitals}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section id="stats" className="py-12 bg-gradient-to-r from-teal-500 via-cyan-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: "40%", label: "Faster Response Time" },
              { value: "99.9%", label: "Uptime Reliability" },
              { value: "3x", label: "More Patients Monitored" },
              { value: "24/7", label: "AI Always On Duty" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl lg:text-4xl font-black tracking-tight">{stat.value}</div>
                <div className="mt-1 text-sm text-teal-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full mb-4">
              Core Features
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Everything you need,
              <span className="bg-gradient-to-r from-teal-500 to-cyan-600 bg-clip-text text-transparent"> in one place.</span>
            </h2>
            <p className="mt-4 text-slate-500 max-w-xl mx-auto text-base">
              Built for nurses who need to move fast. Monitor, triage, and communicate — all without switching tools.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
                  </svg>
                ),
                color: "teal",
                title: "Real-Time Vitals Dashboard",
                description: "Monitor heart rate, SpO₂, blood pressure, and temperature for all patients simultaneously on a single screen.",
                badge: "Live Data"
              },
              {
                icon: (
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                ),
                color: "purple",
                title: "AI-Assisted Triage",
                description: "Intelligent severity scoring automatically flags critical patients and suggests priority actions based on vital trends.",
                badge: "AI Powered"
              },
              {
                icon: (
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                ),
                color: "cyan",
                title: "Instant AI Voice Calls",
                description: "One-click AI-assisted voice calls let nurses check on patients remotely, with real-time transcription and alerts.",
                badge: "Voice AI"
              },
              {
                icon: (
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                  </svg>
                ),
                color: "amber",
                title: "Smart Alert System",
                description: "Configurable thresholds with color-coded severity levels ensure no critical change goes unnoticed, day or night.",
                badge: "Smart Alerts"
              },
              {
                icon: (
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                ),
                color: "green",
                title: "Patient Portal Access",
                description: "Patients can check in, report symptoms, and communicate directly — reducing call volume and improving satisfaction.",
                badge: "Patient First"
              },
              {
                icon: (
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
                  </svg>
                ),
                color: "blue",
                title: "Analytics & Reports",
                description: "Shift summaries, trend analytics, and exportable reports help teams improve care protocols with data-driven insights.",
                badge: "Data Insights"
              },
            ].map((feature) => {
              const colorMap: Record<string, string> = {
                teal: "bg-teal-50 text-teal-600 border-teal-100",
                purple: "bg-purple-50 text-purple-600 border-purple-100",
                cyan: "bg-cyan-50 text-cyan-600 border-cyan-100",
                amber: "bg-amber-50 text-amber-600 border-amber-100",
                green: "bg-green-50 text-green-600 border-green-100",
                blue: "bg-blue-50 text-blue-600 border-blue-100",
              };
              const badgeMap: Record<string, string> = {
                teal: "bg-teal-100 text-teal-700",
                purple: "bg-purple-100 text-purple-700",
                cyan: "bg-cyan-100 text-cyan-700",
                amber: "bg-amber-100 text-amber-700",
                green: "bg-green-100 text-green-700",
                blue: "bg-blue-100 text-blue-700",
              };
              return (
                <div key={feature.title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-200 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${colorMap[feature.color]}`}>
                      {feature.icon}
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badgeMap[feature.color]}`}>
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-semibold px-4 py-2 rounded-full mb-4">
              Simple Workflow
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Up and running in
              <span className="bg-gradient-to-r from-teal-500 to-cyan-600 bg-clip-text text-transparent"> minutes.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-teal-200 to-cyan-200" />
            {[
              {
                step: "01",
                title: "Add Your Patients",
                description: "Import or manually add patients to your dashboard. Assign rooms, beds, and monitoring priorities in seconds.",
                color: "teal"
              },
              {
                step: "02",
                title: "Monitor & Triage",
                description: "AI continuously analyzes vitals and flags anomalies. Severity indicators update in real-time across all patients.",
                color: "cyan"
              },
              {
                step: "03",
                title: "Act Instantly",
                description: "Launch an AI voice call, update notes, or escalate care — all from one unified interface without delays.",
                color: "emerald"
              },
            ].map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center shadow-lg mb-6">
                  <span className="text-2xl font-black text-white">{step.step}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-teal-900 to-cyan-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full opacity-10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500 rounded-full opacity-10 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-teal-200 text-xs font-semibold px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
            Ready to transform your ward?
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4">
            Better patient outcomes start here.
          </h2>
          <p className="text-slate-300 text-base mb-8 max-w-lg mx-auto">
            Join nurses already using NurseAI to monitor smarter, respond faster, and care better.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-400 to-cyan-500 text-white font-bold px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:from-teal-500 hover:to-cyan-600 transition-all duration-200 text-base"
          >
            Launch Nurse Dashboard
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center">
              <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="white"/>
              </svg>
            </div>
            <span className="text-sm font-bold text-white">NurseAI</span>
          </div>
          <p className="text-xs text-slate-500 text-center">
            AI-Assisted Patient Monitoring Portal · Built for frontline healthcare workers
          </p>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            <span className="text-xs text-slate-400 font-medium">All systems operational</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
