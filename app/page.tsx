import { profile, migrations, jobs, earlier, skills, recognition, certifications, education, roles, metrics, marquee } from "@/data/resume";
import { Reveal, Counter, Typewriter } from "./components";

const nav = [["Impact", "#impact"], ["Work", "#work"], ["Skills", "#skills"], ["Awards", "#recognition"], ["Contact", "#contact"]];

const accents = [
  { bar: "border-violet-500", role: "text-violet-600", chip: "bg-violet-100 text-violet-800" },
  { bar: "border-cyan-500", role: "text-cyan-600", chip: "bg-cyan-100 text-cyan-800" },
  { bar: "border-pink-500", role: "text-pink-600", chip: "bg-pink-100 text-pink-800" },
  { bar: "border-amber-500", role: "text-amber-600", chip: "bg-amber-100 text-amber-800" },
  { bar: "border-emerald-500", role: "text-emerald-600", chip: "bg-emerald-100 text-emerald-800" },
  { bar: "border-blue-500", role: "text-blue-600", chip: "bg-blue-100 text-blue-800" },
];

const metricColors = ["from-cyan-400 to-blue-500", "from-violet-400 to-fuchsia-500", "from-pink-400 to-rose-500", "from-amber-400 to-orange-500", "from-emerald-400 to-teal-500"];

