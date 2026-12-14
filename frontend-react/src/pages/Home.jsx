import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Check, ChevronDown, Mail, MessageSquare } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Badge,
  Button,
  Card,
  Eyebrow,
  ProgressBar,
  Reveal,
  Rupee,
  ScoreRing,
  SectionHeader,
} from "../components/ui";

const SUPPORT_EMAIL = "luckygaikwad62@gmail.com";

const TICKER_ITEMS = [
  "ATS score",
  "Skill-gap analysis",
  "Job matching",
  "Cover letters",
  "Mock interviews",
  "Application tracker",
  "Campus dashboard",
];

const HOW_STEPS = [
  {
    num: "01",
    title: "Upload your resume",
    desc: "Drop in a PDF or Word file, then paste the job description you're aiming for.",
    tags: ["PDF", "DOCX"],
  },
  {
    num: "02",
    title: "See what a recruiter's system sees",
    desc: "An ATS score, the keywords you're missing, and line-by-line feedback on phrasing and structure.",
    tags: ["ATS score", "Skill gaps", "Job match"],
  },
  {
    num: "03",
    title: "Fix it, then practise for the interview",
    desc: "Generate a tailored cover letter, track your applications, and rehearse with a mock interview.",
    tags: ["Cover letter", "Tracker", "Mock interview"],
  },
];

const INTERVIEW_Q = "Tell me about a project where you improved performance.";
const INTERVIEW_A =
  "I rebuilt our dashboard in React and cut page load time by 38%. I profiled the slow screens first, then removed repeated API calls and lazy-loaded heavy charts.";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    tagline: "Try it before you commit",
    features: ["3 resume analyses", "Basic ATS score", "1 job match / month"],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/ month",
    tagline: "For active job seekers",
    features: [
      "Unlimited resume analyses",
      "AI cover letter generator",
      "Unlimited job matching",
      "Mock interview simulator",
      "Application tracker",
    ],
    cta: "Upgrade to Pro",
    highlight: true,
  },
  {
    name: "Campus",
    price: "Custom",
    period: "per institute",
    tagline: "For colleges & placement cells",
    features: [
      "Bulk student seats",
      "Placement-cell dashboard",
      "Priority support",
      "Custom onboarding",
    ],
    cta: "Talk to us",
    highlight: false,
  },
];

const blogPosts = [
  {
    title: "5 resume mistakes that get you auto-rejected by ATS",
    tag: "ATS Tips",
  },
  {
    title: "How to tailor one resume for ten different job descriptions",
    tag: "Career Strategy",
  },
  {
    title: "What recruiters actually look at in the first 7 seconds",
    tag: "Hiring Insights",
  },
];

const aboutPoints = [
  {
    title: "Built for job seekers",
    desc: "CareerPilot turns a plain resume into a clear score, a skills gap list, and concrete next steps.",
  },
  {
    title: "One workspace",
    desc: "Resume analysis, cover letters, job matching, mock interviews and an application tracker, all in one place.",
  },
  {
    title: "Made for campuses too",
    desc: "Placement cells can see how their students' resumes are performing and where they need help.",
  },
];

const faqs = [
  {
    q: "What is an ATS score?",
    a: "Applicant-tracking systems scan resumes for keywords, structure and formatting before a recruiter reads them. Your ATS score estimates how well your resume would pass that first scan.",
  },
  {
    q: "How many resumes can I analyze for free?",
    a: "The Free plan includes 3 resume analyses. After that you can upgrade to Pro for unlimited analyses.",
  },
  {
    q: "Which file formats are supported?",
    a: "Upload your resume as a PDF. Text-based PDFs give the most accurate results.",
  },
  {
    q: "Is my resume data safe?",
    a: "Your resume is used only to generate your analysis. You can delete past analyses any time from the History page. See the Privacy section below for details.",
  },
  {
    q: "Does a high score guarantee an interview?",
    a: "No. The score is guidance to help you improve your resume. Hiring decisions depend on many other factors.",
  },
  {
    q: "How do I contact support or give feedback?",
    a: "Use the Feedback button in the footer or the Contact section and email us. We read every message.",
  },
];

