"use client";

import Image from "next/image";
import { useEffect, useState, type ChangeEvent, type ReactNode } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Sparkles, Compass, Boxes, History, Workflow, LineChart, Rocket, ShieldCheck, Layers,
  Cpu, Bot, Database, Eye, Radio, Glasses, Link2, ArrowRight, Check, Mail, Menu, X,
} from "lucide-react";

/* ---------- content (structure adapted from the reference services page) ---------- */
const services = [
  { icon: Compass, t: "Software consulting", d: "Technology guidance that ties every software investment to a business goal, with recommendations you can act on." },
  { icon: Boxes, t: "Custom enterprise solutions", d: "ERP, accounts, HR and inventory systems shaped around how your teams already work, with AI built in." },
  { icon: History, t: "Legacy modernization", d: "Move outdated systems to a modern stack while keeping what works, with minimal disruption to the business." },
  { icon: Workflow, t: "Workflow automation", d: "Remove repetitive manual steps and cut errors, with flows designed per department." },
  { icon: LineChart, t: "BI and analytics", d: "Dashboards and reports on your own KPIs, plus forecasting that suggests the next move." },
  { icon: Rocket, t: "Product development", d: "From first concept through launch and maintenance, one team owns the full product lifecycle." },
  { icon: ShieldCheck, t: "Cybersecurity software", d: "Secure coding, vulnerability assessments, compliance tooling and custom security tools." },
  { icon: Layers, t: "Full-stack web and mobile", d: "UI/UX, back-end architecture, native and cross-platform apps with the same rigor in every layer." },
];

const aiTabs = {
  data: {
    label: "Intelligent automation and data",
    items: [
      { i: Sparkles, t: "Artificial intelligence", d: "Software that analyses data, recommends actions and improves decisions." },
      { i: Bot, t: "Agentic AI and automation", d: "Autonomous agents that run multi-step workflows with human oversight." },
      { i: Database, t: "Data engineering", d: "Scalable pipelines, real-time dashboards and usable insights." },
      { i: Cpu, t: "Machine learning and MLOps", d: "Production-ready models for prediction, recommendations and anomaly detection." },
    ],
  },
  connected: {
    label: "Connected and immersive",
    items: [
      { i: Eye, t: "Computer vision", d: "Image and video intelligence for detection, inspection and monitoring." },
      { i: Radio, t: "Internet of Things", d: "Devices and sensors connected for real-time monitoring and control." },
      { i: Glasses, t: "AR/VR experiences", d: "Immersive training, visualisation and customer engagement." },
      { i: Link2, t: "Blockchain", d: "Secure, transparent systems for transactions and digital records." },
    ],
  },
};

const functions: [string, string[]][] = [
  ["Business and project management", ["ERP", "Project management software", "Task and workflow automation", "Risk and compliance management", "Document management"]],
  ["Sales, marketing and customer experience", ["Custom CRM systems", "Marketing automation", "Self-service customer portals", "Loyalty and promotions", "Order management"]],
  ["Data and business analytics", ["BI dashboards", "Data warehousing", "Predictive analytics platforms", "Custom reporting tools"]],
  ["HR and workforce management", ["Recruitment and onboarding", "Workforce scheduling", "Performance tracking", "Learning management systems"]],
  ["Communication and collaboration", ["Team collaboration tools", "Customer and partner portals", "Secure internal messaging", "Chatbots and virtual assistants"]],
  ["Security and compliance", ["Information security systems", "Compliance management", "Incident and audit tools", "Access control and identity"]],
];

const steps = [
  ["Discovery and strategy", "We define business goals, scope, user needs and technical requirements before anything is built."],
  ["Architecture and UX", "System architecture, tech stack, data flows and the user experience are planned together."],
  ["Build and QA", "Secure, scalable software, integrated with your existing systems and tested for performance and reliability."],
  ["Launch and support", "We deploy, monitor, maintain and keep optimising after go-live."],
];