function Title({ id, kicker, children }: { id: string; kicker: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-12">
      <p className="mb-2 text-sm font-semibold text-violet-600">{kicker}</p>
    <h2 id={id} className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden bg-night text-white">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div className="absolute -left-24 top-10 h-96 w-96 animate-float rounded-full bg-violet-600/40 blur-3xl" aria-hidden />
        <div className="absolute right-0 top-40 h-[28rem] w-[28rem] animate-float-slow rounded-full bg-cyan-500/30 blur-3xl" aria-hidden />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 animate-float rounded-full bg-pink-500/25 blur-3xl" aria-hidden />

        <header className="relative z-30 mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:gap-6 sm:px-6 sm:py-6">
          <a href="#top" className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 font-display font-bold">SD</a>
          <nav aria-label="Main" className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="whitespace-nowrap transition hover:text-cyan-300">{l}</a>)}
          </nav>
          <details className="relative md:hidden">
            <summary aria-label="Toggle main navigation" className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-xl border border-white/20 text-slate-100 transition hover:bg-white/10 [&::-webkit-details-marker]:hidden">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <nav aria-label="Mobile main" className="absolute right-0 top-full z-20 mt-2 grid min-w-48 gap-1 rounded-xl border border-white/10 bg-slate-900 p-2 text-sm font-medium text-slate-200 shadow-xl">
              {nav.map(([l, h]) => <a key={h} href={h} className="rounded-lg px-4 py-3 transition hover:bg-white/10 hover:text-cyan-300">{l}</a>)}
            </nav>
          </details>
        </header>

        <section id="top" className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pb-28 sm:pt-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-slate-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to engineering lead roles
          </p>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-7xl sm:leading-none lg:text-8xl">
            <span className="grad-text animate-shine">{profile.name}</span>
          </h1>
          <p className="mt-6 min-h-10 font-display text-xl font-semibold text-slate-100 sm:text-3xl"><Typewriter words={roles} /></p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 font-semibold text-night shadow-lg shadow-violet-500/30 transition hover:-translate-y-0.5 hover:shadow-violet-500/50">Email me</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-xl border border-white/25 px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-white/10">LinkedIn</a>
            <a href="#work" className="rounded-xl px-6 py-3 font-semibold text-slate-200 transition hover:text-cyan-300">See my work</a>
          </div>

          <ul className="mt-14 grid gap-4 md:grid-cols-2">
            {migrations.map((m) => (
              <li key={m.client} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-cyan-300/50 hover:bg-white/10">
                <p className="flex flex-wrap items-center gap-x-3 font-display text-xl font-semibold">
                  <span className="text-slate-400">{m.from}</span>
                  <span className="animate-nudge text-cyan-300" aria-label="to">&rarr;</span>
                  <span>{m.to}</span>
                </p>
                <p className="mt-1 text-sm text-slate-400">{m.client}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-slate-200 bg-white py-4" aria-hidden>
        <div className="flex w-max animate-marquee gap-3">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold ${accents[i % accents.length].chip}`}>{t}</span>
          ))}
        </div>
      </div>

      <main>
        {/* Impact */}
        <section aria-labelledby="impact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <Title id="impact" kicker="Results">Impact I have delivered</Title>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 90}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">
                  <p className={`bg-gradient-to-r ${metricColors[i]} bg-clip-text font-display text-5xl font-extrabold text-transparent`}><Counter to={m.to} suffix={m.suffix} /></p>
                  <p className="mt-2 text-sm text-slate-600">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Work */}
        <section aria-labelledby="work" className="bg-slate-100 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Title id="work" kicker="Experience">Engineering Lead, Persistent Systems</Title>
            <p className="-mt-6 mb-8 text-slate-600 sm:-mt-8 sm:mb-10">April 2022 to present</p>
            <div className="grid gap-6 md:grid-cols-2">
              {jobs.map((j, i) => {
                const a = accents[i % accents.length];
                return (
                  <Reveal key={j.client} delay={(i % 2) * 100} className={i < 2 ? "md:col-span-2" : ""}>
                    <article className={`h-full rounded-2xl border-t-4 ${a.bar} bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7`}>
                      <h3 className="font-display text-2xl font-bold text-slate-900">{j.client}</h3>
                      <p className={`text-sm font-semibold ${a.role}`}>{j.role}</p>
                      <p className="mt-3 text-slate-700">{j.summary}</p>
                      <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                        {j.points.map((p) => <li key={p} className="flex gap-2"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${a.role}`} />{p}</li>)}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {j.stack.split(", ").map((s) => <span key={s} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${a.chip}`}>{s}</span>)}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
              <Reveal className="md:col-span-2">
                <article className="rounded-2xl border-t-4 border-slate-400 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-slate-900">{earlier.company}</h3>
                  <p className="text-sm font-semibold text-slate-500">{earlier.role}, {earlier.dates}</p>
                  <p className="mt-3 max-w-3xl text-slate-700">{earlier.summary}</p>
                  <p className="mt-4 text-sm text-slate-500"><span className="font-semibold text-slate-800">Stack:</span> {earlier.stack}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section aria-labelledby="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <Title id="skills" kicker="Toolbox">What I work with</Title>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => {
              const a = accents[i % accents.length];
              return (
                <Reveal key={s.group} delay={(i % 3) * 100}>
                  <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
                    <h3 className={`font-display text-xl font-bold ${a.role}`}>{s.group}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.items.split(", ").map((t) => <span key={t} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${a.chip}`}>{t}</span>)}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Recognition */}
        <section aria-labelledby="recognition" className="bg-night py-16 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 max-w-2xl">
              <p className="mb-2 text-sm font-semibold text-cyan-300">Recognition</p>
              <h2 id="recognition" className="font-display text-3xl font-bold sm:text-5xl">Awards, certifications, education</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { t: "Awards", l: recognition, c: "text-amber-300" },
                { t: "Certifications", l: certifications, c: "text-cyan-300" },
                { t: "Education", l: education.map((e) => `${e.name}, ${e.where}, ${e.year}`), c: "text-pink-300" },
              ].map((col, i) => (
                <Reveal key={col.t} delay={i * 120}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
                    <h3 className={`font-display text-xl font-bold ${col.c}`}>{col.t}</h3>
                    <ul className="mt-4 space-y-3 text-sm text-slate-300">{col.l.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section aria-labelledby="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-amber-400 p-6 text-white sm:p-10 md:p-16">
              <h2 id="contact" className="max-w-2xl font-display text-3xl font-extrabold sm:text-5xl">Planning a headless migration or need a lead for your team?</h2>
              <p className="mt-4 max-w-xl text-base text-white/90 sm:text-lg">I am open to engineering lead roles and projects involving Next.js, headless CMS, and team delivery.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="max-w-full break-all rounded-xl bg-white px-6 py-3 font-semibold text-violet-700 transition hover:-translate-y-0.5 hover:shadow-xl sm:break-normal">{profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-xl border border-white/60 px-6 py-3 font-semibold transition hover:-translate-y-0.5 hover:bg-white/15">LinkedIn</a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="pb-10 text-center text-sm text-slate-500">&copy; {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
