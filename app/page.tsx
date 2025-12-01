"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  Calendar,
  Star,
  CheckCircle2,
  Loader2,
  X,
  Globe,
  ChevronDown,
  Check,
  Linkedin,
  Mail,
  Flame,
  Activity,
  Dumbbell,
} from "lucide-react";

// --------------------------------------------------
// Animation presets
// --------------------------------------------------
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.28, ease: "easeOut" } },
};

const section: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.06 } },
};

// --------------------------------------------------
// Content
// --------------------------------------------------
const LOGOS = ["LinkedIn", "Women Techmakers", "YourStory", "Women in Product", "WeWork Labs", "Sheroes"] as const;

type Icon = React.ComponentType<React.SVGProps<SVGSVGElement>>;
type SelectOption = { label: string; value: string };

const HIGHLIGHTS = [
  { title: "Voice & presence", desc: "Calm your nerves, project warmth, and speak with grounded confidence.", Icon: ShieldCheck },
  { title: "Boundaries with grace", desc: "Scripts, micro-boundaries, and guilt-free no’s that protect your energy.", Icon: Activity },
  { title: "Self-worth rituals", desc: "Daily prompts, affirmations, and tiny wins that rewire how you see yourself.", Icon: Flame },
];

const PACKAGES = [
  {
    title: "Clarity reset (4 wks)", price: "₹12,500", desc: "Calm the overthinking, set gentle boundaries, and anchor a daily reset.", tags: ["Weekly 1:1", "Daily prompts", "Boundary scripts"],
  },
  {
    title: "Confidence sprint (8 wks)", price: "₹19,500", desc: "Presence coaching, voice practice, and real-life reps for meetings & socials.", tags: ["Voice drills", "Live role-play", "Support 5d"],
  },
  {
    title: "Leadership presence (12 wks)", price: "₹27,000", desc: "Advanced presence, influence, and self-worth foundations for career moves.", tags: ["Influence toolkit", "Weekly reviews", "Deep feedback"],
  },
];

const PROCESS = [
  { step: "01", title: "Listen & map", desc: "Understand your stressors, triggers, and the rooms you want to own.", Icon: ShieldCheck },
  { step: "02", title: "Unblock & reframe", desc: "Nervous-system calm, thought reframes, and boundary scripts.", Icon: Flame },
  { step: "03", title: "Practice & feedback", desc: "Role-play, voice drills, and real-world reps with gentle feedback.", Icon: Dumbbell },
  { step: "04", title: "Own the room", desc: "Weekly wins, reflection, and rituals that keep confidence steady.", Icon: Activity },
];

const TESTIMONIALS: Array<{ quote: string; name: string; role: string; avatar?: string }> = [
  {
    quote: "From shaky voice to leading client calls. The boundary scripts and voice drills changed how I carry myself.",
    name: "Priya Narang",
    role: "Consultant, 27",
  },
  {
    quote: "I stopped saying yes to everything. I feel calmer, and my team finally listens when I speak.",
    name: "Nidhi Sharma",
    role: "Product Manager, 30",
  },
  {
    quote: "Weekly role-plays made presenting feel doable. I walk into rooms without shrinking anymore.",
    name: "Ayesha Khan",
    role: "Marketing Lead, 25",
  },
];

const FAQ: Array<{ q: string; a: string }> = [
  { q: "Who is this for?", a: "Working women (20–35) who want more confidence, clearer boundaries, and a calmer mind." },
  { q: "How do sessions run?", a: "Weekly 1:1 (50–60 mins) on video plus voice-note support Mon–Fri for in-the-moment coaching." },
  { q: "Will we do role-play?", a: "Yes. We practice real scenarios—presentations, tough conversations, interviews—until they feel natural." },
  { q: "How soon do results show?", a: "Most feel calmer within 2 weeks; lasting change comes with weekly practice over 6–12 weeks." },
];

// --------------------------------------------------
// Utility: non-native, accessible Select (no deps)
// --------------------------------------------------
function classNames(...xs: Array<string | false | undefined>) {
  return xs.filter(Boolean).join(" ");
}

