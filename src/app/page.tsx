"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  hospital: string;
  availability: string;
  fee: number;
  tags: string[];
};

type Hospital = {
  id: string;
  name: string;
  city: string;
  type: "Public" | "Private" | "Specialized";
  emergency: boolean;
  rating: number;
  departments: string[];
};

type Disease = {
  id: string;
  name: string;
  category: string;
  symptoms: string[];
  risk: "Low" | "Medium" | "High";
  prevention: string[];
  whenToSeeDoctor: string[];
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const ob = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(id);
          });
        },
        { root: null, threshold: 0.25 }
      );

      ob.observe(el);
      observers.push(ob);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function StarRow({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const idx = i + 1;
        const isFull = idx <= full;
        const isHalf = idx === full + 1 && half;

        return (
          <span
            key={i}
            className={cn(
              "text-[12px]",
              isFull || isHalf ? "text-amber-300" : "text-white/20"
            )}
            aria-hidden
          >
            ★
          </span>
        );
      })}
      <span className="ml-1 text-xs text-white/60">{value.toFixed(1)}</span>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function Icon({
  name,
}: {
  name:
    | "heart"
    | "shield"
    | "hospital"
    | "doctor"
    | "bolt"
    | "search"
    | "spark";
}) {
  const common = "w-5 h-5";
  if (name === "spark")
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2l1.3 6.1L19 10l-5.7 1.9L12 18l-1.3-6.1L5 10l5.7-1.9L12 2z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M20.5 14.2l.6 2.8 2.4.8-2.4.8-.6 2.8-.6-2.8-2.4-.8 2.4-.8.6-2.8z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );

  if (name === "search")
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none">
        <path
          d="M10.5 18.5a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M16.8 16.8 21 21"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );

  if (name === "bolt")
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none">
        <path
          d="M13 2 4 14h7l-1 8 10-14h-7l0-6z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );

  if (name === "doctor")
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none">
        <path
          d="M9 3h6v4a3 3 0 0 1-6 0V3z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M6 21v-2a6 6 0 0 1 12 0v2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M12 12v6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M9.5 15h5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );

  if (name === "hospital")
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none">
        <path
          d="M4 21V8a2 2 0 0 1 2-2h4V3h4v3h4a2 2 0 0 1 2 2v13"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M10 21v-6h4v6" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M8 10h2M14 10h2M8 13h2M14 13h2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );

  if (name === "shield")
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2 20 6v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9 12l2 2 4-5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );

  return (
    <svg className={common} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21s-8-5.2-9.6-11.2C1.4 6.2 3.8 3 7.3 3c2 0 3.4 1 4.7 2.4C13.3 4 14.7 3 16.7 3c3.5 0 5.9 3.2 4.9 6.8C20 15.8 12 21 12 21z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlowCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_18px_60px_rgba(0,0,0,0.55)]",
        "transition-transform duration-300 hover:-translate-y-1",
        className
      )}
    >
      <div className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-fuchsia-500/20 blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  );
}

