import { useEffect, useId, useMemo, useRef, useState, type ChangeEvent } from "react";
import { ArrowUpRight, Check, ImagePlus, Loader2, Lock, LogIn, LogOut, Plus, Save, Trash2, Undo2 } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";
import { useAuth } from "../_core/hooks/useAuth";
import { requestPasswordReset, signIn, signUp } from "../lib/authClient";
import { trpc } from "../lib/trpc";
import type { PortfolioContent, PortfolioPages, PortfolioProject, PortfolioProfile, SkillGroup } from "../../../shared/portfolio";
import { defaultPages, mergePageDefaults } from "../../../shared/defaultPages";
import { ARTWORK_KEYS } from "../../../shared/portfolio";

type Section = "profile" | "projects" | "skills" | "pages";

const refreshedHeroCopy = {
  roleLine: "B.Tech CSE student",
  heroLine1: "Software for *real needs.*",
  heroLine2: "Built with curiosity.",
  heroIntro: "I’m learning full-stack development and exploring AI, with a focus on practical software people can use.",
};

const refreshedHomeCopy = {
  pathKicker: "HOW I APPROACH A BUILD",
  pathTitle: "Understand the need.\n*Make it useful.*",
  steps: [
    { label: "01", value: "Listen", note: "Find the real problem" },
    { label: "02", value: "Build", note: "Connect the right pieces" },
    { label: "03", value: "Improve", note: "Learn from using it" },
  ],
  featuredTitle: "Ideas tested in\n*working software.*",
  introTitle: "The best ideas start with\n*a real need.*",
  introParagraphs: [
    "Monverse turns Pokémon data into something people can browse and discover; Discrete Math Playground gives students a way to interact with concepts instead of only reading about them.",
    "Those builds reflect what I enjoy most: taking a topic or task that can feel complicated and making the next step easier to understand.",
    "I look for projects with a clear use, then keep working until there’s something real to try—not just an idea on a screen.",
  ],
  bandKicker: "MY CURRENT CHAPTER",
  bandTitle: "Ideas are only the beginning.\n*I build the next step.*",
  bandText: "Alongside coursework, I look for chances to turn concepts into something people can click, test, or learn from.",
  bandFacts: [
    { label: "NOW", value: "B.Tech · CSE", note: "Pallavi Engineering College" },
    { label: "APPROACH", value: "Build with purpose", note: "Utility before novelty" },
    { label: "AIM", value: "Useful software", note: "For people and real tasks" },
  ],
  skillsKicker: "TOOLS & TECHNOLOGIES",
  skillsTitle: "The toolkit behind\n*the work.*",
  principlesKicker: "HOW I APPROACH THE WORK",
  principlesTitle: "A few things I bring\n*to every build.*",
  principlesIntro: "The choices behind a project matter as much as the finished screen.",
  principles: [
    { label: "01 / PURPOSE", title: "Start with the person using it.", text: "I want each feature to answer a need, not just add another button to the page." },
    { label: "02 / CRAFT", title: "Make the details make sense.", text: "Names, feedback, loading states, and small interactions all shape whether a tool feels understandable." },
    { label: "03 / CURIOSITY", title: "Try ideas beyond the familiar.", text: "Exploring AI is helping me ask where newer capabilities can solve an actual problem." },
    { label: "04 / FOLLOW-THROUGH", title: "Take an idea to a usable build.", text: "I enjoy connecting the parts until someone can try the result for themselves." },
  ],
};

const refreshedAboutCopy = {
  eyebrow: "BEHIND THE BUILDS",
  title: "Computer science, guided by\n*curiosity and purpose.*",
  intro: "I’m studying CSE at Pallavi Engineering College. I’m drawn to work where software makes a real task simpler, clearer, or more engaging.",
  storyKicker: "WHAT DRAWS ME TO SOFTWARE",
  storyTitle: "I care about what a product\n*changes for someone.*",
  storyParagraphs: [
    "I like the moment a vague need becomes something concrete: a page that helps someone find an answer, a tool that makes a concept easier to explore, or a feature that removes an unnecessary step.",
    "At Pallavi Engineering College, I’m pursuing a B.Tech in CSE. Outside my coursework, I’m learning full-stack development and exploring AI—especially how it might help with practical tasks instead of being added for its own sake.",
    "In the longer term, I want to become a software architect. I know I have plenty to learn; for now, I’m building a broader view of how technical choices affect the people and teams around an application.",
  ],
  directionKicker: "A GOAL FOR THE ROAD AHEAD",
  directionTitle: "From writing features\n*to shaping software.*",
  directionText: "I hope to take part in decisions that connect a product’s needs with the way it is built. I’m moving toward that responsibility one project and one layer of the stack at a time.",
  skillsAside: "A mix of coursework, project practice, and topics I’m currently exploring.",
  skillsCaveat: "Current learning: full-stack development and AI. These are areas I’m developing, not claims of expert-level experience.",
  experience: [
    { label: "INDUSTRIAL TRAINING", title: "Pixel Quest", text: "Industrial training listed in my résumé.", linkLabel: "" },
    { label: "STUDENT ACHIEVEMENT", title: "1st place · ByteBattle at SPECTRA’26", text: "Placed first in ByteBattle, a competition organized at Pallavi Engineering College.", linkLabel: "See LinkedIn profile" },
    { label: "PROJECT CONTRIBUTION", title: "TwinAI · Preventive-health assistant", text: "Contributed to application features and AI-driven functionality with ZAIVIS Systems Pvt. Ltd.", linkLabel: "See LinkedIn profile" },
  ],
  courses: [
    { title: "Python Developer course", provider: "Udemy · Instructor: Naveen Reddy" },
    { title: "Java Developer course", provider: "Udemy · Instructor: Naveen Reddy" },
    { title: "Networking Basics / Introduction to Packet Tracer", provider: "Cisco Networking Academy" },
    { title: "AI Fluency for Students", provider: "Anthropic · LinkedIn Learning" },
  ],
};

const refreshedSkillsCopy = {
  title: "The tools behind\n*my experiments.*",
  intro: "A working inventory of languages, frameworks, and tools I’ve used in coursework and projects, plus the areas I’m adding to that toolkit.",
  directionKicker: "THE LONG VIEW",
  directionTitle: "One day, I want to\n*shape the whole product.*",
  directionText: "Software architecture is my destination, not a skill claim today. I’m building toward it by understanding more of how applications are planned, built, and maintained.",
};

const refreshedFooterCopy = {
  tagline: "Software with a reason to exist.",
};