function MockInterviewCard() {
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const startedRef = useRef(false);
  const [question, setQuestion] = useState(reduced ? INTERVIEW_Q : "");
  const [answer, setAnswer] = useState(reduced ? INTERVIEW_A : "");
  const [typingAnswer, setTypingAnswer] = useState(false);
  const [showFeedback, setShowFeedback] = useState(Boolean(reduced));

  useEffect(() => {
    if (reduced) return;

    const node = cardRef.current;
    if (!node) return;

    let cancelled = false;
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function runSequence() {
      for (let i = 1; i <= INTERVIEW_Q.length; i += 1) {
        if (cancelled) return;
        setQuestion(INTERVIEW_Q.slice(0, i));
        await sleep(26);
      }
      await sleep(320);
      if (cancelled) return;
      setTypingAnswer(true);
      for (let i = 1; i <= INTERVIEW_A.length; i += 1) {
        if (cancelled) return;
        setAnswer(INTERVIEW_A.slice(0, i));
        await sleep(15);
      }
      if (cancelled) return;
      setTypingAnswer(false);
      setShowFeedback(true);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          io.disconnect();
          runSequence();
        }
      },
      { threshold: 0.35 }
    );

    io.observe(node);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [reduced]);

  const shownQuestion = reduced ? INTERVIEW_Q : question;
  const shownAnswer = reduced ? INTERVIEW_A : answer;
  const shownTyping = reduced ? false : typingAnswer;
  const shownFeedback = reduced ? true : showFeedback;

  return (
    <div
      ref={cardRef}
      className="rounded-[18px] bg-surface p-6 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-center justify-between border-b border-line pb-3.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
        <span>Question 2 of 5</span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-[7px] w-[7px] rounded-full bg-red-600 animate-pulse"
            aria-hidden="true"
          />
          Practising
        </span>
      </div>

      <p className="mt-4 mb-3 min-h-[58px] font-serif text-[25px] leading-[1.15] tracking-[-0.01em] text-ink">
        {shownQuestion}
      </p>

      <div
        className={`min-h-[96px] rounded-[12px] bg-paper px-4 py-3.5 text-[14px] leading-[1.6] text-ink-2 ${
          shownTyping ? "typing-caret" : ""
        }`}
      >
        {shownAnswer}
      </div>

      <div
        className={`mt-4 grid gap-3 transition-all duration-700 ${
          shownFeedback ? "translate-y-0 opacity-100" : "translate-y-2.5 opacity-0"
        }`}
      >
        <div className="grid grid-cols-[88px_1fr_32px] items-center gap-3 text-[13px]">
          <span className="text-ink-2">Clarity</span>
          <ProgressBar value={shownFeedback ? 80 : 0} color="blue" />
          <span className="text-right font-mono text-[12px] text-ink">8</span>
        </div>
        <div className="grid grid-cols-[88px_1fr_32px] items-center gap-3 text-[13px]">
          <span className="text-ink-2">Structure</span>
          <ProgressBar value={shownFeedback ? 70 : 0} color="blue" />
          <span className="text-right font-mono text-[12px] text-ink">7</span>
        </div>
        <div className="grid grid-cols-[88px_1fr_32px] items-center gap-3 text-[13px]">
          <span className="text-ink-2">Relevance</span>
          <ProgressBar value={shownFeedback ? 90 : 0} color="blue" />
          <span className="text-right font-mono text-[12px] text-ink">9</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-paper text-ink font-sans">
      <Navbar isHome />

      {/* HERO */}
      <section className="relative overflow-hidden pt-[118px] pb-[60px] md:pt-[150px] md:pb-[70px]" id="top">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 70% 60% at 70% 40%, #000 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 70% 40%, #000 20%, transparent 75%)",
          }}
        />

        <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
          <div>
            <Eyebrow dot className="mb-6">
              AI resume analyzer
            </Eyebrow>

            <h1 className="font-serif text-[46px] leading-[0.96] tracking-[-0.025em] text-ink sm:text-[68px] lg:text-[92px]">
              <span className="hero-line">
                <span>Chart a clearer</span>
              </span>
              <span className="hero-line hero-line-2">
                <span>path to your</span>
              </span>
              <span className="hero-line hero-line-3">
                <span>
                  <em className="italic text-brand">next role.</em>
                </span>
              </span>
            </h1>

            <p className="hero-fade-1 mt-7 max-w-[470px] text-[17px] leading-relaxed text-ink-2 sm:text-[18px]">
              Get an instant read on your ATS score, missing skills, and the fastest path to an
              interview — for candidates applying across India, the US, and the UK.
            </p>

            <div className="hero-fade-2 mt-8 flex flex-wrap items-center gap-3">
              <Button variant="blue" size="lg" arrow onClick={() => navigate("/signup")}>
                Analyze your resume — free
              </Button>
              <Button variant="line" size="lg" onClick={() => navigate("/login")}>
                Log in
              </Button>
            </div>

            <p className="hero-fade-3 mt-4 text-[13px] text-muted">
              3 free analyses. No card required.
            </p>
          </div>

          {/* Sample Resume 3D Stage */}
          <div className="hero-stage relative mx-auto w-full max-w-[460px] lg:mx-0 lg:h-[560px] lg:max-w-none">
            <div className="hero-rig relative flex flex-col items-center lg:absolute lg:inset-0 lg:block">
              {/* Resume Paper */}
              <div className="relative w-full max-w-[360px] overflow-hidden rounded-[8px] border border-line bg-surface p-7 shadow-[0_1px_0_rgba(0,0,0,0.03),0_30px_60px_-20px_rgba(13,22,38,0.28),0_60px_100px_-40px_rgba(13,22,38,0.25)] sm:p-8 lg:absolute lg:left-[56px] lg:top-[20px] lg:h-[500px] lg:w-[370px] lg:max-w-none">
                <div className="font-serif text-[30px] leading-none tracking-[-0.01em] text-ink">
                  Riya Kulkarni
                </div>
                <div className="mt-1.5 mb-4 text-[11.5px] text-muted">
                  Software Engineer · Pune
                </div>

                <div className="my-2 h-[6px] w-[92%] rounded-[3px] bg-[#ece9df]" />
                <div className="my-2 h-[6px] w-[78%] rounded-[3px] bg-[#ece9df]" />

                <div className="mt-4 mb-2 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-blue-ink">
                  <span>Experience</span>
                  <span className="h-[1px] flex-1 bg-line" />
                </div>

                <div className="relative my-1.5 pl-3 text-[11.5px] leading-[1.5] text-ink-2 before:absolute before:left-0 before:top-[7px] before:h-[4px] before:w-[4px] before:rounded-full before:bg-[#b9b4a5]">
                  Reduced page load time by{" "}
                  <span className="hero-hl hero-hl-good">
                    38% across 12 customer-facing screens
                  </span>
                </div>
                <div className="relative my-1.5 pl-3 text-[11.5px] leading-[1.5] text-ink-2 before:absolute before:left-0 before:top-[7px] before:h-[4px] before:w-[4px] before:rounded-full before:bg-[#b9b4a5]">
                  <span className="hero-hl hero-hl-warn">
                    Worked on REST APIs for internal tools
                  </span>{" "}
                  and helped the team with releases
                </div>
                <div className="relative my-1.5 pl-3 text-[11.5px] leading-[1.5] text-ink-2 before:absolute before:left-0 before:top-[7px] before:h-[4px] before:w-[4px] before:rounded-full before:bg-[#b9b4a5]">
                  Led migration of a legacy dashboard to React, shipped in two sprints
                </div>

                <div className="my-2.5 h-[6px] w-[84%] rounded-[3px] bg-[#ece9df]" />

                <div className="mt-4 mb-2 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-blue-ink">
                  <span>Skills</span>
                  <span className="h-[1px] flex-1 bg-line" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["React", "Node.js", "MongoDB", "REST"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#f1eee5] px-2.5 py-0.5 text-[10.5px] text-ink-2"
                    >
                      {skill}
                    </span>
                  ))}
                  <span className="hero-chip-miss rounded-full border border-dashed border-brand px-2.5 py-0.5 text-[10.5px] text-brand">
                    + Docker
                  </span>
                </div>

                <div className="mt-4 mb-2 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-blue-ink">
                  <span>Education</span>
                  <span className="h-[1px] flex-1 bg-line" />
                </div>
                <div className="my-2 h-[6px] w-[70%] rounded-[3px] bg-[#ece9df]" />
                <div className="my-2 h-[6px] w-[52%] rounded-[3px] bg-[#ece9df]" />

                <span className="absolute bottom-3.5 left-8 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#a29d90]">
                  Sample resume
                </span>

                {/* Scanning Beam */}
                <div
                  aria-hidden="true"
                  className="hero-scan pointer-events-none absolute left-0 right-0 top-0 h-[70px] border-b-[1.5px] border-brand"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, rgba(31,86,240,0.13) 70%, rgba(31,86,240,0.5))",
                  }}
                />
              </div>

              {/* Floating Score Card */}
              <div className="hero-score-card mt-4 w-[178px] rounded-[14px] border border-line bg-surface p-4 text-center shadow-[0_20px_40px_-18px_rgba(13,22,38,0.28)] lg:absolute lg:right-0 lg:top-[-34px] lg:mt-0">
                <div className="mb-1.5 text-left font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  ATS score
                </div>
                <ScoreRing value={82} size={102} strokeWidth={8} delayMs={700} />
                <div className="mt-1.5 text-[11.5px] text-muted">Sample result</div>
              </div>

              {/* Floating Note Cards */}
              <div className="mt-3 grid w-full max-w-[360px] grid-cols-1 gap-2.5 sm:grid-cols-2 lg:mt-0 lg:block">
                <div className="hero-note-a flex items-start gap-2.5 rounded-[14px] border border-line bg-surface px-3.5 py-2.5 shadow-[0_20px_40px_-18px_rgba(13,22,38,0.28)] lg:absolute lg:left-[-6px] lg:top-[420px] lg:max-w-[210px]">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber" />
                  <div>
                    <b className="block text-[12.5px] font-semibold text-ink">
                      Quantify this bullet
                    </b>
                    <span className="text-[11.5px] text-muted">
                      No numbers show what changed.
                    </span>
                  </div>
                </div>

                <div className="hero-note-b flex items-start gap-2.5 rounded-[14px] border border-line bg-surface px-3.5 py-2.5 shadow-[0_20px_40px_-18px_rgba(13,22,38,0.28)] lg:absolute lg:right-[-8px] lg:top-[398px] lg:max-w-[210px]">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <div>
                    <b className="block text-[12.5px] font-semibold text-ink">
                      Missing keyword: Docker
                    </b>
                    <span className="text-[11.5px] text-muted">
                      Add it if you&apos;ve used it.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TICKER */}
        <div
          aria-label="Core features"
          className="mt-14 overflow-hidden border-y border-line bg-paper-2 py-[18px]"
        >
          <div className="ticker-track font-serif text-[26px] tracking-[-0.01em] text-ink-2 sm:text-[30px]">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className={`flex items-center gap-7 pr-7 whitespace-nowrap ${
                  idx % 2 === 1 ? "italic" : ""
                }`}
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="h-[7px] w-[7px] rotate-45 bg-brand"
                />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="scroll-mt-20 py-24 md:py-[130px]" id="how">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-[130px] lg:self-start">
            <SectionHeader
              eyebrow="How it works"
              title={
                <>
                  From upload to <em>interview-ready</em> in three steps.
                </>
              }
              subtitle="No templates to fight with. Bring the resume you already have."
            />
          </Reveal>

          <div className="border-t border-ink">
            {HOW_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.08}>
                <div className="grid grid-cols-1 gap-4 border-b border-line py-9 sm:grid-cols-[90px_1fr] sm:gap-5">
                  <div className="font-serif text-[48px] leading-none text-brand sm:text-[56px]">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-[21px] font-semibold tracking-[-0.01em] text-ink sm:text-[22px]">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[440px] text-[15.5px] leading-relaxed text-ink-2">
                      {step.desc}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {step.tags.map((tag) => (
                        <Badge key={tag} variant="surface">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MOCK INTERVIEW (DARK SECTION) */}
      <section
        className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-white md:py-[130px]"
        id="interview"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[260px] -right-[200px] h-[700px] w-[700px]"
          style={{
            background: "radial-gradient(circle, rgba(31,86,240,0.35), transparent 65%)",
          }}
        />

        <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-[70px]">
          <Reveal>
            <SectionHeader
              dark
              eyebrow="Mock interview"
              title={
                <>
                  Rehearse the interview <em>before</em> the interview.
                </>
              }
              subtitle="Answer role-specific questions and get feedback on every response."
            />
            <ul className="mt-7 grid gap-3 text-[15.5px] text-[#d7dce8]">
              {[
                "Questions based on your resume and target role",
                "Feedback on clarity, structure and relevance",
                "Practise as many times as you need",
              ].map((bullet) => (
                <li key={bullet} className="flex items-center gap-3">
                  <span className="h-[1px] w-[18px] shrink-0 bg-[#8fb0ff]" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <MockInterviewCard />
          </Reveal>
        </div>
      </section>

      {/* PRICING */}
      <section className="scroll-mt-20 py-24 md:py-[130px]" id="pricing">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              align="split"
              eyebrow="Pricing"
              title={
                <>
                  Simple, <em>transparent</em> pricing.
                </>
              }
              subtitle="Start free with 3 resume analyses. Upgrade only when you need more."
              className="mb-14"
            />
          </Reveal>

          <div className="grid items-stretch gap-5 md:grid-cols-3">
            {plans.map((p, idx) => (
              <Reveal key={p.name} delay={idx * 0.08} className="flex">
                <Card
                  variant={p.highlight ? "highlight" : "default"}
                  hoverLift
                  className="relative flex w-full flex-col p-7 sm:p-8"
                >
                  {p.highlight && (
                    <Badge
                      variant="solidBlue"
                      size="sm"
                      className="absolute -top-3 left-7 px-3 py-1"
                    >
                      Most popular
                    </Badge>
                  )}

                  <h3 className="text-[15px] font-semibold text-ink">{p.name}</h3>
                  <p className="mt-0.5 text-[13.5px] text-muted">{p.tagline}</p>

                  <div className="mt-7 mb-1 flex items-baseline gap-1.5">
                    <span
                      className={`font-serif leading-none tracking-[-0.03em] text-ink ${
                        p.price === "Custom" ? "text-[52px]" : "text-[64px]"
                      }`}
                    >
                      {p.price.startsWith("₹") ? (
                        <>
                          <Rupee />
                          {p.price.slice(1)}
                        </>
                      ) : (
                        p.price
                      )}
                    </span>
                    <span className="text-[14px] text-muted">{p.period}</span>
                  </div>

                  <ul className="my-6 flex-1 space-y-2.5 text-[14.5px] text-ink-2">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check
                          size={15}
                          className={`mt-1 shrink-0 ${
                            p.highlight ? "text-brand" : "text-green"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={p.highlight ? "blue" : "line"}
                    onClick={() =>
                      navigate(p.name === "Campus" ? "/officer-signup" : "/signup")
                    }
                    className="w-full"
                  >
                    {p.cta}
                  </Button>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="scroll-mt-20 border-t border-line bg-paper-2 py-24" id="about">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="About"
              title={
                <>
                  Built for <em>clearer</em> job searches.
                </>
              }
              subtitle="CareerPilot is an AI resume intelligence platform. We help candidates understand how their resume performs, fix what is holding it back, and prepare for the interview that follows."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {aboutPoints.map((a, idx) => (
              <Reveal key={a.title} delay={idx * 0.08}>
                <Card className="h-full">
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-blue-ink">
                    0{idx + 1}
                  </div>
                  <h3 className="mt-3 text-[17px] font-semibold text-ink">{a.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{a.desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="scroll-mt-20 py-24" id="faq">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              align="center"
              eyebrow="FAQ"
              title={
                <>
                  Frequently asked <em>questions.</em>
                </>
              }
            />
          </Reveal>

          <div className="mt-12 space-y-3">
            {faqs.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Card key={f.q} padding="none" className="overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-[15.5px] font-medium text-ink transition-colors hover:bg-paper/60 cursor-pointer"
                  >
                    <span>{f.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-muted transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-ink" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-line px-6 py-4 text-[14.5px] leading-relaxed text-ink-2">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="scroll-mt-20 border-t border-line bg-paper-2 py-24" id="blog">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              align="split"
              eyebrow="Journal"
              title={
                <>
                  From the <em>blog.</em>
                </>
              }
              subtitle="Career advice, ATS tips, and hiring insights."
              className="mb-12"
            />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {blogPosts.map((post, idx) => (
              <Reveal key={post.title} delay={idx * 0.08}>
                <Card hoverLift className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <Badge variant="blue">{post.tag}</Badge>
                      <BookOpen size={16} className="text-muted" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-[26px] leading-[1.15] tracking-[-0.015em] text-ink">
                      {post.title}
                    </h3>
                  </div>
                  <span className="mt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    Coming soon
                  </span>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND + CONTACT */}
      <section className="scroll-mt-20 py-24" id="contact">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 rounded-[26px] border border-ink bg-paper-2 px-7 py-12 md:flex-row md:items-center md:px-14 md:py-16">
              <div>
                <h2 className="max-w-[620px] font-serif text-[38px] leading-[1.02] tracking-[-0.02em] text-ink md:text-[56px]">
                  Your next role starts with a{" "}
                  <em className="italic text-brand">better resume.</em>
                </h2>
                <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-ink-2">
                  Questions, partnerships, or campus licensing? Reach out any time or start your
                  free analysis right away.
                </p>
                <div
                  id="feedback"
                  className="mt-6 flex scroll-mt-24 flex-wrap items-center gap-3"
                >
                  <Button
                    variant="dark"
                    size="lg"
                    arrow
                    onClick={() => navigate("/signup")}
                  >
                    Analyze your resume — free
                  </Button>
                  <Button
                    variant="line"
                    size="md"
                    href={`mailto:${SUPPORT_EMAIL}`}
                    icon={<Mail size={15} />}
                  >
                    {SUPPORT_EMAIL}
                  </Button>
                  <Button
                    variant="subtle"
                    size="md"
                    href={`mailto:${SUPPORT_EMAIL}?subject=CareerPilot%20Feedback`}
                    icon={<MessageSquare size={15} />}
                  >
                    Send feedback
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TERMS & PRIVACY */}
      <section className="border-t border-line bg-paper-2 py-20">
        <div className="mx-auto grid max-w-[1180px] gap-12 px-5 sm:px-8 md:grid-cols-2">
          <div id="terms" className="scroll-mt-24">
            <Eyebrow className="mb-3">Legal</Eyebrow>
            <h2 className="font-serif text-[36px] leading-[1.06] tracking-[-0.02em] text-ink">
              Terms of Service
            </h2>
            <div className="mt-5 space-y-3.5 text-[14.5px] leading-relaxed text-ink-2">
              <p>By creating an account or using CareerPilot, you agree to these terms.</p>
              <p>
                <strong className="font-semibold text-ink">Your account.</strong> You are
                responsible for keeping your login details safe and for the activity on your
                account. Provide accurate information when you sign up.
              </p>
              <p>
                <strong className="font-semibold text-ink">Your content.</strong> Only upload
                resumes and job descriptions you have the right to use. Do not upload
                confidential information that belongs to someone else.
              </p>
              <p>
                <strong className="font-semibold text-ink">AI-generated results.</strong> Scores,
                suggestions, cover letters and interview feedback are generated by AI and are
                provided as guidance only. We do not guarantee interviews, job offers or any
                specific outcome.
              </p>
              <p>
                <strong className="font-semibold text-ink">Plans and limits.</strong> The Free
                plan includes a limited number of resume analyses. Pro and Campus plans, their
                features and prices may change over time.
              </p>
              <p>
                <strong className="font-semibold text-ink">Acceptable use.</strong> Do not misuse
                the service, attempt to break or overload it, or use it for anything unlawful.
              </p>
              <p>
                Questions about these terms? Email{" "}
                <a className="text-blue-ink underline underline-offset-2" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>

          <div id="privacy" className="scroll-mt-24">
            <Eyebrow className="mb-3">Legal</Eyebrow>
            <h2 className="font-serif text-[36px] leading-[1.06] tracking-[-0.02em] text-ink">
              Privacy Policy
            </h2>
            <div className="mt-5 space-y-3.5 text-[14.5px] leading-relaxed text-ink-2">
              <p>
                <strong className="font-semibold text-ink">What we collect.</strong> Your name,
                email address, and the resumes and job descriptions you submit, along with the
                analysis results generated from them.
              </p>
              <p>
                <strong className="font-semibold text-ink">How we use it.</strong> To create your
                account, generate your analysis, cover letters, job matches and interview
                questions, and show your history. Resume text is sent to an AI service to produce
                these results.
              </p>
              <p>
                <strong className="font-semibold text-ink">Campus accounts.</strong> If you sign
                up with a college code, your college&apos;s placement officer can see your name,
                email, plan and latest ATS score.
              </p>
              <p>
                <strong className="font-semibold text-ink">Your control.</strong> You can delete
                past analyses from the History page. To delete your account or data, email us.
              </p>
              <p>
                <strong className="font-semibold text-ink">Contact.</strong> Privacy questions or
                requests:{" "}
                <a className="text-blue-ink underline underline-offset-2" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer isHome />
    </div>
  );
}