const models: [string, string, string[]][] = [
  ["Hire AI engineers", "Architecture, workflow automation and enterprise intelligence platforms.", ["AI system architecture", "Workflow automation", "Scalable AI platforms"]],
  ["Hire full-stack developers", "Web and mobile apps end to end, from UI to database.", ["Frontend and backend", "API and system integration", "Database architecture"]],
  ["Hire cloud engineers", "Migrate, architect and run secure infrastructure on AWS, Azure and GCP.", ["Cloud migration", "Infrastructure automation", "Cost optimization"]],
  ["Forward deployed engineers", "Engineers embedded in your environment to ship AI agents into production.", ["AI agent deployment", "Enterprise integration", "Production readiness"]],
];

const why = [
  ["Security by design", "NDA-backed engagements keep your IP, source code and business logic yours."],
  ["Faster to market", "Modern delivery frameworks that shorten release timelines."],
  ["Senior technical bench", "Architects and full-stack engineers who challenge assumptions before code is written."],
  ["Global delivery", "Timezone coverage for sprint planning and code reviews."],
  ["Right-sized for startups", "Realistic budgets for growth-stage teams, without enterprise complexity you don't need yet."],
  ["Integrates with what you have", "Legacy systems, third-party tools and existing databases, with no rip-and-replace."],
];

const faqs = [
  ["Why choose custom software over off-the-shelf?", "Custom software fits your workflows, scales as you change and gives you functionality generic tools don't offer. It also removes recurring subscription fees."],
  ["What does the development process look like?", "Requirements analysis, architecture and design, development, testing, deployment and ongoing maintenance, with client checkpoints at each phase so scope stays aligned."],
  ["How long does a project take?", "From a few weeks to several months depending on scope and integrations. Milestones are defined upfront, before development begins."],
  ["Can it integrate with our existing systems?", "Yes. We integrate with legacy systems, third-party tools and existing databases. Documented REST APIs shorten integration time; real-time integrations add complexity."],
  ["Do you support us after launch?", "Yes. Post-launch support and maintenance keep your software updated, secure and running smoothly."],
  ["Will you protect our idea and IP?", "We sign an NDA before any project begins and commit to protecting your intellectual property throughout and after the engagement."],
  ["How do you choose the tech stack?", "Based on scalability, integration needs and long-term maintainability, decided during architecture planning before any code is written."],
];

/* stable reference: Base UI warns if an uncontrolled default changes identity between renders */
const FIRST_OPEN = ["f0"];