function SectionTitle({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-6">
      <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
        <span className="text-cyan-300">{icon}</span>
        <span className="tracking-wide">MediNova Platform</span>
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}

export default function Page() {
  const sections = useMemo(
    () => ["home", "doctors", "hospitals", "diseases"],
    []
  );
  const active = useActiveSection(sections);

  const doctors: any[] = useMemo(
    () => [
      {
        id: "d1",
        name: "Dr. Ayesha Khan",
        specialty: "Cardiologist",
        experience: "10+ Years",
        rating: 4.8,
        hospital: "PulseCare Medical Center",
        availability: "Today • 6:00pm - 9:00pm",
        fee: 2500,
        tags: ["Heart", "ECG", "BP", "Chest Pain"],
      },
      {
        id: "d2",
        name: "Dr. Hamza Malik",
        specialty: "Dermatologist",
        experience: "7+ Years",
        rating: 4.6,
        hospital: "DermaNova Clinic",
        availability: "Tomorrow • 12:00pm - 4:00pm",
        fee: 1800,
        tags: ["Acne", "Skin", "Hair", "Allergy"],
      },
      {
        id: "d3",
        name: "Dr. Sara Iqbal",
        specialty: "Pediatrician",
        experience: "9+ Years",
        rating: 4.7,
        hospital: "KidsCare Hospital",
        availability: "Today • 4:00pm - 7:00pm",
        fee: 2000,
        tags: ["Child", "Fever", "Vaccines", "Nutrition"],
      },
      {
        id: "d4",
        name: "Dr. Usman Raza",
        specialty: "Neurologist",
        experience: "12+ Years",
        rating: 4.9,
        hospital: "NeuroPulse Institute",
        availability: "Sat • 2:00pm - 6:00pm",
        fee: 3500,
        tags: ["Migraine", "Stroke", "Nerves", "Sleep"],
      },
      {
        id: "d5",
        name: "Dr. Mariam Noor",
        specialty: "Gynecologist",
        experience: "8+ Years",
        rating: 4.7,
        hospital: "WomenWell Hospital",
        availability: "Mon • 5:00pm - 9:00pm",
        fee: 2200,
        tags: ["Pregnancy", "PCOS", "Care", "Wellness"],
      },
      {
        id: "d6",
        name: "Dr. Bilal Ahmed",
        specialty: "Orthopedic Surgeon",
        experience: "11+ Years",
        rating: 4.6,
        hospital: "OrthoPrime Hospital",
        availability: "Today • 7:00pm - 10:00pm",
        fee: 3000,
        tags: ["Back Pain", "Knee", "Bones", "Injury"],
      },
    ],
    []
  );

  const hospitals: any[] = useMemo(
    () => [
      {
        id: "h1",
        name: "PulseCare Medical Center",
        city: "Lahore",
        type: "Private",
        emergency: true,
        rating: 4.7,
        departments: ["Cardiology", "Radiology", "ICU", "General Surgery"],
      },
      {
        id: "h2",
        name: "NeuroPulse Institute",
        city: "Islamabad",
        type: "Specialized",
        emergency: true,
        rating: 4.8,
        departments: ["Neurology", "MRI", "Stroke Unit", "Rehab"],
      },
      {
        id: "h3",
        name: "KidsCare Hospital",
        city: "Karachi",
        type: "Specialized",
        emergency: true,
        rating: 4.6,
        departments: ["Pediatrics", "NICU", "Vaccination", "Lab"],
      },
      {
        id: "h4",
        name: "WomenWell Hospital",
        city: "Lahore",
        type: "Specialized",
        emergency: false,
        rating: 4.5,
        departments: ["Gynecology", "Ultrasound", "Maternity", "Emergency OB"],
      },
      {
        id: "h5",
        name: "CityCare General Hospital",
        city: "Faisalabad",
        type: "Public",
        emergency: true,
        rating: 4.2,
        departments: ["Emergency", "General Medicine", "Ortho", "Surgery"],
      },
      {
        id: "h6",
        name: "DermaNova Clinic",
        city: "Multan",
        type: "Private",
        emergency: false,
        rating: 4.4,
        departments: ["Dermatology", "Cosmetology", "Laser", "Pharmacy"],
      },
    ],
    []
  );

  const diseases: any[] = useMemo(
    () => [
      {
        id: "x1",
        name: "Hypertension (High BP)",
        category: "Cardio",
        symptoms: ["Headache", "Dizziness", "Blurred Vision", "Fatigue"],
        risk: "High",
        prevention: ["Low salt diet", "Walk daily", "Stress control", "Sleep 7-8h"],
        whenToSeeDoctor: [
          "BP above 140/90 repeatedly",
          "Chest pain",
          "Shortness of breath",
        ],
      },
      {
        id: "x2",
        name: "Diabetes Type 2",
        category: "Metabolic",
        symptoms: ["Thirst", "Frequent urination", "Slow healing", "Blurred vision"],
        risk: "High",
        prevention: ["Healthy weight", "Less sugar", "Exercise", "Regular checkups"],
        whenToSeeDoctor: [
          "Fasting sugar high",
          "Numbness in feet",
          "Vision changes",
        ],
      },
      {
        id: "x3",
        name: "Migraine",
        category: "Neuro",
        symptoms: ["Head pain", "Nausea", "Light sensitivity", "Aura"],
        risk: "Medium",
        prevention: ["Avoid triggers", "Hydration", "Sleep routine", "Less screen time"],
        whenToSeeDoctor: ["Worst headache ever", "Weakness", "Speech issues"],
      },
      {
        id: "x4",
        name: "Seasonal Allergy",
        category: "Respiratory",
        symptoms: ["Sneezing", "Itchy eyes", "Runny nose", "Cough"],
        risk: "Low",
        prevention: ["Mask in pollen", "Clean room", "Hydration", "Avoid smoke"],
        whenToSeeDoctor: ["Wheezing", "Asthma symptoms", "Severe swelling"],
      },
      {
        id: "x5",
        name: "PCOS",
        category: "Women Health",
        symptoms: ["Irregular periods", "Acne", "Weight gain", "Hair thinning"],
        risk: "Medium",
        prevention: ["Balanced diet", "Workout", "Sleep", "Regular gynae check"],
        whenToSeeDoctor: [
          "Very irregular cycles",
          "Severe pelvic pain",
          "Fertility concerns",
        ],
      },
      {
        id: "x6",
        name: "Back Pain (Mechanical)",
        category: "Ortho",
        symptoms: ["Lower back pain", "Stiffness", "Pain after sitting", "Muscle spasm"],
        risk: "Medium",
        prevention: ["Posture", "Stretching", "Core strength", "Lift properly"],
        whenToSeeDoctor: [
          "Leg numbness",
          "Loss of bladder control",
          "Severe injury",
        ],
      },
    ],
    []
  );

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"Doctors" | "Hospitals" | "Diseases">("Doctors");

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return doctors;
    return doctors.filter((d) => {
      const hay = `${d.name} ${d.specialty} ${d.hospital} ${d.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, doctors]);

  const filteredHospitals = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return hospitals;
    return hospitals.filter((h) => {
      const hay = `${h.name} ${h.city} ${h.type} ${h.departments.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, hospitals]);

  const filteredDiseases = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return diseases;
    return diseases.filter((x) => {
      const hay = `${x.name} ${x.category} ${x.symptoms.join(" ")} ${x.prevention.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, diseases]);

  const [modal, setModal] = useState<null | { title: string; body: React.ReactNode }>(null);

  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      const x = e.clientX;
      const y = e.clientY;
      glowRef.current.style.transform = `translate(${x - 250}px, ${y - 250}px)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="min-h-screen bg-[#05070f] text-white selection:bg-cyan-500/30">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_10%,rgba(34,211,238,0.16),transparent_60%),radial-gradient(900px_520px_at_90%_30%,rgba(99,102,241,0.14),transparent_55%),radial-gradient(1000px_600px_at_50%_100%,rgba(236,72,153,0.12),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent_20%,transparent_80%,rgba(255,255,255,0.03))]" />
        <div
          ref={glowRef}
          className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-gradient-to-r from-cyan-500/12 via-blue-500/10 to-fuchsia-500/12 blur-3xl transition-transform duration-75"
        />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:44px_44px]" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="/" className="group flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_25px_rgba(34,211,238,0.15)] transition-transform duration-300 group-hover:scale-[1.03]">
              <span className="text-cyan-300">
                <Icon name="heart" />
              </span>
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">MediNova</div>
              <div className="text-xs text-white/60">
                Doctors • Hospitals • Diseases
              </div>
            </div>
          </a>

          {/* Multi page + section links */}
          <nav className="hidden items-center gap-2 md:flex">
            <a
              href="/"
              className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200"
            >
              Home
            </a>
            <a
              href="/about"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
            >
              About
            </a>
            <a
              href="/contact"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
            >
              Contact
            </a>

            <div className="mx-1 h-6 w-px bg-white/10" />

            {["doctors", "hospitals", "diseases"].map((id) => {
              const label =
                id === "doctors" ? "Doctors" : id === "hospitals" ? "Hospitals" : "Diseases";
              const isActive = active === id;

              return (
                <button
                  key={id}
                  onClick={() => scrollToId(id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition-all",
                    isActive
                      ? "border border-cyan-400/30 bg-cyan-500/10 text-cyan-200"
                      : "border border-white/10 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <a
            href="/contact"
            className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold shadow-[0_18px_60px_rgba(34,211,238,0.18)] transition-transform hover:scale-[1.02]"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="mx-auto max-w-6xl px-4 pt-12 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              <span className="text-cyan-300">
                <Icon name="spark" />
              </span>
              Branded UI • No Packages • Next.js + Tailwind
            </div>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              MediNova —{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-fuchsia-300 bg-clip-text text-transparent">
                Doctors, Hospitals & Diseases
              </span>
              <br />
              in one premium platform.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Find top doctors, trusted hospitals, and disease guides with a smooth,
              modern UI — perfect for your portfolio.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                onClick={() => scrollToId("doctors")}
                className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold shadow-[0_18px_60px_rgba(34,211,238,0.22)] transition-transform hover:scale-[1.02]"
              >
                Explore Doctors
              </button>
              <button
                onClick={() => scrollToId("diseases")}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10"
              >
                Browse Diseases
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Verified Doctors", value: "120+" },
                { label: "Hospitals", value: "60+" },
                { label: "Disease Guides", value: "200+" },
                { label: "Fast Booking", value: "24/7" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="text-lg font-semibold">{s.value}</div>
                  <div className="mt-1 text-xs text-white/60">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Search card */}
          <GlowCard className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">Quick Search</div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <span className="text-cyan-300">
                  <Icon name="bolt" />
                </span>
                Instant Results
              </div>
            </div>

            <div className="mt-4">
              <div className="relative">
                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/60">
                  <Icon name="search" />
                </div>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search doctors, hospitals, diseases..."
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-11 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-cyan-400/40"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {(["Doctors", "Hospitals", "Diseases"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm transition",
                      tab === t
                        ? "border border-cyan-400/30 bg-cyan-500/10 text-cyan-200"
                        : "border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-3 rounded-3xl border border-white/10 bg-white/[0.03] p-4">
                {tab === "Doctors" && (
                  <div className="space-y-2">
                    {filteredDoctors.slice(0, 3).map((d) => (
                      <button
                        key={d.id}
                        onClick={() =>
                          setModal({
                            title: d.name,
                            body: (
                              <div className="space-y-4">
                                <div className="text-sm text-white/70">
                                  Specialty: <span className="text-white">{d.specialty}</span>
                                  <br />
                                  Hospital: <span className="text-white">{d.hospital}</span>
                                  <br />
                                  Experience: <span className="text-white">{d.experience}</span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                  {d.tags.map((t: string) => (
                                    <Pill key={t}>{t}</Pill>
                                  ))}
                                </div>

                                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                                  <div>
                                    <div className="text-sm font-semibold">Consultation Fee</div>
                                    <div className="text-xs text-white/60">{d.availability}</div>
                                  </div>
                                  <div className="text-lg font-semibold text-cyan-200">
                                    Rs {d.fee}
                                  </div>
                                </div>
                              </div>
                            ),
                          })
                        }
                        className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:bg-white/10"
                      >
                        <div>
                          <div className="text-sm font-semibold">{d.name}</div>
                          <div className="text-xs text-white/60">
                            {d.specialty} • {d.hospital}
                          </div>
                        </div>
                        <div className="text-right">
                          <StarRow value={d.rating} />
                          <div className="mt-1 text-xs text-white/60">Rs {d.fee}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {tab === "Hospitals" && (
                  <div className="space-y-2">
                    {filteredHospitals.slice(0, 3).map((h) => (
                      <button
                        key={h.id}
                        onClick={() =>
                          setModal({
                            title: h.name,
                            body: (
                              <div className="space-y-4">
                                <div className="text-sm text-white/70">
                                  City: <span className="text-white">{h.city}</span>
                                  <br />
                                  Type: <span className="text-white">{h.type}</span>
                                  <br />
                                  Emergency:{" "}
                                  <span className="text-white">
                                    {h.emergency ? "Available" : "Not available"}
                                  </span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                  {h.departments.map((d: string) => (
                                    <Pill key={d}>{d}</Pill>
                                  ))}
                                </div>
                              </div>
                            ),
                          })
                        }
                        className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:bg-white/10"
                      >
                        <div>
                          <div className="text-sm font-semibold">{h.name}</div>
                          <div className="text-xs text-white/60">
                            {h.city} • {h.type}
                          </div>
                        </div>
                        <div className="text-right">
                          <StarRow value={h.rating} />
                          <div className="mt-1 text-xs text-white/60">
                            {h.emergency ? "Emergency ✓" : "Emergency —"}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {tab === "Diseases" && (
                  <div className="space-y-2">
                    {filteredDiseases.slice(0, 3).map((x) => (
                      <button
                        key={x.id}
                        onClick={() =>
                          setModal({
                            title: x.name,
                            body: (
                              <div className="space-y-4">
                                <div className="text-sm text-white/70">
                                  Category: <span className="text-white">{x.category}</span>
                                  <br />
                                  Risk: <span className="text-white">{x.risk}</span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                  {x.symptoms.map((s: string) => (
                                    <Pill key={s}>{s}</Pill>
                                  ))}
                                </div>
                              </div>
                            ),
                          })
                        }
                        className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:bg-white/10"
                      >
                        <div>
                          <div className="text-sm font-semibold">{x.name}</div>
                          <div className="text-xs text-white/60">
                            {x.category} • Risk: {x.risk}
                          </div>
                        </div>
                        <div className="text-right text-xs text-white/60">Tap →</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <p className="mt-3 text-xs text-white/55">
                Tip: Search “heart”, “migraine”, “Lahore”, “acne”.
              </p>
            </div>
          </GlowCard>
        </div>
      </section>

      {/* DOCTORS */}
      <section id="doctors" className="mx-auto max-w-6xl px-4 pt-14 sm:pt-20">
        <SectionTitle
          icon={<Icon name="doctor" />}
          title="Top Doctors"
          subtitle="Choose doctors by specialty, rating, fee, and availability. Click any doctor for details."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map((d) => (
            <GlowCard key={d.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">{d.name}</div>
                  <div className="mt-1 text-xs text-white/60">
                    {d.specialty} • {d.experience}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                  <StarRow value={d.rating} />
                </div>
              </div>

              <div className="mt-4 text-sm text-white/70">
                <div className="flex items-center gap-2">
                  <span className="text-cyan-300">
                    <Icon name="hospital" />
                  </span>
                  <span>{d.hospital}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-cyan-300">
                    <Icon name="bolt" />
                  </span>
                  <span>{d.availability}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {d.tags.slice(0, 4).map((t: string) => (
                  <Pill key={t}>{t}</Pill>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <div className="text-xs text-white/60">Consultation</div>
                  <div className="text-lg font-semibold text-cyan-200">
                    Rs {d.fee}
                  </div>
                </div>

                <button
                  onClick={() =>
                    setModal({
                      title: d.name,
                      body: (
                        <div className="space-y-4">
                          <div className="text-sm text-white/70">
                            Specialty: <span className="text-white">{d.specialty}</span>
                            <br />
                            Hospital: <span className="text-white">{d.hospital}</span>
                            <br />
                            Experience: <span className="text-white">{d.experience}</span>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {d.tags.map((t: string) => (
                              <Pill key={t}>{t}</Pill>
                            ))}
                          </div>

                          <a
                            href="/contact"
                            className="block w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-center text-sm font-semibold"
                          >
                            Book Appointment →
                          </a>
                        </div>
                      ),
                    })
                  }
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:bg-white/10"
                >
                  View
                </button>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* HOSPITALS */}
      <section id="hospitals" className="mx-auto max-w-6xl px-4 pt-14 sm:pt-20">
        <SectionTitle
          icon={<Icon name="hospital" />}
          title="Trusted Hospitals"
          subtitle="Compare hospitals by city, type, emergency availability and departments."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHospitals.map((h) => (
            <GlowCard key={h.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">{h.name}</div>
                  <div className="mt-1 text-xs text-white/60">
                    {h.city} • {h.type}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                  <StarRow value={h.rating} />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Pill>
                  Emergency:{" "}
                  <span className={h.emergency ? "text-emerald-300" : "text-rose-300"}>
                    {h.emergency ? "Available" : "No"}
                  </span>
                </Pill>
                <Pill>{h.departments.length} Departments</Pill>
              </div>

              <div className="mt-4">
                <div className="text-xs text-white/60">Departments</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {h.departments.slice(0, 4).map((d: string) => (
                    <Pill key={d}>{d}</Pill>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <button
                  onClick={() =>
                    setModal({
                      title: h.name,
                      body: (
                        <div className="space-y-4">
                          <div className="text-sm text-white/70">
                            City: <span className="text-white">{h.city}</span>
                            <br />
                            Type: <span className="text-white">{h.type}</span>
                            <br />
                            Emergency:{" "}
                            <span className="text-white">
                              {h.emergency ? "Available" : "Not available"}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {h.departments.map((d: string) => (
                              <Pill key={d}>{d}</Pill>
                            ))}
                          </div>

                          <a
                            href="/contact"
                            className="block w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-center text-sm font-semibold"
                          >
                            Contact Hospital →
                          </a>
                        </div>
                      ),
                    })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:bg-white/10"
                >
                  View Details
                </button>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* DISEASES */}
      <section id="diseases" className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pb-24 sm:pt-20">
        <SectionTitle
          icon={<Icon name="shield" />}
          title="Diseases & Prevention"
          subtitle="Symptoms, prevention, and urgent warning signs. Click any disease to open full guide."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDiseases.map((x) => (
            <GlowCard key={x.id} className="p-5">
              <div className="text-sm font-semibold">{x.name}</div>
              <div className="mt-1 text-xs text-white/60">
                {x.category} • Risk:{" "}
                <span
                  className={cn(
                    "font-semibold",
                    x.risk === "High"
                      ? "text-rose-300"
                      : x.risk === "Medium"
                      ? "text-amber-300"
                      : "text-emerald-300"
                  )}
                >
                  {x.risk}
                </span>
              </div>

              <div className="mt-4">
                <div className="text-xs text-white/60">Common symptoms</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {x.symptoms.slice(0, 4).map((s: string) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>
              </div>

              <button
                onClick={() =>
                  setModal({
                    title: x.name,
                    body: (
                      <div className="space-y-4">
                        <div className="text-sm text-white/70">
                          Category: <span className="text-white">{x.category}</span>
                          <br />
                          Risk: <span className="text-white">{x.risk}</span>
                        </div>

                        <div>
                          <div className="text-sm font-semibold">Symptoms</div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {x.symptoms.map((s: string) => (
                              <Pill key={s}>{s}</Pill>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="text-sm font-semibold">Prevention</div>
                          <ul className="mt-2 space-y-2 text-sm text-white/70">
                            {x.prevention.map((p: string) => (
                              <li key={p} className="flex gap-2">
                                <span className="mt-[2px] text-cyan-300">•</span>
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <div className="text-sm font-semibold">When to see a doctor</div>
                          <ul className="mt-2 space-y-2 text-sm text-white/70">
                            {x.whenToSeeDoctor.map((w: string) => (
                              <li key={w} className="flex gap-2">
                                <span className="mt-[2px] text-rose-300">!</span>
                                <span>{w}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <a
                          href="/contact"
                          className="block w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-center text-sm font-semibold"
                        >
                          Contact / Appointment →
                        </a>
                      </div>
                    ),
                  })
                }
                className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:bg-white/10"
              >
                Open Full Guide
              </button>
            </GlowCard>
          ))}
        </div>

        <footer className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          © {new Date().getFullYear()} MediNova — Built with Next.js + Tailwind + TypeScript.
        </footer>
      </section>

      {/* MODAL */}
      {modal && (
        <div
          className="fixed inset-0 z-[999] grid place-items-center bg-black/60 px-4 backdrop-blur-sm"
          onMouseDown={() => setModal(null)}
        >
          <div
            onMouseDown={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#070a14] p-6 shadow-[0_25px_90px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-lg font-semibold">{modal.title}</div>
                <div className="mt-1 text-sm text-white/60">
                  Premium UI • Smooth UX
                </div>
              </div>

              <button
                onClick={() => setModal(null)}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
              >
                Close
              </button>
            </div>

            <div className="mt-5">{modal.body}</div>
          </div>
        </div>
      )}
    </main>
  );
}