function refreshCurrentLearningGroup(groups: SkillGroup[]): SkillGroup[] {
  const index = groups.findIndex((group) =>
    group.title.toLowerCase().includes("growing foundations") ||
    group.items.some((item) => /system design/i.test(item)),
  );
  if (index < 0) return groups;
  return groups.map((group, groupIndex) => groupIndex === index
    ? { ...group, title: "Current learning", focus: "Exploring through projects and coursework", items: ["Artificial intelligence", "Full-stack development"] }
    : group);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function toLines(items: string[]): string {
  return items.join("\n");
}

function fromLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function emptyProject(index: number): PortfolioProject {
  return {
    slug: "",
    number: String(index + 1).padStart(2, "0"),
    title: "",
    tier: "featured",
    category: "interactive",
    categoryLabel: "",
    summary: "",
    overview: "",
    technologies: [],
    features: [],
    skills: [],
    furtherDirection: "",
    source: "",
    demo: "",
    artwork: "math",
    imageUrl: "",
  };
}


function TextField({ label, value, onChange, rows, full, hint }: { label: string; value: string; onChange: (v: string) => void; rows?: number; full?: boolean; hint?: string }) {
  const id = useId();
  const revertKey = `portfolio-admin-field-undo:${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const originalValueRef = useRef<string | undefined>(undefined);
  if (originalValueRef.current === undefined) {
    try {
      originalValueRef.current = window.localStorage.getItem(revertKey) ?? value;
    } catch {
      originalValueRef.current = value;
    }
  }
  const originalValue = originalValueRef.current;
  const canRevert = value !== originalValue;

  useEffect(() => {
    try {
      if (canRevert) window.localStorage.setItem(revertKey, originalValue);
      else window.localStorage.removeItem(revertKey);
    } catch {
      // The editor still works if browser storage is unavailable.
    }
  }, [canRevert, originalValue, revertKey]);

  return (
    <div className={`admin-field${full ? " admin-field--full" : ""}`}>
      <div className="admin-field__heading">
        <label htmlFor={id}>{label}{hint ? ` — ${hint}` : ""}</label>
        {canRevert ? (
          <button type="button" className="admin-field__revert" onClick={() => { onChange(originalValue); try { window.localStorage.removeItem(revertKey); } catch { /* ignore unavailable storage */ } }} aria-label={`Revert ${label}`}>
            <Undo2 size={13} /> Revert
          </button>
        ) : null}
      </div>
      {rows && rows > 1 ? <textarea id={id} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} /> : <input id={id} value={value} onChange={(e) => onChange(e.target.value)} />}
    </div>
  );
}

function AdminGateForm({ mode }: { mode: "signin" | "signup" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetMode, setResetMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result =
        mode === "signup"
          ? await signUp.email({ name: name.trim() || "Owner", email: email.trim(), password })
          : await signIn.email({ email: email.trim(), password });
      if (result.error) {
        // In setup mode the only way creation fails after the form is
        // valid is that the single owner account was just created by a
        // simultaneous first sign-up (the server claims it atomically).
        setError(
          mode === "signup"
            ? "An admin account already exists. Sign in with it instead."
            : result.error.message || "Something went wrong. Please try again.",
        );
        return;
      }
      window.location.reload();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const submitReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      // Better Auth always answers the same way, whether or not the email
      // has an account, so this never reveals if an account exists.
      // Relative redirect: Better Auth validates it against trusted
      // origins and resolves it against the current origin in the email.
      await requestPasswordReset({
        email: email.trim(),
        redirectTo: "/owner-access/reset-password",
      });
      setResetSent(true);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (mode === "signin" && resetMode) {
    return (
      <form className="admin-gate__form" onSubmit={resetSent ? (e) => e.preventDefault() : submitReset}>
        <label className="admin-field admin-field--full">
          <span>Your account email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
        {resetSent ? (
          <p className="admin-gate__note" role="status">
            If an admin account exists for that email, a reset link is on its way — check your
            inbox (and spam folder). The link works for 1 hour.
          </p>
        ) : null}
        {error ? <p className="admin-gate__error" role="alert">{error}</p> : null}
        <button type="submit" className="button button--dark" disabled={busy || resetSent}>
          {busy ? <Loader2 className="spin" size={16} /> : <Lock size={16} />}
          {resetSent ? "Reset email sent" : "Email me a reset link"}
        </button>
        <button
          type="button"
          className="text-link"
          onClick={() => { setResetMode(false); setResetSent(false); setError(null); }}
        >
          ← Back to sign in
        </button>
      </form>
    );
  }

  return (
    <form className="admin-gate__form" onSubmit={submit}>
      {mode === "signup" ? (
        <label className="admin-field admin-field--full">
          <span>Your name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Adepu Kumaraswamy" />
        </label>
      ) : null}
      <label className="admin-field admin-field--full">
        <span>Email</span>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" />
      </label>
      <label className="admin-field admin-field--full">
        <span>Password</span>
        <input type="password" required minLength={10} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signup" ? "new-password" : "current-password"} placeholder={mode === "signup" ? "At least 10 characters" : ""} />
      </label>
      {error ? <p className="admin-gate__error" role="alert">{error}</p> : null}
      <button type="submit" className="button button--dark" disabled={busy}>
        {busy ? <Loader2 className="spin" size={16} /> : <LogIn size={16} />}
        {mode === "signup" ? "Create owner account" : "Sign in"}
      </button>
      {mode === "signin" ? (
        <button type="button" className="text-link" onClick={() => { setResetMode(true); setError(null); }}>
          Forgot your password?
        </button>
      ) : null}
    </form>
  );
}

export default function Admin() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const isAdmin = Boolean(user && (user as { role?: string }).role === "admin");
  const setupQuery = trpc.auth.setupNeeded.useQuery(undefined, { retry: false });
  const contentQuery = trpc.portfolio.get.useQuery(undefined, { enabled: isAdmin, retry: 1 });
  const utils = trpc.useUtils();

  const [draft, setDraft] = useState<PortfolioContent | null>(null);
  const [section, setSection] = useState<Section>("profile");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingSlug, setUploadingSlug] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const uploadTargetRef = useRef<string | null>(null);

  const saveMutation = trpc.portfolio.save.useMutation();
  const uploadMutation = trpc.portfolio.uploadImage.useMutation();

  useEffect(() => {
    if (contentQuery.data && !draft) {
      const loaded = structuredClone(contentQuery.data);
      loaded.pages = mergePageDefaults(loaded.pages);
      setDraft(loaded);
      setSelectedSlug(contentQuery.data.projects[0]?.slug ?? null);
    }
  }, [contentQuery.data, draft]);

  const selectedProject = useMemo(() => {
    if (!draft) return null;
    return draft.projects.find((p) => p.slug === selectedSlug) ?? draft.projects[0] ?? null;
  }, [draft, selectedSlug]);

  if (loading) {
    return (
      <main className="admin-shell">
        <p className="admin-loading"><Loader2 className="spin" size={18} /> Checking your sign-in…</p>
      </main>
    );
  }

  if (!isAuthenticated) {
    const needsSetup = setupQuery.data?.needed === true;
    return (
      <main className="admin-shell">
        <section className="admin-gate">
          <span className="admin-gate__icon"><Lock size={22} /></span>
          <p className="section-kicker"><Lock size={13} aria-hidden="true" /> OWNER ACCESS</p>
          {needsSetup ? (
            <>
              <h1>Create your<br />owner <em>account.</em></h1>
              <p>
                No admin account exists yet. Create one with your own email and password — this
                becomes the only login for this panel, usable from any browser. Keep the password
                safe; if you forget it later, you can reset it from the sign-in page.
              </p>
              <AdminGateForm mode="signup" />
            </>
          ) : (
            <>
              <h1>Sign in to manage<br />your <em>portfolio.</em></h1>
              <p>
                This page is only for Adepu Kumaraswamy. Sign in with the email and password you
                created for this site to edit your headline, projects, images, and skills.
                Visitors never see this panel.
              </p>
              <AdminGateForm mode="signin" />
            </>
          )}
          <Link className="text-link" href="/">← Back to portfolio</Link>
        </section>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="admin-shell">
        <section className="admin-gate">
          <span className="admin-gate__icon"><Lock size={22} /></span>
          <p className="section-kicker"><Lock size={13} aria-hidden="true" /> OWNER ACCESS</p>
          <h1>You’re signed in,<br />but not as the <em>owner.</em></h1>
          <p>
            This account can view the portfolio, but only the project owner’s account can edit it.
            Sign out and sign in with the owner email created for this site.
          </p>
          <div className="admin-gate__actions">
            <button type="button" className="button button--quiet" onClick={() => void logout()}><LogOut size={15} /> Sign out</button>
            <Link className="text-link" href="/">Back to portfolio</Link>
          </div>
        </section>
      </main>
    );
  }

  if (!draft || contentQuery.isLoading) {
    return (
      <main className="admin-shell">
        <p className="admin-loading"><Loader2 className="spin" size={18} /> Loading your portfolio content…</p>
      </main>
    );
  }

  const updateProfile = (patch: Partial<PortfolioProfile>) =>
    setDraft((d) => (d ? { ...d, profile: { ...d.profile, ...patch } } : d));

  const updatePages = (patch: Partial<PortfolioPages>) =>
    setDraft((d) => (d ? { ...d, pages: mergePageDefaults({ ...mergePageDefaults(d.pages), ...patch }) } : d));

  const setPage = <K extends keyof PortfolioPages>(key: K, value: PortfolioPages[K]) =>
    updatePages({ [key]: value } as Partial<PortfolioPages>);

  const resetPages = () => {
    if (!window.confirm("Reset ALL page texts to the original wording? Your profile, projects, and skills stay unchanged.")) return;
    setDraft((d) => (d ? { ...d, pages: structuredClone(defaultPages) } : d));
    toast.info("Page texts reset — press Save changes to apply.");
  };

  const updateProject = (slug: string, patch: Partial<PortfolioProject>) =>
    setDraft((d) =>
      d ? { ...d, projects: d.projects.map((p) => (p.slug === slug ? { ...p, ...patch } : p)) } : d,
    );

  const addProject = () => {
    const project = emptyProject(draft.projects.length);
    setDraft((d) => (d ? { ...d, projects: [...d.projects, project] } : d));
    setSelectedSlug(project.slug);
    setSection("projects");
    toast.info("New project added — fill in its title and slug, then Save changes.");
  };

  const removeProject = (slug: string) => {
    if (!window.confirm("Delete this project from the portfolio? This cannot be undone.")) return;
    setDraft((d) => {
      if (!d) return d;
      const projects = d.projects.filter((p) => p.slug !== slug);
      setSelectedSlug(projects[0]?.slug ?? null);
      return { ...d, projects };
    });
  };

  const updateGroup = (index: number, patch: Partial<SkillGroup>) =>
    setDraft((d) =>
      d ? { ...d, skillGroups: d.skillGroups.map((g, i) => (i === index ? { ...g, ...patch } : g)) } : d,
    );

  const addGroup = () =>
    setDraft((d) => (d ? { ...d, skillGroups: [...d.skillGroups, { title: "", focus: "", items: [] }] } : d));

  const removeGroup = (index: number) => {
    if (!window.confirm("Delete this skill group?")) return;
    setDraft((d) => (d ? { ...d, skillGroups: d.skillGroups.filter((_, i) => i !== index) } : d));
  };

  const applyRefreshedHeroCopy = () => {
    if (!window.confirm("Replace only the hero role line, headline, and introduction with the revised copy?")) return;
    setDraft((current) => current ? { ...current, profile: { ...current.profile, ...refreshedHeroCopy } } : current);
    toast.info("Revised hero copy is in the editor. Use Revert on any field, then Save changes.");
  };

  const applyRefreshedPageCopy = () => {
    if (!window.confirm("Apply the revised Home, About, Skills, footer, and current-learning copy?")) return;
    setDraft((current) => current ? {
      ...current,
      skillGroups: refreshCurrentLearningGroup(current.skillGroups),
      pages: {
        ...current.pages,
        home: { ...current.pages.home, ...refreshedHomeCopy },
        about: { ...current.pages.about, ...refreshedAboutCopy },
        skills: { ...current.pages.skills, ...refreshedSkillsCopy },
        footer: { ...current.pages.footer, ...refreshedFooterCopy },
      },
    } : current);
    toast.info("Revised site copy is in the editor. Review the changes, then Save changes.");
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const cleaned: PortfolioContent = {
        profile: draft.profile,
        pages: { ...structuredClone(defaultPages), ...structuredClone(draft.pages ?? defaultPages) },
        projects: draft.projects.map((p, i) => ({
          ...p,
          slug: p.slug.trim() || slugify(p.title),
          number: String(i + 1).padStart(2, "0"),
          technologies: Array.isArray(p.technologies) ? p.technologies : fromLines(String(p.technologies ?? "")),
          features: Array.isArray(p.features) ? p.features : fromLines(String(p.features ?? "")),
          skills: Array.isArray(p.skills) ? p.skills : fromLines(String(p.skills ?? "")),
        })),
        skillGroups: draft.skillGroups.map((g) => ({
          ...g,
          items: Array.isArray(g.items) ? g.items : fromLines(String(g.items ?? "")),
        })),
      };
      const slugs = cleaned.projects.map((p) => p.slug).filter(Boolean);
      if (new Set(slugs).size !== slugs.length) {
        toast.error("Two projects share the same page address (slug). Make each slug unique.");
        return;
      }
      await saveMutation.mutateAsync(cleaned as never);
      setDraft(structuredClone(cleaned));
      await utils.portfolio.get.invalidate();
      toast.success("Saved — your live portfolio now shows these changes.");
    } catch (error) {
      toast.error(`Could not save: ${(error as Error).message}`);
    } finally {
      setSaving(false);
    }
  };

  const onPickImage = (slug: string) => {
    uploadTargetRef.current = slug;
    fileRef.current?.click();
  };

  const onImageChosen = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const slug = uploadTargetRef.current;
    event.target.value = "";
    if (!file || !slug) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file (PNG, JPG, WebP, or similar).");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast.error("That image is larger than 8 MB. Please choose a smaller image.");
      return;
    }
    setUploadingSlug(slug);
    try {
      const dataBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
        reader.onerror = () => reject(new Error("Could not read the image file."));
        reader.readAsDataURL(file);
      });
      const result = await uploadMutation.mutateAsync({
        fileName: file.name,
        contentType: file.type,
        dataBase64,
      });
      updateProject(slug, { imageUrl: result.url });
      toast.success("Image uploaded — remember to Save changes.");
    } catch (error) {
      toast.error(`Upload failed: ${(error as Error).message}`);
    } finally {
      setUploadingSlug(null);
    }
  };

  const p = draft.profile;

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <p className="section-kicker"><Lock size={13} aria-hidden="true" /> OWNER ADMIN</p>
          <h1>Manage your <em>portfolio.</em></h1>
          <p className="admin-header__note">
            Signed in as {(user as { email?: string | null }).email ?? "owner"}. Changes appear on
            the live site as soon as you press Save. Nothing here is visible to visitors.
          </p>
        </div>
        <div className="admin-header__actions">
          <Link className="button button--quiet" href="/">View live site <ArrowUpRight size={15} /></Link>
          <button type="button" className="button button--coral" onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="spin" size={16} /> : <Save size={16} />}
            {saving ? "Saving…" : "Save changes"}
          </button>
          <button type="button" className="admin-signout" onClick={() => void logout()}><LogOut size={15} /> Sign out</button>
        </div>
      </header>

      <div className="admin-tabs" role="tablist" aria-label="Admin sections">
        {([
          ["profile", "Profile & headline"],
          ["projects", `Projects (${draft.projects.length})`],
          ["skills", `Skills (${draft.skillGroups.length} groups)`],
          ["pages", "Pages text"],
        ] as [Section, string][]).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={section === id}
            className={section === id ? "admin-tab is-active" : "admin-tab"}
            onClick={() => setSection(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {section === "profile" && (
        <section className="admin-card" aria-label="Profile settings">
          <div className="admin-card__head">
            <div>
              <h2>Profile &amp; headline</h2>
              <p className="admin-card__note">Your name, hero headline, and the details recruiters use to reach you.</p>
            </div>
            <button type="button" className="button button--quiet" onClick={applyRefreshedHeroCopy}>Use refreshed hero copy</button>
          </div>
          <div className="admin-grid admin-grid--two">
            <label className="admin-field"><span>Your name</span><input value={p.name} onChange={(e) => updateProfile({ name: e.target.value })} /></label>
            <TextField label="Role line (top of home page)" value={p.roleLine} onChange={(v) => updateProfile({ roleLine: v })} />
            <TextField label="Headline line 1 — use *asterisks* for the italic blue word" value={p.heroLine1} onChange={(v) => updateProfile({ heroLine1: v })} />
            <TextField label="Headline line 2" value={p.heroLine2} onChange={(v) => updateProfile({ heroLine2: v })} />
            <TextField label="Short introduction under the headline" value={p.heroIntro} onChange={(v) => updateProfile({ heroIntro: v })} rows={3} full />
            <label className="admin-field"><span>Location</span><input value={p.location} onChange={(e) => updateProfile({ location: e.target.value })} /></label>
            <label className="admin-field"><span>Email (Gmail button sends here)</span><input type="email" value={p.email} onChange={(e) => updateProfile({ email: e.target.value })} /></label>
            <label className="admin-field"><span>Phone display</span><input value={p.phoneDisplay} onChange={(e) => updateProfile({ phoneDisplay: e.target.value })} /></label>
            <label className="admin-field"><span>Phone link</span><input value={p.phoneHref} onChange={(e) => updateProfile({ phoneHref: e.target.value })} placeholder="tel:+91…" /></label>
            <label className="admin-field"><span>GitHub URL</span><input value={p.github} onChange={(e) => updateProfile({ github: e.target.value })} /></label>
            <label className="admin-field"><span>LinkedIn URL</span><input value={p.linkedin} onChange={(e) => updateProfile({ linkedin: e.target.value })} /></label>

            <label className="admin-field"><span>Résumé link</span><input value={p.resumeUrl} onChange={(e) => updateProfile({ resumeUrl: e.target.value })} /></label>
          </div>
        </section>
      )}

      {section === "projects" && (
        <section className="admin-card" aria-label="Project settings">
          <div className="admin-card__head">
            <div>
              <h2>Projects</h2>
              <p className="admin-card__note">Featured projects show on Home and top of Works. Mini builds appear in the mini-projects shelf. Order here is the order on the site.</p>
            </div>
            <button type="button" className="button button--dark" onClick={addProject}><Plus size={16} /> Add project</button>
          </div>

          <div className="admin-projects">
            <div className="admin-project-list" role="listbox" aria-label="Projects">
              {draft.projects.map((project, i) => (
                <button
                  key={`${project.slug}-${i}`}
                  type="button"
                  role="option"
                  aria-selected={selectedProject?.slug === project.slug && selectedProject?.title === project.title}
                  className={selectedProject === project ? "admin-project-item is-active" : "admin-project-item"}
                  onClick={() => setSelectedSlug(project.slug)}
                >
                  <span className="admin-project-item__num">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <b>{project.title || "Untitled project"}</b>
                    <small>{project.tier === "mini" ? "Mini build" : "Featured"} · /works/{project.slug || "…"}</small>
                  </span>
                </button>
              ))}
            </div>

            {selectedProject && (
              <div className="admin-project-form">
                <div className="admin-grid admin-grid--two">
                  <label className="admin-field"><span>Project title</span><input value={selectedProject.title} onChange={(e) => {
                    const title = e.target.value;
                    const oldSlug = selectedProject.slug;
                    updateProject(oldSlug, { title, slug: oldSlug || slugify(title) });
                    if (!oldSlug) setSelectedSlug(slugify(title));
                  }} placeholder="My new project" /></label>
                  <label className="admin-field"><span>Page address (slug) — lowercase words with hyphens</span><input value={selectedProject.slug} onChange={(e) => {
                    const slug = slugify(e.target.value);
                    const old = selectedProject.slug;
                    updateProject(old, { slug });
                    setSelectedSlug(slug);
                  }} placeholder="my-new-project" /></label>
                  <label className="admin-field"><span>Section</span>
                    <select value={selectedProject.tier} onChange={(e) => updateProject(selectedProject.slug, { tier: e.target.value as PortfolioProject["tier"], category: e.target.value === "mini" ? "mini" : selectedProject.category === "mini" ? "interactive" : selectedProject.category })}>
                      <option value="featured">Featured project</option>
                      <option value="mini">Mini build</option>
                    </select>
                  </label>
                  <label className="admin-field"><span>Category (featured filter)</span>
                    <select value={selectedProject.category} onChange={(e) => updateProject(selectedProject.slug, { category: e.target.value as PortfolioProject["category"] })}>
                      <option value="interactive">Interactive</option>
                      <option value="web">Web apps</option>
                      <option value="game">Games</option>
                      <option value="mini">Mini</option>
                    </select>
                  </label>
                  <label className="admin-field"><span>Small label above title</span><input value={selectedProject.categoryLabel} onChange={(e) => updateProject(selectedProject.slug, { categoryLabel: e.target.value })} placeholder="Pokémon data explorer" /></label>
                  <label className="admin-field"><span>Built-in artwork style</span>
                    <select value={selectedProject.artwork} onChange={(e) => updateProject(selectedProject.slug, { artwork: e.target.value as PortfolioProject["artwork"] })}>
                      {ARTWORK_KEYS.map((key) => <option key={key} value={key}>{key}</option>)}
                    </select>
                  </label>
                  <label className="admin-field admin-field--full"><span>One-line summary (cards)</span><textarea rows={2} value={selectedProject.summary} onChange={(e) => updateProject(selectedProject.slug, { summary: e.target.value })} /></label>
                  <label className="admin-field admin-field--full"><span>Overview — “What this project is” on its page</span><textarea rows={5} value={selectedProject.overview} onChange={(e) => updateProject(selectedProject.slug, { overview: e.target.value })} /></label>
                  <label className="admin-field"><span>Live site URL (blank = no live button)</span><input value={selectedProject.demo ?? ""} onChange={(e) => updateProject(selectedProject.slug, { demo: e.target.value })} placeholder="https://…" /></label>
                  <label className="admin-field"><span>GitHub source URL (blank = hidden)</span><input value={selectedProject.source ?? ""} onChange={(e) => updateProject(selectedProject.slug, { source: e.target.value })} placeholder="https://github.com/…" /></label>
                  <label className="admin-field admin-field--full"><span>Features — one per line</span><textarea rows={5} value={toLines(selectedProject.features)} onChange={(e) => updateProject(selectedProject.slug, { features: fromLines(e.target.value) })} /></label>
                  <label className="admin-field"><span>Technologies — one per line</span><textarea rows={4} value={toLines(selectedProject.technologies)} onChange={(e) => updateProject(selectedProject.slug, { technologies: fromLines(e.target.value) })} /></label>
                  <label className="admin-field"><span>Skills shown — one per line</span><textarea rows={4} value={toLines(selectedProject.skills)} onChange={(e) => updateProject(selectedProject.slug, { skills: fromLines(e.target.value) })} /></label>
                  <label className="admin-field admin-field--full"><span>Next direction note</span><textarea rows={3} value={selectedProject.furtherDirection} onChange={(e) => updateProject(selectedProject.slug, { furtherDirection: e.target.value })} /></label>
                </div>

                <div className="admin-image-box">
                  <div>
                    <b>Project image</b>
                    <p>Upload a screenshot or banner. When set, it replaces the built-in artwork on cards and the project page.</p>
                    {selectedProject.imageUrl ? (
                      <p className="admin-image-box__current"><Check size={14} /> Custom image set</p>
                    ) : (
                      <p className="admin-image-box__current">Using built-in artwork: {selectedProject.artwork}</p>
                    )}
                  </div>
                  <div className="admin-image-box__actions">
                    <button type="button" className="button button--quiet" onClick={() => onPickImage(selectedProject.slug)} disabled={uploadingSlug === selectedProject.slug}>
                      {uploadingSlug === selectedProject.slug ? <Loader2 className="spin" size={15} /> : <ImagePlus size={15} />}
                      {uploadingSlug === selectedProject.slug ? "Uploading…" : "Upload image"}
                    </button>
                    {selectedProject.imageUrl && (
                      <button type="button" className="button button--quiet" onClick={() => updateProject(selectedProject.slug, { imageUrl: "" })}>Use built-in artwork</button>
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" hidden onChange={onImageChosen} aria-label="Upload project image" />
                </div>

                <div className="admin-danger">
                  <button type="button" className="admin-delete" onClick={() => removeProject(selectedProject.slug)}>
                    <Trash2 size={15} /> Delete this project
                  </button>
                  {selectedProject.slug && (
                    <a className="text-link" href={`/works/${selectedProject.slug}`} target="_blank" rel="noreferrer">Preview this project page <ArrowUpRight size={14} /></a>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {section === "skills" && (
        <section className="admin-card" aria-label="Skills settings">
          <div className="admin-card__head">
            <div>
              <h2>Skill groups</h2>
              <p className="admin-card__note">Each group appears on the Skills page; the first four also preview on Home.</p>
            </div>
            <button type="button" className="button button--dark" onClick={addGroup}><Plus size={16} /> Add skill group</button>
          </div>
          <div className="admin-skills">
            {draft.skillGroups.map((group, index) => (
              <article className="admin-skill-group" key={index}>
                <div className="admin-grid admin-grid--two">
                  <label className="admin-field"><span>Group title</span><input value={group.title} onChange={(e) => updateGroup(index, { title: e.target.value })} placeholder="e.g. Backend & databases" /></label>
                  <label className="admin-field"><span>Short focus line</span><input value={group.focus} onChange={(e) => updateGroup(index, { focus: e.target.value })} placeholder="What this group covers" /></label>
                  <label className="admin-field admin-field--full"><span>Skills — one per line</span><textarea rows={3} value={toLines(group.items)} onChange={(e) => updateGroup(index, { items: fromLines(e.target.value) })} /></label>
                </div>
                <button type="button" className="admin-delete" onClick={() => removeGroup(index)}><Trash2 size={14} /> Delete group</button>
              </article>
            ))}
          </div>
        </section>
      )}

      {section === "pages" && (
        <section className="admin-card" aria-label="Page text settings">
          <div className="admin-card__head">
            <div>
              <h2>Pages text</h2>
              <p className="admin-card__note">Every heading and paragraph on the site. In titles, start a new line with Enter and wrap the italic word in *asterisks*.</p>
            </div>
            <div className="admin-copy-actions">
              <button type="button" className="button button--quiet" onClick={applyRefreshedPageCopy}>Apply updated site copy</button>
              <button type="button" className="button button--quiet" onClick={resetPages}>Reset all page text</button>
            </div>
          </div>

          <h3 className="admin-subhead">Home page</h3>
          <div className="admin-grid admin-grid--two">
            <TextField label="Hero meta line" value={draft.pages.home.heroMetaLine} onChange={(v) => setPage("home", { ...draft.pages.home, heroMetaLine: v })} />
            <TextField label="Hero “Explore my work” button" value={draft.pages.home.heroPrimaryLabel} onChange={(v) => setPage("home", { ...draft.pages.home, heroPrimaryLabel: v })} />
            <TextField label="Hero résumé button" value={draft.pages.home.heroResumeLabel} onChange={(v) => setPage("home", { ...draft.pages.home, heroResumeLabel: v })} />
            <TextField label="Hero browser address text" value={draft.pages.home.heroArtUrlLabel} onChange={(v) => setPage("home", { ...draft.pages.home, heroArtUrlLabel: v })} />
            <TextField label="Hero browser “LIVE” tag" value={draft.pages.home.heroArtLiveLabel} onChange={(v) => setPage("home", { ...draft.pages.home, heroArtLiveLabel: v })} />
            <TextField label="Hero browser kicker" value={draft.pages.home.heroArtKicker} onChange={(v) => setPage("home", { ...draft.pages.home, heroArtKicker: v })} />
            <TextField label="Hero browser button text" value={draft.pages.home.heroArtButtonLabel} onChange={(v) => setPage("home", { ...draft.pages.home, heroArtButtonLabel: v })} />
            <TextField label="Hero browser bottom line" value={draft.pages.home.heroArtBottomLine} onChange={(v) => setPage("home", { ...draft.pages.home, heroArtBottomLine: v })} />
            <TextField label="Scroll cue text" value={draft.pages.home.scrollCueLabel} onChange={(v) => setPage("home", { ...draft.pages.home, scrollCueLabel: v })} />
            <TextField label="Featured section kicker" value={draft.pages.home.featuredKicker} onChange={(v) => setPage("home", { ...draft.pages.home, featuredKicker: v })} />
            <TextField label="Featured section title" value={draft.pages.home.featuredTitle} onChange={(v) => setPage("home", { ...draft.pages.home, featuredTitle: v })} rows={2}/>
            <TextField label="“See all projects” link" value={draft.pages.home.featuredSeeAllLabel} onChange={(v) => setPage("home", { ...draft.pages.home, featuredSeeAllLabel: v })} />
            <TextField label="“More about my journey” link" value={draft.pages.home.introMoreLabel} onChange={(v) => setPage("home", { ...draft.pages.home, introMoreLabel: v })} />
            <TextField label="“Say hello” link" value={draft.pages.home.introSayHelloLabel} onChange={(v) => setPage("home", { ...draft.pages.home, introSayHelloLabel: v })} />
            <TextField label="Home skills kicker" value={draft.pages.home.skillsKicker} onChange={(v) => setPage("home", { ...draft.pages.home, skillsKicker: v })} />
            <TextField label="Home skills title" value={draft.pages.home.skillsTitle} onChange={(v) => setPage("home", { ...draft.pages.home, skillsTitle: v })} rows={2}/>
            <TextField label="“Explore all skills” link" value={draft.pages.home.skillsExploreLabel} onChange={(v) => setPage("home", { ...draft.pages.home, skillsExploreLabel: v })} />
            <TextField label="“Full story” link" value={draft.pages.home.snapshotFullStoryLabel} onChange={(v) => setPage("home", { ...draft.pages.home, snapshotFullStoryLabel: v })} />
            <TextField label="“Contact me” button" value={draft.pages.home.contactMeLabel} onChange={(v) => setPage("home", { ...draft.pages.home, contactMeLabel: v })} />
            <TextField label="Direction strip kicker" value={draft.pages.home.pathKicker} onChange={(v) => setPage("home", { ...draft.pages.home, pathKicker: v })} />
            <TextField label="Direction strip title" value={draft.pages.home.pathTitle} onChange={(v) => setPage("home", { ...draft.pages.home, pathTitle: v })} rows={2} />
            <TextField label="Featured aside text" value={draft.pages.home.featuredAside} onChange={(v) => setPage("home", { ...draft.pages.home, featuredAside: v })} rows={3} />
            <TextField label="Mini builds note (before link)" value={draft.pages.home.featuredNoteBefore} onChange={(v) => setPage("home", { ...draft.pages.home, featuredNoteBefore: v })} />
            <TextField label="Mini builds note link text" value={draft.pages.home.featuredNoteLink} onChange={(v) => setPage("home", { ...draft.pages.home, featuredNoteLink: v })} />
            <TextField label="Mini builds note (after link)" value={draft.pages.home.featuredNoteAfter} onChange={(v) => setPage("home", { ...draft.pages.home, featuredNoteAfter: v })} />
            <TextField label="Intro kicker" value={draft.pages.home.introKicker} onChange={(v) => setPage("home", { ...draft.pages.home, introKicker: v })} />
            <TextField label="Intro title" value={draft.pages.home.introTitle} onChange={(v) => setPage("home", { ...draft.pages.home, introTitle: v })} rows={2} />
            <TextField label="Intro paragraphs — one per line" value={toLines(draft.pages.home.introParagraphs)} onChange={(v) => setPage("home", { ...draft.pages.home, introParagraphs: fromLines(v) })} rows={6} full />
            <TextField label="About band kicker" value={draft.pages.home.bandKicker} onChange={(v) => setPage("home", { ...draft.pages.home, bandKicker: v })} />
            <TextField label="About band title" value={draft.pages.home.bandTitle} onChange={(v) => setPage("home", { ...draft.pages.home, bandTitle: v })} rows={2} />
            <TextField label="About band text" value={draft.pages.home.bandText} onChange={(v) => setPage("home", { ...draft.pages.home, bandText: v })} rows={3} full />
            <TextField label="Skills aside text" value={draft.pages.home.skillsAside} onChange={(v) => setPage("home", { ...draft.pages.home, skillsAside: v })} rows={3} />
            <TextField label="Principles kicker" value={draft.pages.home.principlesKicker} onChange={(v) => setPage("home", { ...draft.pages.home, principlesKicker: v })} />
            <TextField label="Principles title" value={draft.pages.home.principlesTitle} onChange={(v) => setPage("home", { ...draft.pages.home, principlesTitle: v })} rows={2} />
            <TextField label="Principles intro" value={draft.pages.home.principlesIntro} onChange={(v) => setPage("home", { ...draft.pages.home, principlesIntro: v })} rows={2} full />
            <TextField label="Snapshot kicker" value={draft.pages.home.snapshotKicker} onChange={(v) => setPage("home", { ...draft.pages.home, snapshotKicker: v })} />
            <TextField label="Snapshot title" value={draft.pages.home.snapshotTitle} onChange={(v) => setPage("home", { ...draft.pages.home, snapshotTitle: v })} rows={2} />
            <TextField label="Socials kicker" value={draft.pages.home.socialsKicker} onChange={(v) => setPage("home", { ...draft.pages.home, socialsKicker: v })} />
            <TextField label="Socials title" value={draft.pages.home.socialsTitle} onChange={(v) => setPage("home", { ...draft.pages.home, socialsTitle: v })} rows={2} />
            <TextField label="Socials text" value={draft.pages.home.socialsText} onChange={(v) => setPage("home", { ...draft.pages.home, socialsText: v })} rows={2} />
            <TextField label="GitHub label" value={draft.pages.home.socials.githubLabel} onChange={(v) => setPage("home", { ...draft.pages.home, socials: { ...draft.pages.home.socials, githubLabel: v } })} />
            <TextField label="LinkedIn label" value={draft.pages.home.socials.linkedinLabel} onChange={(v) => setPage("home", { ...draft.pages.home, socials: { ...draft.pages.home.socials, linkedinLabel: v } })} />

            <TextField label="Final CTA kicker" value={draft.pages.home.ctaKicker} onChange={(v) => setPage("home", { ...draft.pages.home, ctaKicker: v })} />
            <TextField label="Final CTA title" value={draft.pages.home.ctaTitle} onChange={(v) => setPage("home", { ...draft.pages.home, ctaTitle: v })} rows={2} />
            <TextField label="Final CTA text" value={draft.pages.home.ctaText} onChange={(v) => setPage("home", { ...draft.pages.home, ctaText: v })} rows={2} />
          </div>
          <div className="admin-list-editor">
            <div className="admin-list-head"><b>Direction steps</b><button type="button" className="button button--quiet" onClick={() => setPage("home", { ...draft.pages.home, steps: [...draft.pages.home.steps, { label: "", value: "", note: "" }] })}><Plus size={15} /> Add step</button></div>
            {draft.pages.home.steps.map((step, i) => (
              <div className="admin-grid admin-grid--three" key={i}>
                <TextField label={`Step ${i + 1} number`} value={step.label} onChange={(v) => setPage("home", { ...draft.pages.home, steps: draft.pages.home.steps.map((s2, j) => j === i ? { ...s2, label: v } : s2) })} />
                <TextField label="Step title" value={step.value} onChange={(v) => setPage("home", { ...draft.pages.home, steps: draft.pages.home.steps.map((s2, j) => j === i ? { ...s2, value: v } : s2) })} />
                <TextField label="Step note" value={step.note} onChange={(v) => setPage("home", { ...draft.pages.home, steps: draft.pages.home.steps.map((s2, j) => j === i ? { ...s2, note: v } : s2) })} />
                <div className="admin-field--full"><button type="button" className="admin-delete" onClick={() => setPage("home", { ...draft.pages.home, steps: draft.pages.home.steps.filter((_, j) => j !== i) })}><Trash2 size={14} /> Remove</button></div>
              </div>
            ))}
          </div>
          <div className="admin-list-editor">
            <div className="admin-list-head"><b>About band facts (NOW / FOCUS / NEXT)</b><button type="button" className="button button--quiet" onClick={() => setPage("home", { ...draft.pages.home, bandFacts: [...draft.pages.home.bandFacts, { label: "", value: "", note: "" }] })}><Plus size={15} /> Add fact</button></div>
            {draft.pages.home.bandFacts.map((fact, i) => (
              <div className="admin-grid admin-grid--three" key={i}>
                <TextField label={`Fact ${i + 1} label`} value={fact.label} onChange={(v) => setPage("home", { ...draft.pages.home, bandFacts: draft.pages.home.bandFacts.map((f, j) => j === i ? { ...f, label: v } : f) })} />
                <TextField label="Fact value" value={fact.value} onChange={(v) => setPage("home", { ...draft.pages.home, bandFacts: draft.pages.home.bandFacts.map((f, j) => j === i ? { ...f, value: v } : f) })} />
                <TextField label="Fact note" value={fact.note} onChange={(v) => setPage("home", { ...draft.pages.home, bandFacts: draft.pages.home.bandFacts.map((f, j) => j === i ? { ...f, note: v } : f) })} />
                <div className="admin-field--full"><button type="button" className="admin-delete" onClick={() => setPage("home", { ...draft.pages.home, bandFacts: draft.pages.home.bandFacts.filter((_, j) => j !== i) })}><Trash2 size={14} /> Remove</button></div>
              </div>
            ))}
          </div>
          <div className="admin-list-editor">
            <div className="admin-list-head"><b>How I like to work — principles</b><button type="button" className="button button--quiet" onClick={() => setPage("home", { ...draft.pages.home, principles: [...draft.pages.home.principles, { label: "", title: "", text: "" }] })}><Plus size={15} /> Add principle</button></div>
            {draft.pages.home.principles.map((item, i) => (
              <div className="admin-grid admin-grid--two" key={i}>
                <TextField label={`Principle ${i + 1} label`} value={item.label} onChange={(v) => setPage("home", { ...draft.pages.home, principles: draft.pages.home.principles.map((x, j) => j === i ? { ...x, label: v } : x) })} />
                <TextField label="Principle title" value={item.title} onChange={(v) => setPage("home", { ...draft.pages.home, principles: draft.pages.home.principles.map((x, j) => j === i ? { ...x, title: v } : x) })} />
                <TextField label="Principle text" value={item.text} onChange={(v) => setPage("home", { ...draft.pages.home, principles: draft.pages.home.principles.map((x, j) => j === i ? { ...x, text: v } : x) })} rows={2} full />
                <div className="admin-field--full"><button type="button" className="admin-delete" onClick={() => setPage("home", { ...draft.pages.home, principles: draft.pages.home.principles.filter((_, j) => j !== i) })}><Trash2 size={14} /> Remove</button></div>
              </div>
            ))}
          </div>
          <div className="admin-list-editor">
            <div className="admin-list-head"><b>Background snapshot cards</b><button type="button" className="button button--quiet" onClick={() => setPage("home", { ...draft.pages.home, snapshotCards: [...draft.pages.home.snapshotCards, { label: "", title: "", text: "" }] })}><Plus size={15} /> Add card</button></div>
            {draft.pages.home.snapshotCards.map((card, i) => (
              <div className="admin-grid admin-grid--two" key={i}>
                <TextField label={`Card ${i + 1} label`} value={card.label} onChange={(v) => setPage("home", { ...draft.pages.home, snapshotCards: draft.pages.home.snapshotCards.map((x, j) => j === i ? { ...x, label: v } : x) })} />
                <TextField label="Card title" value={card.title} onChange={(v) => setPage("home", { ...draft.pages.home, snapshotCards: draft.pages.home.snapshotCards.map((x, j) => j === i ? { ...x, title: v } : x) })} />
                <TextField label="Card text" value={card.text} onChange={(v) => setPage("home", { ...draft.pages.home, snapshotCards: draft.pages.home.snapshotCards.map((x, j) => j === i ? { ...x, text: v } : x) })} rows={3} full />
                <div className="admin-field--full"><button type="button" className="admin-delete" onClick={() => setPage("home", { ...draft.pages.home, snapshotCards: draft.pages.home.snapshotCards.filter((_, j) => j !== i) })}><Trash2 size={14} /> Remove</button></div>
              </div>
            ))}
          </div>

          <h3 className="admin-subhead">Works page</h3>
          <div className="admin-grid admin-grid--two">
            <TextField label="Eyebrow line" value={draft.pages.works.eyebrow} onChange={(v) => setPage("works", { ...draft.pages.works, eyebrow: v })} />
            <TextField label="Page title" value={draft.pages.works.title} onChange={(v) => setPage("works", { ...draft.pages.works, title: v })} rows={2} />
            <TextField label="Intro text" value={draft.pages.works.intro} onChange={(v) => setPage("works", { ...draft.pages.works, intro: v })} rows={3} full />
            <TextField label="Mini projects kicker" value={draft.pages.works.miniKicker} onChange={(v) => setPage("works", { ...draft.pages.works, miniKicker: v })} />
            <TextField label="Mini projects title" value={draft.pages.works.miniTitle} onChange={(v) => setPage("works", { ...draft.pages.works, miniTitle: v })} rows={2} />
            <TextField label="Mini projects aside" value={draft.pages.works.miniAside} onChange={(v) => setPage("works", { ...draft.pages.works, miniAside: v })} rows={3} />
            <TextField label="Endnote text" value={draft.pages.works.endnoteText} onChange={(v) => setPage("works", { ...draft.pages.works, endnoteText: v })} />
            <TextField label="Bottom CTA kicker" value={draft.pages.works.ctaKicker} onChange={(v) => setPage("works", { ...draft.pages.works, ctaKicker: v })} />
            <TextField label="Bottom CTA title" value={draft.pages.works.ctaTitle} onChange={(v) => setPage("works", { ...draft.pages.works, ctaTitle: v })} rows={2} />
            <TextField label="Intro side note — featured label" value={draft.pages.works.introSideFeaturedLabel} onChange={(v) => setPage("works", { ...draft.pages.works, introSideFeaturedLabel: v })} />
            <TextField label="Intro side note — mini label" value={draft.pages.works.introSideMiniLabel} onChange={(v) => setPage("works", { ...draft.pages.works, introSideMiniLabel: v })} />
            <TextField label="Project count label" value={draft.pages.works.featuredCountLabel} onChange={(v) => setPage("works", { ...draft.pages.works, featuredCountLabel: v })} />
            <TextField label="Filter button — All" value={draft.pages.works.filterAllLabel} onChange={(v) => setPage("works", { ...draft.pages.works, filterAllLabel: v })} />
            <TextField label="Filter button — Interactive" value={draft.pages.works.filterInteractiveLabel} onChange={(v) => setPage("works", { ...draft.pages.works, filterInteractiveLabel: v })} />
            <TextField label="Filter button — Web apps" value={draft.pages.works.filterWebLabel} onChange={(v) => setPage("works", { ...draft.pages.works, filterWebLabel: v })} />
            <TextField label="Filter button — Games" value={draft.pages.works.filterGamesLabel} onChange={(v) => setPage("works", { ...draft.pages.works, filterGamesLabel: v })} />
            <TextField label="“Read my story” link" value={draft.pages.works.readStoryLabel} onChange={(v) => setPage("works", { ...draft.pages.works, readStoryLabel: v })} />
            <TextField label="“Contact me” button" value={draft.pages.works.contactMeLabel} onChange={(v) => setPage("works", { ...draft.pages.works, contactMeLabel: v })} />
          </div>

          <h3 className="admin-subhead">Skills page</h3>
          <div className="admin-grid admin-grid--two">
            <TextField label="Eyebrow line" value={draft.pages.skills.eyebrow} onChange={(v) => setPage("skills", { ...draft.pages.skills, eyebrow: v })} />
            <TextField label="Page title" value={draft.pages.skills.title} onChange={(v) => setPage("skills", { ...draft.pages.skills, title: v })} rows={2} />
            <TextField label="Intro text" value={draft.pages.skills.intro} onChange={(v) => setPage("skills", { ...draft.pages.skills, intro: v })} rows={3} full />
            <TextField label="Toolkit kicker" value={draft.pages.skills.toolkitKicker} onChange={(v) => setPage("skills", { ...draft.pages.skills, toolkitKicker: v })} />
            <TextField label="Toolkit title" value={draft.pages.skills.toolkitTitle} onChange={(v) => setPage("skills", { ...draft.pages.skills, toolkitTitle: v })} rows={2} />
            <TextField label="Toolkit aside" value={draft.pages.skills.toolkitAside} onChange={(v) => setPage("skills", { ...draft.pages.skills, toolkitAside: v })} rows={3} />
            <TextField label="Direction kicker" value={draft.pages.skills.directionKicker} onChange={(v) => setPage("skills", { ...draft.pages.skills, directionKicker: v })} />
            <TextField label="Direction title" value={draft.pages.skills.directionTitle} onChange={(v) => setPage("skills", { ...draft.pages.skills, directionTitle: v })} rows={2} />
            <TextField label="Direction text" value={draft.pages.skills.directionText} onChange={(v) => setPage("skills", { ...draft.pages.skills, directionText: v })} rows={4} full />
            <TextField label="CTA kicker" value={draft.pages.skills.ctaKicker} onChange={(v) => setPage("skills", { ...draft.pages.skills, ctaKicker: v })} />
            <TextField label="CTA title" value={draft.pages.skills.ctaTitle} onChange={(v) => setPage("skills", { ...draft.pages.skills, ctaTitle: v })} rows={2} />
            <TextField label="CTA text" value={draft.pages.skills.ctaText} onChange={(v) => setPage("skills", { ...draft.pages.skills, ctaText: v })} rows={2} />
            <TextField label="Skills count label" value={draft.pages.skills.skillsCountLabel} onChange={(v) => setPage("skills", { ...draft.pages.skills, skillsCountLabel: v })} />
            <TextField label="Groups label — before number" value={draft.pages.skills.groupsLabelPrefix} onChange={(v) => setPage("skills", { ...draft.pages.skills, groupsLabelPrefix: v })} />
            <TextField label="Groups label — after number" value={draft.pages.skills.groupsLabelSuffix} onChange={(v) => setPage("skills", { ...draft.pages.skills, groupsLabelSuffix: v })} />
            <TextField label="Card suffix (e.g. / TOOLKIT)" value={draft.pages.skills.toolkitSuffix} onChange={(v) => setPage("skills", { ...draft.pages.skills, toolkitSuffix: v })} />
            <TextField label="Direction link text" value={draft.pages.skills.directionLinkLabel} onChange={(v) => setPage("skills", { ...draft.pages.skills, directionLinkLabel: v })} />
            <TextField label="“Contact me” button" value={draft.pages.skills.contactMeLabel} onChange={(v) => setPage("skills", { ...draft.pages.skills, contactMeLabel: v })} />
          </div>

          <h3 className="admin-subhead">About page</h3>
          <div className="admin-grid admin-grid--two">
            <TextField label="Eyebrow line (location added after)" value={draft.pages.about.eyebrow} onChange={(v) => setPage("about", { ...draft.pages.about, eyebrow: v })} />
            <TextField label="Page title" value={draft.pages.about.title} onChange={(v) => setPage("about", { ...draft.pages.about, title: v })} rows={2} />
            <TextField label="Intro text" value={draft.pages.about.intro} onChange={(v) => setPage("about", { ...draft.pages.about, intro: v })} rows={3} full />
            <TextField label="Story kicker" value={draft.pages.about.storyKicker} onChange={(v) => setPage("about", { ...draft.pages.about, storyKicker: v })} />
            <TextField label="Story title" value={draft.pages.about.storyTitle} onChange={(v) => setPage("about", { ...draft.pages.about, storyTitle: v })} rows={2} />
            <TextField label="Story paragraphs — one per line" value={toLines(draft.pages.about.storyParagraphs)} onChange={(v) => setPage("about", { ...draft.pages.about, storyParagraphs: fromLines(v) })} rows={6} full />
            <TextField label="Direction kicker" value={draft.pages.about.directionKicker} onChange={(v) => setPage("about", { ...draft.pages.about, directionKicker: v })} />
            <TextField label="Direction title" value={draft.pages.about.directionTitle} onChange={(v) => setPage("about", { ...draft.pages.about, directionTitle: v })} rows={2} />
            <TextField label="Direction text" value={draft.pages.about.directionText} onChange={(v) => setPage("about", { ...draft.pages.about, directionText: v })} rows={3} full />
            <TextField label="Direction steps — one per line" value={toLines(draft.pages.about.directionSteps)} onChange={(v) => setPage("about", { ...draft.pages.about, directionSteps: fromLines(v) })} rows={3} />
            <TextField label="Education kicker" value={draft.pages.about.educationKicker} onChange={(v) => setPage("about", { ...draft.pages.about, educationKicker: v })} />
            <TextField label="Education title" value={draft.pages.about.educationTitle} onChange={(v) => setPage("about", { ...draft.pages.about, educationTitle: v })} rows={2} />
            <TextField label="Skills kicker" value={draft.pages.about.skillsKicker} onChange={(v) => setPage("about", { ...draft.pages.about, skillsKicker: v })} />
            <TextField label="Skills title" value={draft.pages.about.skillsTitle} onChange={(v) => setPage("about", { ...draft.pages.about, skillsTitle: v })} rows={2} />
            <TextField label="Skills aside" value={draft.pages.about.skillsAside} onChange={(v) => setPage("about", { ...draft.pages.about, skillsAside: v })} rows={3} />
            <TextField label="Skills caveat note" value={draft.pages.about.skillsCaveat} onChange={(v) => setPage("about", { ...draft.pages.about, skillsCaveat: v })} rows={3} full />
            <TextField label="Experience kicker" value={draft.pages.about.experienceKicker} onChange={(v) => setPage("about", { ...draft.pages.about, experienceKicker: v })} />
            <TextField label="Experience title" value={draft.pages.about.experienceTitle} onChange={(v) => setPage("about", { ...draft.pages.about, experienceTitle: v })} rows={2} />
            <TextField label="Courses kicker" value={draft.pages.about.coursesKicker} onChange={(v) => setPage("about", { ...draft.pages.about, coursesKicker: v })} />
            <TextField label="Courses title" value={draft.pages.about.coursesTitle} onChange={(v) => setPage("about", { ...draft.pages.about, coursesTitle: v })} rows={2} />
            <TextField label="Bottom kicker" value={draft.pages.about.bottomKicker} onChange={(v) => setPage("about", { ...draft.pages.about, bottomKicker: v })} />
            <TextField label="Bottom title" value={draft.pages.about.bottomTitle} onChange={(v) => setPage("about", { ...draft.pages.about, bottomTitle: v })} rows={2} />
            <TextField label="Résumé button" value={draft.pages.about.resumeLabel} onChange={(v) => setPage("about", { ...draft.pages.about, resumeLabel: v })} />
            <TextField label="Skill card suffix (e.g. / TOOLKIT)" value={draft.pages.about.toolkitSuffix} onChange={(v) => setPage("about", { ...draft.pages.about, toolkitSuffix: v })} />
            <TextField label="“Contact me” button" value={draft.pages.about.contactMeLabel} onChange={(v) => setPage("about", { ...draft.pages.about, contactMeLabel: v })} />
          </div>
          <div className="admin-list-editor">
            <div className="admin-list-head"><b>Education entries</b><button type="button" className="button button--quiet" onClick={() => setPage("about", { ...draft.pages.about, education: [...draft.pages.about.education, { date: "", name: "", place: "", note: "" }] })}><Plus size={15} /> Add education entry</button></div>
            {draft.pages.about.education.map((item, i) => (
              <div className="admin-grid admin-grid--two" key={i}>
                <TextField label={`Entry ${i + 1} date`} value={item.date} onChange={(v) => setPage("about", { ...draft.pages.about, education: draft.pages.about.education.map((x, j) => j === i ? { ...x, date: v } : x) })} />
                <TextField label="Entry note (e.g. CGPA)" value={item.note} onChange={(v) => setPage("about", { ...draft.pages.about, education: draft.pages.about.education.map((x, j) => j === i ? { ...x, note: v } : x) })} />
                <TextField label="Entry title" value={item.name} onChange={(v) => setPage("about", { ...draft.pages.about, education: draft.pages.about.education.map((x, j) => j === i ? { ...x, name: v } : x) })} full />
                <TextField label="Entry place" value={item.place} onChange={(v) => setPage("about", { ...draft.pages.about, education: draft.pages.about.education.map((x, j) => j === i ? { ...x, place: v } : x) })} full />
                <div className="admin-field--full"><button type="button" className="admin-delete" onClick={() => setPage("about", { ...draft.pages.about, education: draft.pages.about.education.filter((_, j) => j !== i) })}><Trash2 size={14} /> Remove</button></div>
              </div>
            ))}
          </div>
          <div className="admin-list-editor">
            <div className="admin-list-head"><b>Training &amp; contribution cards</b><button type="button" className="button button--quiet" onClick={() => setPage("about", { ...draft.pages.about, experience: [...draft.pages.about.experience, { label: "", title: "", text: "", linkLabel: "" }] })}><Plus size={15} /> Add card</button></div>
            {draft.pages.about.experience.map((item, i) => (
              <div className="admin-grid admin-grid--two" key={i}>
                <TextField label={`Card ${i + 1} label`} value={item.label} onChange={(v) => setPage("about", { ...draft.pages.about, experience: draft.pages.about.experience.map((x, j) => j === i ? { ...x, label: v } : x) })} />
                <TextField label="Card title" value={item.title} onChange={(v) => setPage("about", { ...draft.pages.about, experience: draft.pages.about.experience.map((x, j) => j === i ? { ...x, title: v } : x) })} />
                <TextField label="Card text" value={item.text} onChange={(v) => setPage("about", { ...draft.pages.about, experience: draft.pages.about.experience.map((x, j) => j === i ? { ...x, text: v } : x) })} rows={3} full />
                <TextField label="Link label (blank = no link)" value={item.linkLabel} onChange={(v) => setPage("about", { ...draft.pages.about, experience: draft.pages.about.experience.map((x, j) => j === i ? { ...x, linkLabel: v } : x) })} />
                <div className="admin-field--full"><button type="button" className="admin-delete" onClick={() => setPage("about", { ...draft.pages.about, experience: draft.pages.about.experience.filter((_, j) => j !== i) })}><Trash2 size={14} /> Remove</button></div>
              </div>
            ))}
          </div>
          <div className="admin-list-editor">
            <div className="admin-list-head"><b>Courses &amp; certificates</b><button type="button" className="button button--quiet" onClick={() => setPage("about", { ...draft.pages.about, courses: [...draft.pages.about.courses, { title: "", provider: "" }] })}><Plus size={15} /> Add course</button></div>
            {draft.pages.about.courses.map((course, i) => (
              <div className="admin-grid admin-grid--two" key={i}>
                <TextField label={`Course ${i + 1} title`} value={course.title} onChange={(v) => setPage("about", { ...draft.pages.about, courses: draft.pages.about.courses.map((x, j) => j === i ? { ...x, title: v } : x) })} />
                <TextField label="Provider line" value={course.provider} onChange={(v) => setPage("about", { ...draft.pages.about, courses: draft.pages.about.courses.map((x, j) => j === i ? { ...x, provider: v } : x) })} />
                <div className="admin-field--full"><button type="button" className="admin-delete" onClick={() => setPage("about", { ...draft.pages.about, courses: draft.pages.about.courses.filter((_, j) => j !== i) })}><Trash2 size={14} /> Remove</button></div>
              </div>
            ))}
          </div>

          <h3 className="admin-subhead">Contact page</h3>
          <div className="admin-grid admin-grid--two">
            <TextField label="Eyebrow line (location added after)" value={draft.pages.contact.eyebrow} onChange={(v) => setPage("contact", { ...draft.pages.contact, eyebrow: v })} />
            <TextField label="Page title" value={draft.pages.contact.title} onChange={(v) => setPage("contact", { ...draft.pages.contact, title: v })} rows={2} />
            <TextField label="Intro text" value={draft.pages.contact.intro} onChange={(v) => setPage("contact", { ...draft.pages.contact, intro: v })} rows={3} full />
            <TextField label="Email card label" value={draft.pages.contact.primaryLabel} onChange={(v) => setPage("contact", { ...draft.pages.contact, primaryLabel: v })} />
            <TextField label="Email card title" value={draft.pages.contact.primaryTitle} onChange={(v) => setPage("contact", { ...draft.pages.contact, primaryTitle: v })} rows={2} />
            <TextField label="LinkedIn link label" value={draft.pages.contact.socialLabels.linkedin} onChange={(v) => setPage("contact", { ...draft.pages.contact, socialLabels: { ...draft.pages.contact.socialLabels, linkedin: v } })} />
            <TextField label="GitHub link label" value={draft.pages.contact.socialLabels.github} onChange={(v) => setPage("contact", { ...draft.pages.contact, socialLabels: { ...draft.pages.contact.socialLabels, github: v } })} />

            <TextField label="Bottom label" value={draft.pages.contact.bottomLabel} onChange={(v) => setPage("contact", { ...draft.pages.contact, bottomLabel: v })} />
            <TextField label="Bottom text" value={draft.pages.contact.bottomText} onChange={(v) => setPage("contact", { ...draft.pages.contact, bottomText: v })} rows={2} />
            <TextField label="Small note at the very bottom" value={draft.pages.contact.noteText} onChange={(v) => setPage("contact", { ...draft.pages.contact, noteText: v })} rows={2} full />
            <TextField label="Gmail button text" value={draft.pages.contact.gmailButtonLabel} onChange={(v) => setPage("contact", { ...draft.pages.contact, gmailButtonLabel: v })} />
            <TextField label="Copy-email button text" value={draft.pages.contact.copyEmailLabel} onChange={(v) => setPage("contact", { ...draft.pages.contact, copyEmailLabel: v })} />
            <TextField label="“Copied” confirmation text" value={draft.pages.contact.copiedLabel} onChange={(v) => setPage("contact", { ...draft.pages.contact, copiedLabel: v })} />
            <TextField label="Phone label" value={draft.pages.contact.phoneLabel} onChange={(v) => setPage("contact", { ...draft.pages.contact, phoneLabel: v })} />
            <TextField label="Location label" value={draft.pages.contact.basedInLabel} onChange={(v) => setPage("contact", { ...draft.pages.contact, basedInLabel: v })} />
            <TextField label="Résumé button" value={draft.pages.contact.resumeLabel} onChange={(v) => setPage("contact", { ...draft.pages.contact, resumeLabel: v })} />
          </div>

          <h3 className="admin-subhead">Project pages &amp; 404</h3>
          <div className="admin-grid admin-grid--two">
            <TextField label="“No live demo” message" value={draft.pages.caseStudy.demoUnavailable} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, demoUnavailable: v })} />
            <TextField label="Meta row — case study value" value={draft.pages.caseStudy.metaCaseStudyValue} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, metaCaseStudyValue: v })} />
            <TextField label="Side note under the contents list" value={draft.pages.caseStudy.railNote} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, railNote: v })} rows={2} full />
            <TextField label="Section 1 kicker" value={draft.pages.caseStudy.overviewKicker} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, overviewKicker: v })} />
            <TextField label="Section 1 title" value={draft.pages.caseStudy.overviewTitle} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, overviewTitle: v })} />
            <TextField label="Section 2 kicker" value={draft.pages.caseStudy.featuresKicker} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, featuresKicker: v })} />
            <TextField label="Section 2 title" value={draft.pages.caseStudy.featuresTitle} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, featuresTitle: v })} />
            <TextField label="Section 3 kicker" value={draft.pages.caseStudy.skillsKicker} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, skillsKicker: v })} />
            <TextField label="Section 3 title" value={draft.pages.caseStudy.skillsTitle} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, skillsTitle: v })} />
            <TextField label="Section 3 lead text" value={draft.pages.caseStudy.skillsLead} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, skillsLead: v })} rows={2} full />
            <TextField label="Technology subheading" value={draft.pages.caseStudy.technologyTitle} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, technologyTitle: v })} />
            <TextField label="Next-direction kicker" value={draft.pages.caseStudy.nextKicker} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, nextKicker: v })} />
            <TextField label="Next-direction title" value={draft.pages.caseStudy.nextTitle} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, nextTitle: v })} />
            <TextField label="404 code line" value={draft.pages.notFound.code} onChange={(v) => setPage("notFound", { ...draft.pages.notFound, code: v })} />
            <TextField label="404 title" value={draft.pages.notFound.title} onChange={(v) => setPage("notFound", { ...draft.pages.notFound, title: v })} rows={2} />
            <TextField label="404 text" value={draft.pages.notFound.text} onChange={(v) => setPage("notFound", { ...draft.pages.notFound, text: v })} rows={2} />
            <TextField label="Footer tagline" value={draft.pages.footer.tagline} onChange={(v) => setPage("footer", { ...draft.pages.footer, tagline: v })} full />
            <TextField label="“All works” breadcrumb" value={draft.pages.caseStudy.allWorksLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, allWorksLabel: v })} />
            <TextField label="Eyebrow “project note” label" value={draft.pages.caseStudy.projectNoteLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, projectNoteLabel: v })} />
            <TextField label="“Visit live site” button" value={draft.pages.caseStudy.visitLiveLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, visitLiveLabel: v })} />
            <TextField label="“View source” button" value={draft.pages.caseStudy.viewSourceLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, viewSourceLabel: v })} />
            <TextField label="“Ask about this project” button" value={draft.pages.caseStudy.askLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, askLabel: v })} />
            <TextField label="Visual caption suffix" value={draft.pages.caseStudy.visualCaptionSuffix} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, visualCaptionSuffix: v })} />
            <TextField label="Meta label — project type" value={draft.pages.caseStudy.metaProjectTypeLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, metaProjectTypeLabel: v })} />
            <TextField label="Meta label — technology" value={draft.pages.caseStudy.metaTechnologyLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, metaTechnologyLabel: v })} />
            <TextField label="Meta label — case study" value={draft.pages.caseStudy.metaCaseStudyLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, metaCaseStudyLabel: v })} />
            <TextField label="Side rail heading" value={draft.pages.caseStudy.inThisNoteLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, inThisNoteLabel: v })} />
            <TextField label="Side rail link 1" value={draft.pages.caseStudy.railOverviewLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, railOverviewLabel: v })} />
            <TextField label="Side rail link 2" value={draft.pages.caseStudy.railFeaturesLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, railFeaturesLabel: v })} />
            <TextField label="Side rail link 3" value={draft.pages.caseStudy.railSkillsLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, railSkillsLabel: v })} />
            <TextField label="Side rail link 4" value={draft.pages.caseStudy.railNextLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, railNextLabel: v })} />
            <TextField label="Pagination — previous" value={draft.pages.caseStudy.previousLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, previousLabel: v })} />
            <TextField label="Pagination — next" value={draft.pages.caseStudy.nextLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, nextLabel: v })} />
            <TextField label="Pagination — all projects" value={draft.pages.caseStudy.allProjectsLabel} onChange={(v) => setPage("caseStudy", { ...draft.pages.caseStudy, allProjectsLabel: v })} />
            <TextField label="404 “Back home” button" value={draft.pages.notFound.backHomeLabel} onChange={(v) => setPage("notFound", { ...draft.pages.notFound, backHomeLabel: v })} />
            <TextField label="404 “Browse Works” link" value={draft.pages.notFound.browseWorksLabel} onChange={(v) => setPage("notFound", { ...draft.pages.notFound, browseWorksLabel: v })} />
            <TextField label="Header brand name" value={draft.pages.navigation.brandName} onChange={(v) => setPage("navigation", { ...draft.pages.navigation, brandName: v })} />
            <TextField label="Nav — Home" value={draft.pages.navigation.homeLabel} onChange={(v) => setPage("navigation", { ...draft.pages.navigation, homeLabel: v })} />
            <TextField label="Nav — Works" value={draft.pages.navigation.worksLabel} onChange={(v) => setPage("navigation", { ...draft.pages.navigation, worksLabel: v })} />
            <TextField label="Nav — Skills" value={draft.pages.navigation.skillsLabel} onChange={(v) => setPage("navigation", { ...draft.pages.navigation, skillsLabel: v })} />
            <TextField label="Nav — About" value={draft.pages.navigation.aboutLabel} onChange={(v) => setPage("navigation", { ...draft.pages.navigation, aboutLabel: v })} />
            <TextField label="Nav — Contact" value={draft.pages.navigation.contactLabel} onChange={(v) => setPage("navigation", { ...draft.pages.navigation, contactLabel: v })} />
            <TextField label="“Skip to content” link" value={draft.pages.navigation.skipLabel} onChange={(v) => setPage("navigation", { ...draft.pages.navigation, skipLabel: v })} />
            <TextField label="Footer brand name" value={draft.pages.footer.brandName} onChange={(v) => setPage("footer", { ...draft.pages.footer, brandName: v })} />
            <TextField label="Footer link — Works" value={draft.pages.footer.worksLabel} onChange={(v) => setPage("footer", { ...draft.pages.footer, worksLabel: v })} />
            <TextField label="Footer link — Skills" value={draft.pages.footer.skillsLabel} onChange={(v) => setPage("footer", { ...draft.pages.footer, skillsLabel: v })} />
            <TextField label="Footer link — About" value={draft.pages.footer.aboutLabel} onChange={(v) => setPage("footer", { ...draft.pages.footer, aboutLabel: v })} />
            <TextField label="Footer — “Contact me”" value={draft.pages.footer.contactMeLabel} onChange={(v) => setPage("footer", { ...draft.pages.footer, contactMeLabel: v })} />
            <TextField label="Project card — “Live site” tag" value={draft.pages.projectCard.liveSiteLabel} onChange={(v) => setPage("projectCard", { ...draft.pages.projectCard, liveSiteLabel: v })} />
            <TextField label="Project card — case study link" value={draft.pages.projectCard.readCaseStudyLabel} onChange={(v) => setPage("projectCard", { ...draft.pages.projectCard, readCaseStudyLabel: v })} />
            <TextField label="Project card — live site link" value={draft.pages.projectCard.visitLiveSiteLabel} onChange={(v) => setPage("projectCard", { ...draft.pages.projectCard, visitLiveSiteLabel: v })} />
            <TextField label="Project card — source link" value={draft.pages.projectCard.sourceLabel} onChange={(v) => setPage("projectCard", { ...draft.pages.projectCard, sourceLabel: v })} />
          </div>
        </section>
      )}

      <footer className="admin-footer">
        <p>Tip: after saving, open the live site in a new tab to see your changes exactly as recruiters will.</p>
        <button type="button" className="button button--coral" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="spin" size={16} /> : <Save size={16} />} {saving ? "Saving…" : "Save changes"}
        </button>
      </footer>
    </main>
  );
}