/* ---------- styles ---------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=DM+Sans:wght@400;500&display=swap');
.apz{--bg:#04050d;--ink:#eef0ff;--mute:#9aa0c3;--v:#8b6bff;--c:#37d6f5;--p:#ff6fb5;
  font-family:'DM Sans',system-ui,sans-serif;background:var(--bg);color:var(--ink);min-height:100vh;position:relative;overflow-x:hidden}
.apz h1,.apz h2,.apz h3,.apz .disp{font-family:'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-.02em}
.apz .bgfx{position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(1200px 600px at 80% -10%,#1a1450 0%,transparent 60%),radial-gradient(900px 500px at -10% 40%,#0b2a3d 0%,transparent 60%)}
.apz .blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;animation:drift 22s ease-in-out infinite alternate}
.apz .b1{width:420px;height:420px;background:var(--v);top:6%;left:58%}
.apz .b2{width:340px;height:340px;background:var(--c);top:42%;left:-6%;animation-delay:-8s;opacity:.35}
.apz .b3{width:300px;height:300px;background:var(--p);top:72%;left:70%;animation-delay:-14s;opacity:.28}
@keyframes drift{to{transform:translate(60px,-50px) scale(1.15)}}
.apz .glass{position:relative;background:linear-gradient(135deg,rgba(255,255,255,.10),rgba(255,255,255,.03));
  border:1px solid rgba(255,255,255,.14);border-radius:28px;color:var(--ink);
  backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 -1px 0 rgba(255,255,255,.05),0 20px 50px -20px rgba(0,0,0,.7);overflow:hidden}
.apz .glass::before{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:radial-gradient(260px circle at var(--mx,50%) var(--my,-30%),rgba(255,255,255,.22),transparent 60%);opacity:.9;transition:opacity .3s}
.apz .pill{border-radius:999px}
.apz .mute{color:var(--mute)}
.apz .grad{background:linear-gradient(100deg,#fff 10%,#c9b8ff 45%,var(--c) 90%);-webkit-background-clip:text;background-clip:text;color:transparent}
.apz .btn-glow{background:linear-gradient(120deg,var(--v),#5b8cff 55%,var(--c));color:#05060f;font-weight:600;border:0;box-shadow:0 0 0 1px rgba(255,255,255,.25) inset,0 10px 40px -8px rgba(139,107,255,.8)}
.apz .btn-glow:hover{filter:brightness(1.1)}
.apz .btn-ghost{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);color:var(--ink);backdrop-filter:blur(12px)}
.apz .btn-ghost:hover{background:rgba(255,255,255,.12);color:var(--ink)}
.apz .tab[data-state=active],.apz .tab[data-active]{background:rgba(255,255,255,.16)!important;color:#fff!important}
.apz input,.apz textarea{background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.16)!important;color:var(--ink)!important;border-radius:16px}
.apz input::placeholder,.apz textarea::placeholder{color:#7a80a6}
.apz a:focus-visible,.apz button:focus-visible{outline:2px solid var(--c);outline-offset:2px}
.apz .term{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.8rem}
.apz .caret{display:inline-block;width:7px;height:1em;background:var(--c);vertical-align:-2px;animation:blink 1s steps(2) infinite}
@keyframes blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.apz .blob,.apz .caret{animation:none}}
`;

const Section = ({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) => (
  <section id={id} className={`relative z-10 mx-auto max-w-6xl px-5 py-[2.25rem] md:py-[3.15rem] ${className}`}>{children}</section>
);
const Head = ({ title, sub }: { title: string; sub?: string }) => (
  <div className="mb-7 max-w-2xl">
    <h2 className="text-3xl font-semibold md:text-5xl">{title}</h2>
    {sub && <p className="mute mt-3 text-lg leading-relaxed">{sub}</p>}
  </div>
);

/* live build console — the hero's one moving moment */
const lines = [
  "apdez init --project your-product",
  "→ discovery: goals, scope, users mapped",
  "→ architecture: stack + data flows drafted",
  "→ agents: workflow automation wired in",
  "→ qa: 214 checks passed, security scan clean",
  "→ deploy: live. monitoring on.",
];
function Console() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (m) { setN(lines.length); return; }
    const id = setInterval(() => setN((x) => (x >= lines.length + 3 ? 1 : x + 1)), 1300);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="glass p-5 term" aria-label="Example of an Apdez build run">
      <div className="mb-4 flex gap-2" aria-hidden>
        {["#ff6f8f", "#ffc86f", "#6fffb0"].map((c) => <i key={c} className="h-3 w-3 rounded-full" style={{ background: c, opacity: .8 }} />)}
      </div>
      {lines.slice(0, Math.min(n, lines.length)).map((l, i) => (
        <p key={i} className={i === 0 ? "text-white" : "mute"} style={{ lineHeight: 1.9 }}>{i === 0 ? "$ " : ""}{l}</p>
      ))}
      <span className="caret" aria-hidden />
    </div>
  );
}