function useOnClickOutside<T extends HTMLElement>(
  ref: React.RefObject<T | null> | React.MutableRefObject<T | null>,
  cb: () => void
) {
  React.useEffect(() => {
    function handler(e: MouseEvent) {
      const el = ref.current as T | null;
      if (!el) return;
      if (!el.contains(e.target as Node)) cb();
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, cb]);
}

function Avatar({ src, name, size = 36 }: { src?: string; name: string; size?: number }) {
  const [broken, setBroken] = React.useState(false);
  if (src && !broken) {
    return (
      <Image
        src={src}
        alt={name}
        width={size}
        height={size}
        onError={() => setBroken(true)}
        className="h-9 w-9 rounded-full object-cover ring-2 ring-white/80"
      />
    );
  }
  return (
    <img
      src={`https://randomuser.me/api/portraits/women/${Math.abs(name.length * 17) % 90}.jpg`}
      alt={name}
      width={size}
      height={size}
      className="h-9 w-9 rounded-full object-cover ring-2 ring-white/80"
    />
  );
}

interface CustomSelectProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  hasError?: boolean;
}

function CustomSelect({ name, value, onChange, options, placeholder = "Select…", className, hasError }: CustomSelectProps) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<number>(() => Math.max(0, options.findIndex(o => o.value === value)));
  const btnRef = React.useRef<HTMLButtonElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);

  useOnClickOutside(listRef, () => setOpen(false));

  React.useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index='${active}']`);
    el?.focus();
  }, [open, active]);

  const selectAt = (idx: number) => {
    const opt = options[idx];
    if (!opt) return;
    onChange(opt.value);
    setActive(idx);
    setOpen(false);
    btnRef.current?.focus();
  };

  const label = options.find(o => o.value === value)?.label ?? "";

  return (
    <div className={classNames("relative", className)}>
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${name}-listbox`}
        onClick={() => setOpen(o => !o)}
        className={classNames(
          "w-full rounded-xl border bg-white/90 px-3 py-2 text-left focus:outline-none focus:ring-2 focus:ring-[#e63c6f] focus:ring-offset-1",
          hasError ? "border-red-300" : "border-rose-200/60"
        )}
      >
        <span className={classNames("block truncate", !label && "text-black/40")}>{label || placeholder}</span>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/50" />
      </button>

      {open && (
        <div
          ref={listRef}
          id={`${name}-listbox`}
          role="listbox"
          tabIndex={-1}
          className="absolute z-[70] mt-2 max-h-64 w-full overflow-auto rounded-xl border border-rose-200/60 bg-white p-1 shadow-lg"
        >
          {options.map((opt, i) => {
            const selected = opt.value === value;
            return (
              <button
                type="button"
                role="option"
                aria-selected={selected}
                data-index={i}
                key={opt.value}
                onClick={() => selectAt(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") { e.preventDefault(); selectAt(i); }
                  if (e.key === "Escape") { e.preventDefault(); setOpen(false); btnRef.current?.focus(); }
                  if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => Math.min(options.length - 1, a + 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => Math.max(0, a - 1)); }
                }}
                className={classNames(
                  "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm",
                  selected ? "bg-accent/10" : "hover:bg-black/5 focus:bg-black/5"
                )}
              >
                <span className="truncate">{opt.label}</span>
                {selected && <Check className="h-4 w-4 text-accent" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Booking utilities
const WORK_START_HOUR = 9;
const WORK_END_HOUR = 18;
const TIME_STEP_MIN = 30;

function pad(n: number) { return String(n).padStart(2, "0"); }
function formatTimeLabel(h: number, m: number) {
  const am = h < 12;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${pad(m)} ${am ? "AM" : "PM"}`;
}
function generateTimeSlots(): SelectOption[] {
  const out: SelectOption[] = [];
  for (let h = WORK_START_HOUR; h < WORK_END_HOUR; h++) {
    for (let m = 0; m < 60; m += TIME_STEP_MIN) {
      const label = formatTimeLabel(h, m);
      const value = `${pad(h)}:${pad(m)}`;
      out.push({ label, value });
    }
  }
  return out;
}
const TIME_OPTIONS = generateTimeSlots();
function todayLocalISO() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function nextSlotValueNow(): string | null {
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes();
  if (h >= WORK_END_HOUR) return null;
  if (h < WORK_START_HOUR) return `${pad(WORK_START_HOUR)}:00`;
  const rem = m % TIME_STEP_MIN;
  if (rem > 0) m = m + (TIME_STEP_MIN - rem);
  if (m === 60) { h += 1; m = 0; }
  if (h >= WORK_END_HOUR) return null;
  return `${pad(h)}:${pad(m)}`;
}
function filteredTimesForDate(dateStr: string): SelectOption[] {
  if (!dateStr) return TIME_OPTIONS;
  if (dateStr !== todayLocalISO()) return TIME_OPTIONS;
  const min = nextSlotValueNow();
  if (!min) return [];
  return TIME_OPTIONS.filter(o => o.value >= min);
}

const TIMEZONE_OPTIONS: SelectOption[] = [
  { value: "Asia/Kolkata", label: "Asia/Kolkata (IST)" },
  { value: "America/New_York", label: "America/New_York (ET)" },
  { value: "America/Los_Angeles", label: "America/Los_Angeles (PT)" },
  { value: "Europe/London", label: "Europe/London (UK)" },
  { value: "Europe/Paris", label: "Europe/Paris (CET)" },
  { value: "Asia/Singapore", label: "Asia/Singapore (SGT)" },
  { value: "Australia/Sydney", label: "Australia/Sydney (AET)" },
  { value: "UTC", label: "UTC" },
];

const DURATION_OPTIONS: SelectOption[] = [
  { value: "30", label: "30 minutes" },
  { value: "45", label: "45 minutes" },
  { value: "60", label: "60 minutes" },
];

// --------------------------------------------------
// Page
// --------------------------------------------------
export default function Page() {
  const validateEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const [isModalOpen, setModalOpen] = React.useState(false);
  const [booking, setBooking] = React.useState({
    name: "",
    email: "",
    timezone: "",
    date: "",
    time: "",
    duration: "30",
    notes: "",
  });
  const [bookingStatus, setBookingStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [bookingError, setBookingError] = React.useState("");
  const modalRef = React.useRef<HTMLDivElement>(null);

  const openModal = () => {
    setBookingStatus("idle");
    setBookingError("");
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  const onBookingChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setBooking((b) => ({ ...b, [name]: value }));
  };

  const timeOptions = React.useMemo(() => filteredTimesForDate(booking.date), [booking.date]);

  React.useEffect(() => {
    if (!booking.time) return;
    if (!timeOptions.find(o => o.value === booking.time)) {
      setBooking(b => ({ ...b, time: "" }));
    }
  }, [booking.date]);

  async function handleBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBookingError("");

    const okName = booking.name.trim().length >= 2;
    const okEmail = validateEmail(booking.email);
    const okTZ = booking.timezone.trim().length > 0;
    const okDate = !!booking.date;
    const okTime = !!booking.time;

    if (!(okName && okEmail && okTZ && okDate && okTime)) {
      setBookingStatus("error");
      setBookingError(
        !okName
          ? "Please enter your full name."
          : !okEmail
          ? "Please enter a valid email."
          : !okTZ
          ? "Please select your time zone."
          : !okDate
          ? "Choose a date."
          : "Choose a time within working hours."
      );
      return;
    }

    const [hh, mm] = booking.time.split(":").map(Number);
    const withinHours = hh >= WORK_START_HOUR && (hh < WORK_END_HOUR || (hh === WORK_END_HOUR && mm === 0));
    if (!withinHours) {
      setBookingStatus("error");
      setBookingError("Please choose a time between 9:00 and 18:00.");
      return;
    }
    if (booking.date === todayLocalISO()) {
      const min = nextSlotValueNow();
      if (!min || booking.time < min) {
        setBookingStatus("error");
        setBookingError("That time today has already passed. Pick a later slot or another day.");
        return;
      }
    }

    if (booking.date === todayLocalISO() && timeOptions.length === 0) {
      setBookingStatus("error");
      setBookingError("No remaining slots today. Please pick another date.");
      return;
    }

    setBookingStatus("submitting");
    await new Promise((r) => setTimeout(r, 1000));
    setBookingStatus("success");
  }

  React.useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])"
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    setTimeout(() => {
      modalRef.current?.querySelector<HTMLElement>("input, [role='listbox'], textarea, button")?.focus();
    }, 0);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [isModalOpen]);

  return (
    <main className="relative">
      <header className="sticky top-0 z-50 border-b border-rose-200/60 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/75">
        <div className="container mx-auto flex h-14 items-center justify-between px-6">
          <a href="#" className="inline-flex items-center gap-2 font-semibold">
            <Sparkles className="h-4 w-4 text-accent" />
            <span>Drishti Arora</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-[rgb(var(--muted))] sm:flex">
            <a href="#work" className="hover:text-black">Clients</a>
            <a href="#packages" className="hover:text-black">Programs</a>
            <a href="#how" className="hover:text-black">Method</a>
            <a href="#faq" className="hover:text-black">FAQ</a>
            <button type="button" onClick={openModal} className="btn-primary">Book a consult</button>
          </nav>
          <button type="button" onClick={openModal} className="btn-ghost px-3 py-1 sm:hidden">Book</button>
        </div>
      </header>

      {/* HERO */}
      <section className="container mx-auto px-6 py-16 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <motion.div variants={section} initial="hidden" animate="show" className="text-center lg:text-left lg:max-w-2xl">
            <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-rose-700/80">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> 28 · Drishti Arora · Confidence Coach · India
            </motion.span>
            <motion.h1 variants={fadeInUp} className="mx-auto lg:mx-0 mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              From overthinking to owning every room you walk into.
            </motion.h1>
            <motion.p variants={fadeInUp} className="mx-auto lg:mx-0 mt-3 max-w-2xl text-[rgb(var(--muted))]">
              Confidence and self-worth coaching for working women (20–35). We quiet the overthinking, build gentle boundaries, and practice your voice until it feels natural.
            </motion.p>
            <motion.ul variants={fadeInUp} className="mx-auto lg:mx-0 mt-4 grid gap-2 text-left text-sm text-[rgb(var(--muted))] max-w-2xl">
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-accent" /> Calm the overthinking with simple breath + body cues before you speak.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-accent" /> Boundary scripts that sound like you—kind, clear, and guilt-free.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-accent" /> Weekly role-plays so your voice, words, and posture feel natural in any room.</li>
            </motion.ul>

            <motion.div variants={fadeInUp} className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <button type="button" onClick={openModal} className="btn-primary h-12 px-5 shadow-lg shadow-rose-200/70">
                Book a consult <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#packages" className="btn-ghost h-12 px-5 shadow-sm shadow-rose-100/60">View programs</a>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-7 grid gap-4 sm:grid-cols-3">
              {[{ label: "Sessions", value: "Weekly 1:1" }, { label: "Support", value: "Voice notes 5d" }, { label: "Focus", value: "Confidence · Boundaries" }].map((item) => (
                <div
                  key={item.label}
                  className="card relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-2xl border border-rose-200/60 bg-white p-5 text-left shadow-[0_12px_38px_-18px_rgba(230,60,111,0.28)]"
                >
                  <div className="text-[11px] uppercase tracking-[0.2em] text-rose-500/80">{item.label}</div>
                  <div className="mt-1 text-xl font-semibold text-slate-900">{item.value}</div>
                  <div className="mt-3 h-1 rounded-full bg-gradient-to-r from-rose-200 via-rose-400 to-rose-500" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-rose-200/60 to-transparent" aria-hidden />
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div variants={fadeInUp} className="mx-auto w-full max-w-2xl self-start">
            <div className="relative overflow-hidden rounded-3xl border border-rose-200/60 bg-white/90 p-4 shadow-sm backdrop-blur">
              <div className="absolute inset-0 bg-[radial-gradient(420px_260px_at_50%_0%,rgba(249,213,224,0.3),transparent_70%)]" aria-hidden />
              <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-white via-rose-50 to-white">
                <Image
                  src="/coach/coach_meera.jpg"
                  alt="Drishti Arora — confidence coach"
                  width={960}
                  height={1200}
                  priority
                  className="h-auto w-full max-h-[720px] object-cover saturate-[1.08] brightness-[1.06]"
                  sizes="(min-width: 1024px) 620px, 92vw"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.18) 55%, rgba(255,243,245,0.32) 100%)",
                  }}
                  aria-hidden
                />

                <div className="absolute left-4 top-4 rounded-xl bg-white/95 p-3 text-sm shadow-lg ring-1 ring-rose-200/80 backdrop-blur">
                  <div className="flex items-center justify-between text-xs text-rose-700">
                    <span className="font-medium text-slate-900">Today’s focus</span>
                    <Sparkles className="h-3.5 w-3.5 text-accent" />
                  </div>
                  <div className="mt-2 space-y-1 text-xs text-rose-800/80">
                    <div className="flex items-center gap-2"><Activity className="h-3.5 w-3.5 text-accent" /> Voice warm-up + presence drill</div>
                    <div className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-accent" /> Boundary script for today’s meeting</div>
                    <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-accent" /> Evening self-worth reset</div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 rounded-xl bg-white/95 p-3 text-sm shadow-lg ring-1 ring-rose-200/80 backdrop-blur">
                  <div className="text-[11px] uppercase tracking-[0.08em] text-rose-700/80">Next slot</div>
                  <div className="mt-1 flex items-center gap-2 text-slate-900">
                    <PhoneCall className="h-4 w-4 text-accent" /> Thu · 7:00 PM · Presence coaching
                  </div>
                  <div className="mt-1 text-xs text-rose-800/80">Role-play + calm nervous system</div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 text-xs text-[rgb(var(--muted))]">
                <div className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent" /> 300+ women coached
                </div>
                <div className="inline-flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-accent" /> Voice notes support Mon–Fri
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LOGOS */}
      <section className="container mx-auto px-6 py-12" id="work">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-[rgb(var(--muted))]">
          {LOGOS.map((name) => (
            <span key={name} className="inline-flex items-center gap-1 rounded-full border border-rose-200/60 bg-white/80 px-3 py-1 text-slate-800">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" /> {name}
            </span>
          ))}
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="container mx-auto px-6 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Confidence coaching for working women</h2>
          <p className="mx-auto mt-2 max-w-2xl text-[rgb(var(--muted))]">Calmer mind, kinder self-talk, and a voice that feels natural in every room.</p>
        </div>
        <motion.ul variants={section} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="mt-6 grid gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map(({ title, desc, Icon }) => (
            <motion.li key={title} variants={fadeInUp} className="card p-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-lg bg-accent/10 p-2 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-[rgb(var(--muted))]">{desc}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="container mx-auto px-6 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Pick a path or build your own</h2>
          <p className="mx-auto mt-2 max-w-2xl text-[rgb(var(--muted))]">Confidence, boundaries, and gentle daily practices tailored to your life and career.</p>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <div key={p.title} className="card flex flex-col gap-4 p-6 shadow-[0_20px_56px_-26px_rgba(230,60,111,0.25)] h-full">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-rose-800">{p.price}</span>
              </div>
              <p className="text-sm text-[rgb(var(--muted))]">{p.desc}</p>
              <div className="flex flex-wrap gap-2 text-xs text-rose-700">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-rose-50 px-3 py-1 ring-1 ring-rose-100">{t}</span>
                ))}
              </div>
              <div className="mt-auto">
                <button onClick={openModal} className="btn-ghost w-full justify-center">Book this</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="how" className="container mx-auto px-6 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">How we flow</h2>
          <p className="mx-auto mt-2 max-w-2xl text-[rgb(var(--muted))]">A simple loop from diagnosis to consistent improvement.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map(({ step, title, desc, Icon }) => (
            <div key={step} className="card p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[rgb(var(--muted))]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-[#b45309]">{step}</span>
                <Icon className="h-4 w-4 text-accent" />
              </div>
              <h3 className="mt-2 text-sm font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-[rgb(var(--muted))]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-6 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Client love</h2>
          <p className="mx-auto mt-2 max-w-2xl text-[rgb(var(--muted))]">Notes from women who now show up calmly, speak clearly, and back themselves.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <blockquote key={i} className="card p-5 border-rose-200/60 bg-white text-slate-900">
              <div className="flex items-center gap-3">
                <Avatar src={t.avatar} name={t.name} />
                <div>
                  <div className="text-sm font-medium text-slate-900">{t.name}</div>
                  <div className="text-xs text-[rgb(var(--muted))]">{t.role}</div>
                </div>
              </div>
              <p className="mt-3 text-[16px] leading-7 text-slate-900 font-medium">“{t.quote}”</p>
              <div className="mt-2 flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container mx-auto px-6 py-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">FAQ</h2>
          <p className="mx-auto mt-2 max-w-2xl text-[rgb(var(--muted))]">Quick answers so you know how we’ll work together.</p>
        </div>
        <div className="mx-auto mt-6 max-w-3xl space-y-3">
          {FAQ.map((item, i) => (
            <details key={i} className="group rounded-xl border border-rose-200/60 bg-white p-4 backdrop-blur-sm text-slate-900">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold">
                <span>{item.q}</span>
                <span className="text-[rgb(var(--muted))] group-open:hidden">+</span>
                <span className="text-[rgb(var(--muted))] hidden group-open:inline">−</span>
              </summary>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA / CONTACT */}
      <section id="contact" className="container mx-auto px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-rose-200/60 bg-white/90 p-6 backdrop-blur-sm text-slate-900">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <div>
              <h2 className="text-2xl font-semibold">Book your slot</h2>
              <p className="mt-1 text-sm text-[rgb(var(--muted))]">Share where you’re stuck, your schedule, and what you want to feel instead. I’ll confirm availability and next steps.</p>
            </div>
            <button type="button" onClick={openModal} className="btn-primary w-full justify-center sm:w-auto">
              <PhoneCall className="h-4 w-4" /> Book a consult
            </button>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          aria-hidden={!isModalOpen}
        >
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="w-full max-w-lg rounded-2xl border border-rose-200/60 bg-white p-6 text-slate-900 shadow-xl backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-title"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 id="book-title" className="text-lg font-semibold">Book a consult with Drishti Arora</h3>
                <p className="mt-1 text-sm text-[rgb(var(--muted))]">Pick a time that works. You’ll get a calendar invite with a video link. (Demo flow)</p>
              </div>
              <button type="button" onClick={closeModal} className="btn-ghost px-2 py-1" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={handleBooking} noValidate>
              {bookingStatus === "error" && (
                <div className="sm:col-span-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{bookingError}</div>
              )}

              <label className="text-sm">
                <span className="font-medium">Name</span>
                <input
                  name="name"
                  value={booking.name}
                  onChange={onBookingChange}
                  required
                  className={`mt-1 w-full rounded-xl border px-3 py-2 bg-white/95 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#e63c6f] focus:ring-offset-1 ${
                    bookingStatus === "error" && booking.name.trim().length < 2 ? "border-red-300" : "border-white/20"
                  }`}
                  placeholder="Your name"
                />
              </label>

              <label className="text-sm">
                <span className="font-medium">Email</span>
                <input
                  type="email"
                  name="email"
                  value={booking.email}
                  onChange={onBookingChange}
                  required
                  className={`mt-1 w-full rounded-xl border px-3 py-2 bg-white/95 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#e63c6f] focus:ring-offset-1 ${
                    bookingStatus === "error" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email) ? "border-red-300" : "border-white/20"
                  }`}
                  placeholder="you@example.com"
                />
              </label>

              <div className="sm:col-span-2 grid gap-3 sm:grid-cols-2">
                <label className="text-sm">
                  <span className="font-medium">Time zone</span>
                  <CustomSelect
                    name="timezone"
                    value={booking.timezone}
                    onChange={(v) => setBooking(b => ({ ...b, timezone: v }))}
                    options={TIMEZONE_OPTIONS}
                    placeholder="Select…"
                    hasError={bookingStatus === "error" && !booking.timezone}
                    className="mt-1"
                  />
                </label>

                <label className="text-sm">
                  <span className="font-medium">Date</span>
                  <input
                    type="date"
                    name="date"
                    value={booking.date}
                    min={todayLocalISO()}
                    onChange={onBookingChange}
                    required
                  className={`mt-1 w-full rounded-xl border px-3 py-2 bg-white/95 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#e63c6f] focus:ring-offset-1 ${
                      bookingStatus === "error" && !booking.date ? "border-red-300" : "border-white/20"
                    }`}
                  />
                </label>
              </div>

              <div className="sm:col-span-2 grid gap-3 sm:grid-cols-2">
                <label className="text-sm">
                  <span className="font-medium">Time</span>
                  <CustomSelect
                    name="time"
                    value={booking.time}
                    onChange={(v) => setBooking(b => ({ ...b, time: v }))}
                    options={timeOptions}
                    placeholder="Select a slot (09:00–18:00)"
                    hasError={bookingStatus === "error" && !booking.time}
                    className="mt-1"
                  />
                  {booking.date === todayLocalISO() && (
                    <p className="mt-1 text-xs text-[rgb(var(--muted))]">
                      {timeOptions.length > 0 ? "Showing only remaining slots for today." : "No remaining slots today — please pick another date."}
                    </p>
                  )}
                </label>

                <label className="text-sm">
                  <span className="font-medium">Duration</span>
                  <CustomSelect
                    name="duration"
                    value={booking.duration}
                    onChange={(v) => setBooking(b => ({ ...b, duration: v }))}
                    options={DURATION_OPTIONS}
                    className="mt-1"
                  />
                </label>
              </div>

              <label className="sm:col-span-2 text-sm">
                <span className="font-medium">Notes (optional)</span>
                <textarea
                  name="notes"
                  value={booking.notes}
                  onChange={onBookingChange}
                  rows={3}
                  className="mt-1 w-full rounded-xl border border-white/20 bg-white/95 text-slate-900 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#e63c6f] focus:ring-offset-1"
                  placeholder="Share where you feel stuck and the rooms you want to own."
                />
              </label>

              <div className="sm:col-span-2 mt-2 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-center sm:text-left text-xs text-[rgb(var(--muted))]"><Globe className="mr-1 inline h-3.5 w-3.5 text-accent" />Times are interpreted in your selected time zone.</p>
                <button
                  className="btn-primary inline-flex w-full items-center justify-center whitespace-nowrap sm:w-auto"
                  disabled={bookingStatus === "submitting"}
                >
                  {bookingStatus === "submitting" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Booking…
                    </>
                  ) : (
                    <>
                      Book consult <Calendar className="ml-2 h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

              <p className="sr-only" aria-live="polite">
                {bookingStatus === "submitting" ? "Booking…" : bookingStatus === "error" ? bookingError : ""}
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}

      <footer className="mt-16 border-t border-rose-200/60 bg-white/85 backdrop-blur">
        <div className="container mx-auto grid justify-items-center text-center gap-8 px-6 py-10 sm:grid-cols-3 sm:justify-items-start sm:text-left">
          <div>
            <div className="inline-flex items-center gap-2 font-semibold text-slate-900"><Sparkles className="h-4 w-4 text-accent" /> Drishti Arora</div>
            <p className="mt-2 max-w-xs text-sm text-[rgb(var(--muted))]">Confidence & self-worth coach helping working women speak up, set boundaries, and own every room.</p>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-slate-900">Navigate</div>
            <ul className="mt-2 space-y-2 text-[rgb(var(--muted))]">
              <li><a className="hover:text-black" href="#work">Clients</a></li>
              <li><a className="hover:text-black" href="#packages">Programs</a></li>
              <li><a className="hover:text-black" href="#faq">FAQ</a></li>
              <li><button className="hover:text-black" onClick={openModal}>Book a consult</button></li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-slate-900">Connect</div>
            <ul className="mt-2 flex justify-center sm:justify-start gap-3 text-[rgb(var(--muted))]">
              <li><a href="#" aria-label="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-200/60 hover:bg-rose-50"><Linkedin className="h-4 w-4" /></a></li>
              <li><a href="#" aria-label="Email" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-200/60 hover:bg-rose-50"><Mail className="h-4 w-4" /></a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-rose-200/60 py-4 text-center text-xs text-[rgb(var(--muted))]">
          © {new Date().getFullYear()} Drishti Arora. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
