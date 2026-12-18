"use client";

import { useState } from "react";
import type { AnchorHTMLAttributes, PointerEvent, FormEvent } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Layers3,
  LayoutGrid,
  Menu,
  MessageCircle,
  Network,
  TrendingUp,
  Handshake,
  Workflow,
  Send,
  MessageSquareText,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

import {
  navigationLinks,
  heroContent,
  socialPlatforms,
  creativeTools,
  heroLogos,
  landingSections,
  footerLinks,
} from "../data/landing-page.data";

const featureIcons = [MessageSquareText, Layers3, Sparkles];

const navigationIcons: Record<string, LucideIcon> = {
  create: LayoutGrid,
  insights: TrendingUp,
  collaborate: Handshake,
  api: Network,
  publish: Send,
  community: MessageCircle,
  ai: Sparkles,
  mcp: Workflow,
};

const integrationLogos = [...socialPlatforms, ...creativeTools];

type NavigationMenuItem = {
  label: string;
  description?: string;
  href: string;
  icon?: string;
  badge?: string;
};

type IntegrationMenuItem = {
  name: string;
  href?: string;
};

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

function SmartLink({ href, ...props }: SmartLinkProps) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return <Link href={href} {...props} />;
  }

  return <a href={href} {...props} />;
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [heroActive, setHeroActive] = useState(false);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();

    setPointer({
      x: (event.clientX - bounds.left) / bounds.width - 0.5,
      y: (event.clientY - bounds.top) / bounds.height - 0.5,
    });
  }

  function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) return;

    window.location.href = `mailto:hello@hervieo.com?subject=${encodeURIComponent(
      "Get started with Hervieo",
    )}&body=${encodeURIComponent(`Please contact me at ${email}.`)}`;
  }

  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <SmartLink
            href="/"
            className="flex shrink-0 items-center"
            aria-label="Hervieo home"
          >
            <img
              src="/brand/hervieo-light.png"
              alt="Hervieo"
              className="h-12 w-auto object-contain dark:hidden"
            />
            <img
              src="/brand/hervieo-dark.png"
              alt="Hervieo"
              className="hidden h-12 w-auto object-contain dark:block"
            />
          </SmartLink>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden h-full items-center gap-1 md:flex"
            aria-label="Main navigation"
          >
            {navigationLinks.map((link) => {
              if ("href" in link && typeof link.href === "string") {
                return (
                  <SmartLink
                    key={link.label}
                    href={link.href}
                    className="rounded-lg px-3 py-2 text-sm cursor-pointer font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </SmartLink>
                );
              }

              const columns: NavigationMenuItem[][] =
                "columns" in link
                  ? ((link.columns as NavigationMenuItem[][]) ?? [])
                  : [];

              const channels: IntegrationMenuItem[] =
                "channels" in link ? (link.channels ?? []) : [];

              const tools: IntegrationMenuItem[] =
                "tools" in link ? (link.tools ?? []) : [];

              const allIntegrationsHref =
                "allIntegrationsHref" in link
                  ? (link.allIntegrationsHref ?? "/integrations")
                  : "/integrations";

              const isOpen = activeDropdown === link.label;

              return (
                <div
                  key={link.label}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                  onFocus={() => setActiveDropdown(link.label)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setActiveDropdown(isOpen ? null : link.label)
                    }
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isOpen
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className={`absolute left-1/2 top-[calc(100%-1px)] z-50 -translate-x-1/2 rounded-2xl border border-border bg-card p-6 shadow-2xl shadow-black/10 ${
                        link.label === "Integrations"
                          ? "w-[min(940px,calc(100vw-48px))]"
                          : link.label === "Features"
                            ? "w-[min(700px,calc(100vw-48px))]"
                            : "w-[min(620px,calc(100vw-48px))]"
                      }`}
                    >
                      {link.label === "Integrations" ? (
                        <div className="grid gap-7 lg:grid-cols-[1.8fr_1fr]">
                          <div>
                            <p className="mb-4 border-b border-border pb-3 text-[10px] font-bold tracking-[0.18em] text-muted-foreground">
                              CHANNELS
                            </p>

                            <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
                              {channels.map((item) => {
                                const platform = integrationLogos.find(
                                  (logo) => logo.name === item.name,
                                );

                                return (
                                  <SmartLink
                                    key={item.name}
                                    href={item.href ?? "/integrations"}
                                    className="flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium transition hover:bg-muted"
                                  >
                                    {platform && (
                                      <img
                                        src={platform.logo}
                                        alt=""
                                        className={`h-[18px] w-[18px] shrink-0 object-contain ${
                                          [
                                            "X",
                                            "TikTok",
                                            "Threads",
                                            "CapCut",
                                            "ChatGPT",
                                            "Notion",
                                          ].includes(platform.name)
                                            ? "dark:brightness-0 dark:invert"
                                            : ""
                                        }`}
                                      />
                                    )}

                                    <span className="truncate">
                                      {item.name}
                                    </span>
                                  </SmartLink>
                                );
                              })}
                            </div>
                          </div>

                          <div className="border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                            <p className="mb-4 border-b border-border pb-3 text-[10px] font-bold tracking-[0.18em] text-muted-foreground">
                              TOOLS
                            </p>

                            <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                              {tools.map((item) => {
                                const tool = integrationLogos.find(
                                  (logo) => logo.name === item.name,
                                );

                                return (
                                  <SmartLink
                                    key={item.name}
                                    href={item.href ?? "/integrations"}
                                    className="flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium transition hover:bg-muted"
                                  >
                                    {tool && (
                                      <img
                                        src={tool.logo}
                                        alt=""
                                        className="h-[18px] w-[18px] shrink-0 object-contain"
                                      />
                                    )}

                                    <span className="truncate">
                                      {item.name}
                                    </span>
                                  </SmartLink>
                                );
                              })}
                            </div>

                            <SmartLink
                              href={allIntegrationsHref}
                              className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground underline underline-offset-4 transition hover:text-foreground"
                            >
                              See all integrations
                              <ArrowUpRight size={13} />
                            </SmartLink>
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`grid gap-x-8 gap-y-5 ${
                            columns.length > 1 ? "grid-cols-2" : "grid-cols-1"
                          }`}
                        >
                          {columns.map((column, columnIndex) => (
                            <div key={columnIndex} className="space-y-5">
                              {column.map((item) => {
                                const Icon = item.icon
                                  ? navigationIcons[item.icon]
                                  : undefined;

                                return (
                                  <SmartLink
                                    key={item.label}
                                    href={item.href}
                                    className="group flex gap-3 rounded-xl p-2 transition hover:bg-muted"
                                  >
                                    {Icon && (
                                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition group-hover:bg-background group-hover:text-primary">
                                        <Icon size={17} />
                                      </span>
                                    )}

                                    <span className="min-w-0">
                                      <span className="flex items-center gap-2 text-sm font-semibold">
                                        {item.label}

                                        {item.badge && (
                                          <span className="rounded-full bg-green-500/15 px-2 py-0.5 text-[10px] font-semibold text-green-600">
                                            {item.badge}
                                          </span>
                                        )}
                                      </span>

                                      {item.description && (
                                        <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                                          {item.description}
                                        </span>
                                      )}
                                    </span>
                                  </SmartLink>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* EXISTING DESKTOP BUTTONS */}
          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <SmartLink
              href="#pricing"
              className="rounded-full px-4 py-2.5 text-sm font-semibold transition hover:bg-muted"
            >
              Explore Hervieo
            </SmartLink>

            <SmartLink
              href="#get-started"
              className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-primary/30"
            >
              Get started
              <ArrowUpRight size={16} />
            </SmartLink>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setMobileDropdown(null);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="absolute left-0 right-0 top-full max-h-[calc(100vh-76px)] overflow-y-auto border-b border-border bg-background p-5 shadow-xl md:hidden">
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-1"
              aria-label="Mobile navigation"
            >
              {navigationLinks.map((link) => {
                if ("href" in link && typeof link.href === "string") {
                  return (
                    <SmartLink
                      key={link.label}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="rounded-xl px-4 py-3 cursor-pointer text-sm font-medium transition hover:bg-muted"
                    >
                      {link.label}
                    </SmartLink>
                  );
                }

                const columns: NavigationMenuItem[][] =
                  "columns" in link
                    ? ((link.columns as NavigationMenuItem[][]) ?? [])
                    : [];

                const channels: IntegrationMenuItem[] =
                  "channels" in link ? (link.channels ?? []) : [];

                const tools: IntegrationMenuItem[] =
                  "tools" in link ? (link.tools ?? []) : [];

                const allIntegrationsHref =
                  "allIntegrationsHref" in link
                    ? (link.allIntegrationsHref ?? "/integrations")
                    : "/integrations";

                const expanded = mobileDropdown === link.label;

                return (
                  <div key={link.label} className="rounded-xl">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileDropdown(expanded ? null : link.label)
                      }
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition hover:bg-muted"
                    >
                      {link.label}

                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {expanded && (
                      <div className="space-y-4 px-4 pb-4 pt-2">
                        {columns.map((column, index) => (
                          <div key={index} className="space-y-2">
                            {column.map((item) => (
                              <SmartLink
                                key={item.label}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="block rounded-lg py-2 text-sm transition hover:text-primary"
                              >
                                <span className="font-semibold">
                                  {item.label}
                                </span>

                                {item.description && (
                                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                                    {item.description}
                                  </span>
                                )}
                              </SmartLink>
                            ))}
                          </div>
                        ))}

                        {channels.length > 0 && (
                          <div>
                            <p className="mb-2 text-[10px] font-bold tracking-widest text-muted-foreground">
                              CHANNELS
                            </p>

                            <div className="grid grid-cols-2 gap-2">
                              {channels.map((item) => (
                                <SmartLink
                                  key={item.name}
                                  href={item.href ?? "/integrations"}
                                  onClick={() => setMenuOpen(false)}
                                  className="rounded-lg py-2 text-sm transition hover:text-primary"
                                >
                                  {item.name}
                                </SmartLink>
                              ))}
                            </div>
                          </div>
                        )}

                        {tools.length > 0 && (
                          <div>
                            <p className="mb-2 text-[10px] font-bold tracking-widest text-muted-foreground">
                              TOOLS
                            </p>

                            <div className="grid grid-cols-2 gap-2">
                              {tools.map((item) => (
                                <SmartLink
                                  key={item.name}
                                  href={item.href ?? "/integrations"}
                                  onClick={() => setMenuOpen(false)}
                                  className="rounded-lg py-2 text-sm transition hover:text-primary"
                                >
                                  {item.name}
                                </SmartLink>
                              ))}
                            </div>

                            <SmartLink
                              href={allIntegrationsHref}
                              onClick={() => setMenuOpen(false)}
                              className="mt-3 inline-flex text-xs font-medium text-muted-foreground underline underline-offset-4"
                            >
                              See all integrations
                            </SmartLink>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              <SmartLink
                href="#get-started"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                Get started
                <ArrowUpRight size={16} />
              </SmartLink>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        onPointerEnter={() => setHeroActive(true)}
        onPointerLeave={() => {
          setHeroActive(false);
          setPointer({ x: 0, y: 0 });
        }}
        onPointerMove={handlePointerMove}
        className="relative isolate overflow-hidden border-b border-border/60"
      >
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
            maskImage: "linear-gradient(to bottom, black, transparent 92%)",
          }}
        />

        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />

        {/* FLOATING SOCIAL AND CREATIVE TOOL LOGOS */}
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden xl:block">
          {heroLogos.map((platform, index) => {
            const positions = [
              { top: "12%", left: "5%" },
              { top: "30%", left: "12%" },
              { top: "52%", left: "4%" },
              { top: "72%", left: "13%" },
              { bottom: "8%", left: "27%" },

              { top: "12%", right: "5%" },
              { top: "30%", right: "12%" },
              { top: "52%", right: "4%" },
              { top: "72%", right: "13%" },
              { bottom: "8%", right: "27%" },

              { top: "7%", left: "23%" },
              { top: "7%", left: "39%" },
              { top: "7%", right: "39%" },
              { top: "7%", right: "23%" },

              { bottom: "7%", left: "39%" },
              { bottom: "7%", right: "39%" },

              { top: "43%", left: "19%" },
              { top: "63%", left: "24%" },
              { top: "43%", right: "19%" },
              { top: "63%", right: "24%" },

              { top: "34%", left: "27%" },
              { top: "34%", right: "27%" },
              { bottom: "23%", left: "47%" },
            ];

            const movement = heroActive ? 1 : 0;

            return (
              <div
                key={platform.name}
                className="absolute flex h-[50px] w-[50px] items-center justify-center rounded-[7px] bg-card/90 shadow-xl shadow-black/5 backdrop-blur-md transition-transform duration-300 ease-out"
                style={{
                  ...positions[index],
                  transform: `translate(${pointer.x * (index % 2 ? -24 : 24) * movement}px, ${pointer.y * (index % 2 ? -24 : 24) * movement}px) rotate(${pointer.x * 7 * movement}deg)`,
                }}
              >
                <img
                  src={platform.logo}
                  alt={platform.name}
                  className={`h-6 w-6 object-contain ${
                    [
                      "X",
                      "TikTok",
                      "Threads",
                      "CapCut",
                      "ChatGPT",
                      "Notion",
                    ].includes(platform.name)
                      ? "dark:brightness-0 dark:invert"
                      : ""
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div className="mx-auto flex min-h-[680px] max-w-5xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8 lg:min-h-[760px]">
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.12] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
            {heroContent.title.split("Every platform.")[0]}
            <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
              Every platform.
            </span>
            <br className="hidden sm:block" />
            All in sync.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {heroContent.description}
          </p>

          <form
            onSubmit={handleSignup}
            className="mt-9 flex w-full max-w-[510px] flex-col gap-3 rounded-2xl border border-border bg-card p-2 shadow-xl shadow-black/[0.06] sm:flex-row sm:rounded-full"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={heroContent.inputPlaceholder}
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              {heroContent.buttonText}
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-4 text-xs text-muted-foreground">
            {heroContent.note}
          </p>

          <SmartLink
            href="#connections"
            className="mt-12 flex items-center gap-2 text-xs font-medium text-muted-foreground transition hover:text-foreground"
          >
            Discover what you can do with Hervieo
            <ArrowDown size={14} />
          </SmartLink>
        </div>
      </section>

      {/* SOCIAL CONNECTIONS */}
      <section id="connections" className="px-2 py-24 sm:px-5 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-primary">
              {landingSections.connections.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              {landingSections.connections.title}
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              {landingSections.connections.description}
            </p>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            {socialPlatforms.map((platform) => (
              <div
                key={platform.name}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={platform.logo}
                  alt={platform.name}
                  className={`h-6 w-6 object-contain ${
                    ["X", "TikTok", "Threads"].includes(platform.name)
                      ? "dark:brightness-0 dark:invert"
                      : ""
                  }`}
                />

                <span className="text-sm font-medium">{platform.name}</span>
              </div>
            ))}
          </div>

          <p className="mt-7 text-center text-xs text-muted-foreground">
            Platform availability will depend on supported integrations.
          </p>
        </div>
      </section>

      {/* CREATE ONCE, PUBLISH EVERYWHERE */}
      <section
        id="how-it-works"
        className="border-y border-border/70 bg-muted/30 px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-primary">
              {landingSections.howItWorks.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              {landingSections.howItWorks.title}
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-muted-foreground">
              {landingSections.howItWorks.description}
            </p>

            <div className="mt-10 space-y-7">
              {landingSections.howItWorks.steps.map((step) => (
                <div key={step.number} className="flex gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                    {step.number}
                  </span>

                  <div>
                    <h3 className="font-semibold">{step.title}</h3>

                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[28px] border border-border bg-card p-5 shadow-2xl shadow-black/[0.06] sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-5">
              <div>
                <p className="text-sm font-semibold">Your content workspace</p>

                <p className="mt-1 text-xs text-muted-foreground">
                  One idea, multiple destinations
                </p>
              </div>

              <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                AI ready
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-muted/30 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <Sparkles size={14} />
                ORIGINAL POST
              </div>

              <h3 className="mt-4 text-lg font-semibold">
                Big ideas deserve to be shared.
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Create something meaningful today. Your next great idea could
                reach someone who needs it.
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <Check size={14} className="text-primary" />
                Original content added
              </div>
            </div>

            <div className="my-5 flex justify-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20">
                <Zap size={18} />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {socialPlatforms.slice(0, 4).map((platform, index) => (
                <div
                  key={platform.name}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={platform.logo}
                      alt=""
                      className={`h-5 w-5 object-contain ${
                        ["X", "TikTok", "Threads"].includes(platform.name)
                          ? "dark:brightness-0 dark:invert"
                          : ""
                      }`}
                    />

                    <span className="text-xs font-semibold">
                      {platform.name}
                    </span>

                    <Check size={14} className="ml-auto text-green-500" />
                  </div>

                  <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    {
                      [
                        "A concise, engaging version for your audience.",
                        "A professional version of your original message.",
                        "A visual-first caption adapted for this platform.",
                        "A fresh version that keeps your message intact.",
                      ][index]
                    }
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI ADAPTATION */}
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-primary">
              {landingSections.aiAdaptation.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              {landingSections.aiAdaptation.title}
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              {landingSections.aiAdaptation.description}
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {landingSections.aiAdaptation.features.map((feature, index) => {
              const Icon = featureIcons[index];

              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {Icon && <Icon size={22} />}
                  </div>

                  <h3 className="mt-6 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCHEDULING */}
      <section
        id="scheduling"
        className="border-y border-border/70 bg-muted/30 px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-primary">
              {landingSections.scheduling.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              {landingSections.scheduling.title}
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              {landingSections.scheduling.description}
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <CalendarDays size={18} className="text-primary" />
              Plan your publishing calendar.
            </div>

            <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
              <Clock3 size={18} className="text-primary" />
              Organize posts for future publication.
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-5 shadow-xl shadow-black/[0.04] sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Content calendar</p>

                <p className="mt-1 text-xs text-muted-foreground">
                  A preview of your publishing workflow
                </p>
              </div>

              <CalendarDays size={21} className="text-primary" />
            </div>

            <div className="mt-7 grid grid-cols-7 gap-2 text-center text-[10px] text-muted-foreground">
              {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((day) => (
                <span key={day}>{day}</span>
              ))}

              {Array.from({ length: 28 }, (_, index) => (
                <div
                  key={index}
                  className={`flex aspect-square items-center justify-center rounded-lg text-xs ${
                    [2, 8, 13, 19, 24].includes(index)
                      ? "bg-primary text-white"
                      : "bg-muted/60"
                  }`}
                >
                  {index + 1}
                </div>
              ))}
            </div>

            <div className="mt-7 space-y-3">
              {[
                ["09:00 AM", "Morning content", "Scheduled"],
                ["01:30 PM", "Product update", "Planned"],
                ["05:00 PM", "Community post", "Scheduled"],
              ].map(([time, title, status]) => (
                <div
                  key={title}
                  className="flex items-center justify-between rounded-xl border border-border p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />

                    <div>
                      <p className="text-xs font-semibold">{title}</p>

                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {time}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] text-muted-foreground">
                    {status}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-center text-[10px] text-muted-foreground">
              Illustrative calendar preview
            </p>
          </div>
        </div>
      </section>

      {/* ANALYTICS */}
      <section id="analytics" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-primary">
              {landingSections.analytics.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              {landingSections.analytics.title}
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              {landingSections.analytics.description}
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <BarChart3 size={19} className="text-primary" />
              Understand your content performance.
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/[0.04] sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Performance overview</p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Example analytics dashboard
                </p>
              </div>

              <BarChart3 size={21} className="text-primary" />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                ["Reach", "Your audience"],
                ["Engagement", "Interactions"],
                ["Content", "Published posts"],
                ["Growth", "Audience changes"],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border bg-muted/30 p-4"
                >
                  <p className="text-sm font-semibold">{title}</p>

                  <p className="mt-2 text-xs text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex h-36 items-end gap-3 rounded-2xl border border-border bg-muted/20 px-5 pb-4 pt-5">
              {[35, 55, 42, 75, 58, 90, 68, 100, 78, 88, 62, 95].map(
                (height, index) => (
                  <div
                    key={index}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-primary/50 to-primary"
                    style={{ height: `${height}%` }}
                  />
                ),
              )}
            </div>

            <p className="mt-3 text-center text-[10px] text-muted-foreground">
              Illustrative chart — not live account data
            </p>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="border-y border-border/70 bg-muted/30 px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-primary">
              {landingSections.workflow.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              {landingSections.workflow.title}
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              {landingSections.workflow.description}
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {landingSections.workflow.features.map((feature, index) => (
              <div
                key={feature}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Check size={19} />
                </div>

                <p className="mt-5 text-sm font-semibold">{feature}</p>

                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  {
                    [
                      "Keep your ideas and posts organized.",
                      "Keep your social channels in one workspace.",
                      "Prepare your upcoming content.",
                      "Bring your publishing activities together.",
                    ][index]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl rounded-[32px] border border-border bg-card px-6 py-16 text-center shadow-xl shadow-black/[0.04] sm:px-12">
          <p className="text-xs font-bold tracking-[0.2em] text-primary">
            {landingSections.pricing.eyebrow}
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            {landingSections.pricing.title}
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-muted-foreground">
            {landingSections.pricing.description}
          </p>

          <div className="mx-auto mt-9 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-5 py-3 text-sm text-primary">
            <Sparkles size={16} />
            {landingSections.pricing.note}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faqs"
        className="border-y border-border/70 bg-muted/30 px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-primary">
              {landingSections.faqs.eyebrow}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              {landingSections.faqs.title}
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              Find answers to common questions about Hervieo.
            </p>
          </div>

          <div className="space-y-3">
            {landingSections.faqs.questions.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-border bg-card p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                  {item.question}

                  <ChevronDown
                    size={18}
                    className="shrink-0 text-muted-foreground transition group-open:rotate-180"
                  />
                </summary>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        id="get-started"
        className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]" />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-xl shadow-primary/20">
            <Sparkles size={25} />
          </div>

          <p className="mt-8 text-xs font-bold tracking-[0.2em] text-primary">
            {landingSections.finalCta.eyebrow}
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-6xl">
            {landingSections.finalCta.title}
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground">
            {landingSections.finalCta.description}
          </p>

          <SmartLink
            href="#"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/20 transition hover:-translate-y-1"
          >
            {landingSections.finalCta.buttonText}
            <ArrowRight size={17} />
          </SmartLink>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-muted/20 px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-10 sm:flex-row">
            <div className="max-w-sm">
              <SmartLink href="/" className="flex items-center">
                <img
                  src="/brand/hervieo-light.png"
                  alt="Hervieo"
                  className="h-12 w-auto object-contain dark:hidden"
                />

                <img
                  src="/brand/hervieo-dark.png"
                  alt="Hervieo"
                  className="hidden h-12 w-auto object-contain dark:block"
                />
              </SmartLink>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Your AI-powered social media assistant. Create once, adapt
                everywhere, and keep your content moving.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-12">
              <div>
                <h3 className="text-sm font-semibold">Product</h3>

                <div className="mt-4 flex flex-col gap-3">
                  {footerLinks.product.map((link) => (
                    <SmartLink
                      key={link.label}
                      href={link.href}
                      className="text-sm text-muted-foreground transition hover:text-foreground"
                    >
                      {link.label}
                    </SmartLink>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold">Company</h3>

                <div className="mt-4 flex flex-col gap-3">
                  {footerLinks.company.map((link) => (
                    <SmartLink
                      key={link.label}
                      href={link.href}
                      className="text-sm text-muted-foreground transition hover:text-foreground"
                    >
                      {link.label}
                    </SmartLink>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} Hervieo. All rights reserved.</p>

            <p>Made for a more connected social media workflow.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