export default function ApdezLanding() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k: "name" | "email" | "message") => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const sendMail = () => {
    const subject = `Project discussion${form.name ? ` - ${form.name}` : ""}`;
    const body = `${form.message}\n\nName: ${form.name}\nEmail: ${form.email}`;
    window.location.href = `mailto:apdezsupport@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  useEffect(() => {
    const mv = (e: PointerEvent) => {
      const g = (e.target as HTMLElement | null)?.closest?.(".glass") as HTMLElement | null;
      if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty("--mx", `${e.clientX - r.left}px`);
      g.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", mv);
    return () => window.removeEventListener("pointermove", mv);
  }, []);

  const nav = [["Services", "#services"], ["AI", "#ai"], ["Process", "#process"], ["Teams", "#teams"], ["FAQ", "#faq"]];

  return (
    <div className="apz dark">
      <style>{css}</style>
      <div className="bgfx" aria-hidden><i className="blob b1" /><i className="blob b2" /><i className="blob b3" /></div>

      {/* nav */}
      <header className="sticky top-3 z-50 mx-auto mt-3 max-w-6xl px-5">
        <div className="glass pill flex items-center justify-between px-5 py-3" style={{ borderRadius: 999 }}>
          <a href="#top" className="disp flex items-center gap-2.5 text-xl font-extrabold" aria-label="Apdez home"><Image src="/az-logo-square.svg" alt="" width={32} height={32} className="h-8 w-8 rounded-lg" priority /><span>apdez<span style={{ color: "var(--c)" }}>.</span></span></a>
          <nav className="hidden gap-7 text-sm md:flex">
            {nav.map(([l, h]) => <a key={l} href={h} className="mute hover:text-white">{l}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact" className={cn(buttonVariants(), "btn-glow pill hidden sm:inline-flex")}>Talk to us</a>
            <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && (
          <div className="glass mt-2 flex flex-col gap-4 p-5 md:hidden">
            {nav.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>)}
            <a href="#contact" onClick={() => setOpen(false)} className="font-semibold">Talk to us</a>
          </div>
        )}
      </header>

      {/* hero */}
      <Section id="top" className="grid items-center gap-8 pt-6 md:grid-cols-[1.15fr_.85fr] md:pt-10">
        <div>
          <Badge className="glass pill mb-5 h-auto px-6 py-3 text-sm font-normal" style={{ borderRadius: 999 }}>
            <Sparkles className="mr-2 h-4 w-4" style={{ color: "var(--c)" }} /> AI-native custom software
          </Badge>
          <h1 className="grad text-5xl font-extrabold leading-[1.02] md:text-7xl">
            Custom software that turns business goals into production code.
          </h1>
          <p className="mute mt-4 max-w-xl text-lg leading-relaxed">
            Apdez is a software development partner for startups and growing companies. We build secure, scalable products, from full-stack apps to AI agents, and take them from discovery to post-launch support.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "btn-glow pill")}>Consult our experts <ArrowRight className="ml-2 h-4 w-4" /></a>
            <a href="#services" className={cn(buttonVariants({ size: "lg" }), "btn-ghost pill")}>Explore capabilities</a>
          </div>
          <ul className="mute mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {["NDA before every project", "Response within 24 hours", "Built around your workflows"].map((x) => (
              <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4" style={{ color: "var(--c)" }} />{x}</li>
            ))}
          </ul>
        </div>
        <Console />
      </Section>

      {/* services */}
      <Section id="services">
        <Head title="Software services that match your real complexity" sub="Security and scalability come first. Pick one capability or combine several in a single engagement." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: I, t, d }) => (
            <Card key={t} className="glass border-0 bg-transparent gap-2 py-0 text-inherit shadow-none">
              <CardHeader className="pt-5">
                <div className="glass mb-3 flex h-11 w-11 items-center justify-center" style={{ borderRadius: 16 }}><I className="h-5 w-5" style={{ color: "var(--c)" }} /></div>
                <CardTitle className="disp text-lg">{t}</CardTitle>
              </CardHeader>
              <CardContent className="pb-4"><CardDescription className="mute leading-relaxed">{d}</CardDescription></CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* AI tabs */}
      <Section id="ai">
        <Head title="Software powered by AI, data and emerging tech" sub="We build advanced capabilities into custom software to automate operations and sharpen decisions." />
        <Tabs defaultValue="data">
          <TabsList className="glass pill mb-6 h-auto gap-2 p-2.5" style={{ borderRadius: 999 }}>
            {Object.entries(aiTabs).map(([k, v]) => (
              <TabsTrigger key={k} value={k} className="tab pill h-auto px-7 py-3 text-sm text-[color:var(--mute)]">{v.label}</TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(aiTabs).map(([k, v]) => (
            <TabsContent key={k} value={k} className="grid gap-4 sm:grid-cols-2">
              {v.items.map(({ i: I, t, d }) => (
                <div key={t} className="glass flex gap-4 p-5">
                  <I className="mt-1 h-6 w-6 shrink-0" style={{ color: "var(--v)" }} />
                  <div><h3 className="text-lg font-semibold">{t}</h3><p className="mute mt-1 leading-relaxed">{d}</p></div>
                </div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      {/* by function */}
      <Section id="solutions">
        <Head title="Software for every business function" sub="Secure, connected systems that streamline operations and solve the problems generic tools can't." />
        <Accordion defaultValue={FIRST_OPEN} className="glass divide-y divide-white/10 px-6 py-2">
          {functions.map(([t, items], i) => (
            <AccordionItem key={t} value={`f${i}`} className="border-0">
              <AccordionTrigger className="disp py-4 text-left text-lg hover:no-underline">{t}</AccordionTrigger>
              <AccordionContent className="flex flex-wrap gap-2 pb-4">
                {items.map((x) => <span key={x} className="pill border border-white/15 bg-white/5 px-3 py-1 text-sm">{x}</span>)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* process */}
      <Section id="process">
        <Head title="From strategy to scalable software" sub="A structured process with client checkpoints from discovery to post-launch support." />
        <ol className="grid gap-4 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="glass p-5">
              <span className="disp text-4xl font-extrabold grad">{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="mute mt-2 leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* teams */}
      <Section id="teams">
        <Head title="Hire software developers on your terms" sub="Dedicated engineers who extend your team, or project-based delivery where we own the build end to end." />
        <div className="grid gap-4 md:grid-cols-2">
          {models.map(([t, d, b]) => (
            <Card key={t} className="glass border-0 bg-transparent gap-2 py-0 text-inherit shadow-none">
              <CardHeader className="pt-5"><CardTitle className="disp text-xl">{t}</CardTitle><CardDescription className="mute">{d}</CardDescription></CardHeader>
              <CardContent className="pb-4">
                <ul className="space-y-2">{b.map((x) => <li key={x} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4" style={{ color: "var(--c)" }} />{x}</li>)}</ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* why */}
      <Section id="why">
        <Head title="Why teams choose Apdez" />
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
          {why.map(([t, d]) => (
            <div key={t} className="border-l-2 pl-5" style={{ borderColor: "rgba(139,107,255,.6)" }}>
              <h3 className="text-lg font-semibold">{t}</h3><p className="mute mt-1 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* faq */}
      <Section id="faq">
        <Head title="Questions, answered" />
        <Accordion className="glass px-6 py-2">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={`q${i}`} className="border-white/10">
              <AccordionTrigger className="py-4 text-left text-base hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="mute pb-4 leading-relaxed">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* contact */}
      <Section id="contact">
        <div className="glass grid gap-8 p-8 md:grid-cols-2 md:p-10" style={{ borderRadius: 40 }}>
          <div>
            <h2 className="grad text-3xl font-extrabold md:text-5xl">Build better software with the right partner.</h2>
            <p className="mute mt-3 text-lg leading-relaxed">Tell us what you're building. Your idea is protected by an NDA, and we reply within 24 hours.</p>
            <p className="mute mt-4 flex items-center gap-2 text-sm"><Mail className="h-4 w-4" /> <a href="mailto:apdezsupport@gmail.com">apdezsupport@gmail.com</a></p>
          </div>
          <div className="space-y-4" role="group" aria-label="Project enquiry">
            <Input placeholder="Your name" aria-label="Your name" value={form.name} onChange={set("name")} />
            <Input type="email" placeholder="Work email" aria-label="Work email" value={form.email} onChange={set("email")} />
            <Textarea rows={4} placeholder="What do you want to build?" aria-label="Project details" value={form.message} onChange={set("message")} />
            <Button className="btn-glow pill w-full" size="lg" onClick={sendMail}>Start your project discussion</Button>
          </div>
        </div>
      </Section>

      <footer className="relative z-10 mx-auto max-w-6xl px-5 pb-10 pt-4">
        <div className="mute flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm">
          <span className="disp flex items-center gap-2 font-extrabold text-white"><Image src="/az-logo-square.svg" alt="" width={24} height={24} className="h-6 w-6 rounded-lg"  /><span>apdez<span style={{ color: "var(--c)" }}>.</span></span></span>
          <span>Custom software development for ambitious teams.</span>
          <span className="flex gap-5">
            <a href="/privacy" className="hover:text-white">Privacy Policy</a>
            <span>© 2026 Apdez. All rights reserved.</span>
          </span>
        </div>
      </footer>
    </div>
  );
}