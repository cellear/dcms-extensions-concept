// ExtendApp.tsx — Non-working React implementation of the Drupal CMS Extend redesign
// Generated from extend.pen designs
// Fonts: Space Grotesk (headings), Inter (body)
// Colors: #E42313 (Drupal red), #0D0D0D, #7A7A7A, #B0B0B0, #E8E8E8, #22C55E, #FAFAFA

import React, { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type View = "dashboard" | "browse" | "manage" | "cleanup";

interface ModuleTag {
  label: string;
  variant: "red" | "green" | "gray";
}

interface MetricCard {
  label: string;
  value: string;
  valueColor?: string;
  detail: string;
}

interface CategoryItem {
  icon?: string;
  title: string;
  description: string;
  count: number;
}

interface BrowseCategoryItem {
  title: string;
  description: string;
  available: number;
}

interface FeaturedModule {
  title: string;
  description: string;
}

interface ManagedModule {
  title: string;
  description: string;
  tags: ModuleTag[];
  action: "disable" | "cantDisable";
  actionLabel: string;
  link?: string;
}

interface CleanupModule {
  title: string;
  description: string;
  tags: ModuleTag[];
  action: "uninstall";
  link?: string;
}

interface BrowseDetailModule {
  title: string;
  description: string;
  tags: ModuleTag[];
  installs: string;
  author: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const metrics: MetricCard[] = [
  { label: "Total Installed", value: "297", detail: "+12 this month" },
  { label: "Enabled", value: "183", detail: "62% of total" },
  {
    label: "Needs Attention",
    value: "23",
    valueColor: "#E42313",
    detail: "Deprecated / Experimental",
  },
  { label: "Categories", value: "22", detail: "Primary groups" },
];

const dashboardCategories: CategoryItem[] = [
  { title: "Core", description: "Essential system modules", count: 67 },
  { title: "AI & Automation", description: "AI tools, ECA, agents", count: 48 },
  { title: "Webforms", description: "Forms & submissions", count: 35 },
  {
    title: "SEO & Search",
    description: "Metatags, sitemaps, analytics",
    count: 28,
  },
  { title: "Media & Content", description: "Images, files, editors", count: 19 },
  {
    title: "User Interface",
    description: "Navigation, menus, themes",
    count: 16,
  },
];

const browseCategories: BrowseCategoryItem[] = [
  {
    title: "Commerce & Payment",
    description: "Shopping carts, payment gateways",
    available: 12,
  },
  {
    title: "Social & Sharing",
    description: "Social login, sharing buttons",
    available: 8,
  },
  {
    title: "Performance & Caching",
    description: "Speed optimization, CDN",
    available: 15,
  },
  {
    title: "Development Tools",
    description: "Debugging, testing, devel",
    available: 18,
  },
  {
    title: "Migration & Integration",
    description: "Import, export, API connectors",
    available: 10,
  },
  {
    title: "Multilingual",
    description: "Translation, localization",
    available: 6,
  },
];

const featuredModules: FeaturedModule[] = [
  { title: "AI Content Assistant", description: "Generate content with AI" },
  { title: "Advanced SEO", description: "Boost your search rankings" },
  { title: "Form Builder Pro", description: "Build complex forms easily" },
];

const managedModules: ManagedModule[] = [
  {
    title: "Views",
    description:
      "Create customized lists and queries from your database. Used by 47 other modules.",
    tags: [
      { label: "Required", variant: "red" },
      { label: "47 Dependencies", variant: "gray" },
    ],
    action: "cantDisable",
    actionLabel: "Can't Disable",
    link: "View Dependencies",
  },
  {
    title: "Webform",
    description:
      "Build forms and surveys. Used by 8 submodules and referenced by 12 content items.",
    tags: [
      { label: "8 Dependencies", variant: "gray" },
      { label: "In Use", variant: "gray" },
    ],
    action: "cantDisable",
    actionLabel: "Can't Disable",
    link: "View Usage",
  },
  {
    title: "Pathauto",
    description:
      "Automatically generates URL aliases for content. No dependencies, safe to disable.",
    tags: [{ label: "Safe to Disable", variant: "green" }],
    action: "disable",
    actionLabel: "Disable",
  },
  {
    title: "Coffee",
    description:
      "Provides quick navigation search. Optional convenience feature, safe to disable.",
    tags: [{ label: "Safe to Disable", variant: "green" }],
    action: "disable",
    actionLabel: "Disable",
  },
  {
    title: "Media Library",
    description: "Enhanced media browsing interface. Required by Media module.",
    tags: [{ label: "1 Dependency", variant: "gray" }],
    action: "cantDisable",
    actionLabel: "Can't Disable",
    link: "View Dependencies",
  },
];

const cleanupModules: CleanupModule[] = [
  {
    title: "Ban (Deprecated)",
    description: "Replaced by core functionality. Can be safely removed.",
    tags: [
      { label: "Deprecated", variant: "red" },
      { label: "Safe to Remove", variant: "green" },
    ],
    action: "uninstall",
  },
  {
    title: "Field Layout (Deprecated)",
    description:
      "Functionality moved to Layout Builder. Safe to remove if using Layout Builder.",
    tags: [
      { label: "Deprecated", variant: "red" },
      { label: "Safe to Remove", variant: "green" },
    ],
    action: "uninstall",
  },
  {
    title: "ECA BPMN (Deprecated)",
    description:
      "Being removed in ECA 3.1.0. Used by 2 other modules - review first.",
    tags: [
      { label: "Deprecated", variant: "red" },
      { label: "2 Dependencies", variant: "gray" },
    ],
    action: "uninstall",
    link: "View Dependencies",
  },
];

const categoryDetailModules: BrowseDetailModule[] = [
  {
    title: "Advanced CSS/JS Aggregation",
    description:
      "Aggregates and minifies CSS and JavaScript files to improve page load times.",
    tags: [
      { label: "Performance", variant: "gray" },
      { label: "Optimization", variant: "gray" },
    ],
    installs: "48K installs",
    author: "Drupal Community",
  },
  {
    title: "Redis",
    description:
      "Provides Redis integration for caching and locking backends, dramatically improving performance.",
    tags: [
      { label: "Cache", variant: "gray" },
      { label: "Backend", variant: "gray" },
      { label: "Recommended", variant: "green" },
    ],
    installs: "125K installs",
    author: "Drupal Community",
  },
  {
    title: "Memcache API",
    description:
      "Provides integration with memcached for object caching to reduce database load.",
    tags: [
      { label: "Cache", variant: "gray" },
      { label: "API", variant: "gray" },
    ],
    installs: "67K installs",
    author: "Drupal Community",
  },
  {
    title: "Varnish Purger",
    description:
      "Invalidates cached content on Varnish reverse proxy servers when content changes.",
    tags: [
      { label: "CDN", variant: "gray" },
      { label: "Cache", variant: "gray" },
    ],
    installs: "32K installs",
    author: "Drupal Community",
  },
  {
    title: "Image Optimize",
    description:
      "Automatically optimizes images using various compression tools to reduce file sizes.",
    tags: [
      { label: "Images", variant: "gray" },
      { label: "Performance", variant: "gray" },
    ],
    installs: "41K installs",
    author: "Drupal Community",
  },
];

// ─── Shared Components ───────────────────────────────────────────────────────

function Tag({ label, variant }: ModuleTag) {
  const base = "px-2.5 py-1 text-[11px] font-medium rounded-sm";
  const styles = {
    red: "bg-[#E42313] text-white font-['Inter']",
    green: "bg-[#22C55E] text-white font-['Inter']",
    gray: "border border-[#E8E8E8] text-[#7A7A7A] font-['Inter']",
  };
  return <span className={`${base} ${styles[variant]}`}>{label}</span>;
}

function FilterChip({
  label,
  active = false,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-xs font-['Inter'] border rounded-sm transition-colors ${
        active
          ? "border-[#0D0D0D] text-[#0D0D0D]"
          : "border-[#E8E8E8] text-[#7A7A7A] hover:border-[#B0B0B0]"
      }`}
    >
      {label}
    </button>
  );
}

function ButtonOutline({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 border border-[#E8E8E8] text-[#0D0D0D] text-xs font-medium font-['Space_Grotesk'] hover:border-[#B0B0B0] transition-colors"
    >
      {children}
    </button>
  );
}

function ButtonSolid({
  children,
  onClick,
  fullWidth = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2.5 bg-[#0D0D0D] text-white text-[13px] font-medium font-['Space_Grotesk'] hover:bg-[#333] transition-colors ${
        fullWidth ? "w-full text-center" : ""
      }`}
    >
      {children}
    </button>
  );
}

function StatusButton({ label }: { label: string }) {
  return (
    <span className="px-4 py-2 border border-[#B0B0B0] text-[#7A7A7A] text-xs font-medium font-['Space_Grotesk']">
      {label}
    </span>
  );
}

function CategoryIcon() {
  return (
    <div className="w-11 h-11 border border-[#E8E8E8] flex-shrink-0" />
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({
  activeView,
  onNavigate,
}: {
  activeView: View;
  onNavigate: (view: View) => void;
}) {
  const navItems: { id: View; label: string }[] = [
    { id: "dashboard", label: "Dashboard" },
    { id: "browse", label: "Browse" },
    { id: "manage", label: "Manage" },
    { id: "cleanup", label: "Cleanup" },
  ];

  return (
    <aside className="w-[240px] h-full bg-white border-r border-[#E8E8E8] flex flex-col gap-12 px-8 py-10 flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 bg-[#E42313]" />
        <span className="text-lg font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
          Drupal CMS
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex items-center gap-3 py-3 text-left"
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  isActive ? "bg-[#E42313]" : "bg-transparent"
                }`}
              />
              <span
                className={`text-sm font-['Space_Grotesk'] ${
                  isActive
                    ? "text-[#0D0D0D] font-medium"
                    : "text-[#7A7A7A]"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

// ─── Dashboard View ──────────────────────────────────────────────────────────

function DashboardView({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div className="flex-1 bg-white overflow-y-auto">
      <div className="flex flex-col gap-12 px-12 py-10">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-[40px] font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
            Module Dashboard
          </h1>
          <p className="text-sm font-['Inter'] text-[#7A7A7A]">
            Overview of your site's modules and extensions
          </p>
        </div>

        {/* Metrics Row */}
        <div className="flex gap-6">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="flex-1 flex flex-col gap-5 p-7 border border-[#E8E8E8]"
            >
              <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                {m.label}
              </span>
              <span
                className="text-4xl font-semibold font-['Space_Grotesk']"
                style={{ color: m.valueColor || "#0D0D0D" }}
              >
                {m.value}
              </span>
              <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                {m.detail}
              </span>
            </div>
          ))}
        </div>

        {/* Module Groups */}
        <div className="flex flex-col gap-7 p-7 border border-[#E8E8E8]">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
              Module Groups
            </h2>
            <button className="text-[13px] font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
              View All
            </button>
          </div>

          <div className="flex gap-5">
            {/* Column 1 */}
            <div className="flex-1 flex flex-col">
              {dashboardCategories.slice(0, 3).map((cat, i) => (
                <div
                  key={cat.title}
                  className={`flex items-center justify-between px-6 py-5 ${
                    i < 2 ? "border-b border-[#E8E8E8]" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <CategoryIcon />
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                        {cat.title}
                      </span>
                      <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                        {cat.description}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
                    {cat.count}
                  </span>
                </div>
              ))}
            </div>
            {/* Column 2 */}
            <div className="flex-1 flex flex-col">
              {dashboardCategories.slice(3).map((cat, i) => (
                <div
                  key={cat.title}
                  className={`flex items-center justify-between px-6 py-5 ${
                    i < 2 ? "border-b border-[#E8E8E8]" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <CategoryIcon />
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                        {cat.title}
                      </span>
                      <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                        {cat.description}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
                    {cat.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alert Banner */}
        <div className="flex items-center gap-3 px-5 py-3.5 border border-[#E8E8E8]">
          <div className="w-1.5 h-1.5 bg-[#E42313] rounded-full" />
          <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
            23 modules need attention: 15 deprecated, 8 experimental
          </span>
        </div>

        {/* Interface Modes */}
        <div className="flex flex-col gap-5 p-7 border border-[#E8E8E8]">
          <h2 className="text-lg font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
            Interface Modes
          </h2>
          <p className="text-sm font-['Inter'] text-[#7A7A7A] whitespace-pre-line leading-relaxed">
            {`Dashboard: High-level overview of module status and categories
Browse: Discover and install new modules by category
Manage: Audit enabled modules and dependencies
Cleanup: Identify deprecated and unused modules`}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Browse View ─────────────────────────────────────────────────────────────

function BrowseView({
  onNavigate,
  onCategoryClick,
}: {
  onNavigate: (view: View) => void;
  onCategoryClick: (category: string) => void;
}) {
  const [activeFilter, setActiveFilter] = useState("All Categories");

  return (
    <div className="flex-1 bg-white overflow-y-auto">
      <div className="flex flex-col gap-12 px-12 py-10">
        {/* Header */}
        <div className="flex flex-col gap-5">
          <div className="flex items-end justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="text-[40px] font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                Browse Modules
              </h1>
              <p className="text-sm font-['Inter'] text-[#7A7A7A]">
                Discover and install new modules by category
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-3 px-5 py-3.5 border border-[#E8E8E8]">
            <span className="text-sm font-['Inter'] text-[#B0B0B0]">
              Search modules...
            </span>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-3">
          {["All Categories", "Popular", "Recommended", "Security"].map(
            (chip) => (
              <FilterChip
                key={chip}
                label={chip}
                active={activeFilter === chip}
                onClick={() => setActiveFilter(chip)}
              />
            )
          )}
        </div>

        {/* Browse by Category */}
        <div className="flex flex-col gap-7 p-7 border border-[#E8E8E8]">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
              Browse by Category
            </h2>
            <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
              114 available modules
            </span>
          </div>

          <div className="flex gap-5">
            {/* Column 1 */}
            <div className="flex-1 flex flex-col">
              {browseCategories.slice(0, 3).map((cat, i) => (
                <div
                  key={cat.title}
                  className={`flex items-center justify-between px-6 py-5 ${
                    i < 2 ? "border-b border-[#E8E8E8]" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <CategoryIcon />
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                        {cat.title}
                      </span>
                      <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                        {cat.description}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                      {cat.available} available
                    </span>
                    <ButtonOutline
                      onClick={() => onCategoryClick(cat.title)}
                    >
                      Browse
                    </ButtonOutline>
                  </div>
                </div>
              ))}
            </div>
            {/* Column 2 */}
            <div className="flex-1 flex flex-col">
              {browseCategories.slice(3).map((cat, i) => (
                <div
                  key={cat.title}
                  className={`flex items-center justify-between px-6 py-5 ${
                    i < 2 ? "border-b border-[#E8E8E8]" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <CategoryIcon />
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                        {cat.title}
                      </span>
                      <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                        {cat.description}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                      {cat.available} available
                    </span>
                    <ButtonOutline
                      onClick={() => onCategoryClick(cat.title)}
                    >
                      Browse
                    </ButtonOutline>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Featured This Month */}
        <div className="flex flex-col gap-5 p-7 border border-[#E8E8E8]">
          <h2 className="text-lg font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
            Featured This Month
          </h2>
          <div className="flex gap-5">
            {featuredModules.map((mod) => (
              <div
                key={mod.title}
                className="flex-1 flex flex-col gap-3 p-5 border border-[#E8E8E8]"
              >
                <span className="text-sm font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                  {mod.title}
                </span>
                <span className="text-[13px] font-['Inter'] text-[#7A7A7A]">
                  {mod.description}
                </span>
                <ButtonSolid fullWidth>Install</ButtonSolid>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Manage View ─────────────────────────────────────────────────────────────

function ManageView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [activeFilter, setActiveFilter] = useState("All Enabled (183)");

  return (
    <div className="flex-1 bg-white overflow-y-auto">
      <div className="flex flex-col gap-12 px-12 py-10">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-[40px] font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
              Manage Modules
            </h1>
            <p className="text-sm font-['Inter'] text-[#7A7A7A]">
              Audit enabled modules and dependencies
            </p>
          </div>
          <ButtonOutline>Search</ButtonOutline>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-3">
          {[
            "All Enabled (183)",
            "Required",
            "Can Disable",
            "Has Dependencies",
          ].map((chip) => (
            <FilterChip
              key={chip}
              label={chip}
              active={activeFilter === chip}
              onClick={() => setActiveFilter(chip)}
            />
          ))}
        </div>

        {/* Module List */}
        <div className="border border-[#E8E8E8]">
          {managedModules.map((mod, i) => (
            <div
              key={mod.title}
              className={`flex items-center justify-between px-7 py-6 ${
                i < managedModules.length - 1
                  ? "border-b border-[#E8E8E8]"
                  : ""
              }`}
            >
              {/* Left */}
              <div className="flex flex-col gap-2">
                <span className="text-base font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                  {mod.title}
                </span>
                <p className="text-sm font-['Inter'] text-[#7A7A7A] max-w-[580px]">
                  {mod.description}
                </p>
                <div className="flex gap-2 mt-1">
                  {mod.tags.map((tag) => (
                    <Tag key={tag.label} {...tag} />
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center gap-4 flex-shrink-0">
                {mod.link && (
                  <button className="text-[13px] font-['Inter'] text-[#0D0D0D] hover:underline">
                    {mod.link}
                  </button>
                )}
                {mod.action === "cantDisable" ? (
                  <StatusButton label={mod.actionLabel} />
                ) : (
                  <ButtonOutline>{mod.actionLabel}</ButtonOutline>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Cleanup View ────────────────────────────────────────────────────────────

function CleanupView({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div className="flex-1 bg-white overflow-y-auto">
      <div className="flex flex-col gap-12 px-12 py-10">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-[40px] font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
              Module Cleanup
            </h1>
            <p className="text-sm font-['Inter'] text-[#7A7A7A]">
              Identify and remove problematic modules
            </p>
          </div>
        </div>

        {/* Warning Banner */}
        <div className="flex items-center gap-3 px-5 py-3.5 bg-[#FAFAFA] border border-[#E8E8E8]">
          <div className="w-1.5 h-1.5 bg-[#E42313] rounded-full flex-shrink-0" />
          <span className="text-[13px] font-medium font-['Inter'] text-[#0D0D0D]">
            Found 23 modules requiring attention: 15 deprecated, 8 experimental
          </span>
        </div>

        {/* Category Cards */}
        <div className="flex gap-6">
          {/* Deprecated */}
          <div className="flex-1 flex flex-col gap-5 p-7 border border-[#E8E8E8]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
                Deprecated
              </h2>
              <span className="px-3 py-1.5 bg-[#E42313] text-white text-sm font-semibold font-['Space_Grotesk']">
                15
              </span>
            </div>
            <p className="text-sm font-['Inter'] text-[#7A7A7A]">
              Modules no longer maintained or replaced by core
            </p>
            <ButtonSolid fullWidth>Review</ButtonSolid>
          </div>

          {/* Experimental */}
          <div className="flex-1 flex flex-col gap-5 p-7 border border-[#E8E8E8]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
                Experimental
              </h2>
              <span className="px-3 py-1.5 bg-[#0D0D0D] text-white text-sm font-semibold font-['Space_Grotesk']">
                8
              </span>
            </div>
            <p className="text-sm font-['Inter'] text-[#7A7A7A]">
              Unstable modules not recommended for production
            </p>
            <ButtonSolid fullWidth>Review</ButtonSolid>
          </div>
        </div>

        {/* Deprecated Modules List */}
        <div className="flex flex-col gap-7 p-7 border border-[#E8E8E8]">
          {/* List Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold font-['Space_Grotesk'] text-[#0D0D0D]">
              Deprecated Modules
            </h2>
            <button className="px-4 py-2 border border-[#E42313] text-[#E42313] text-xs font-medium font-['Space_Grotesk'] hover:bg-[#E42313] hover:text-white transition-colors">
              Uninstall All
            </button>
          </div>

          {/* Module Rows */}
          {cleanupModules.map((mod, i) => (
            <div
              key={mod.title}
              className={`flex items-center justify-between px-6 py-5 ${
                i < cleanupModules.length - 1
                  ? "border-b border-[#E8E8E8]"
                  : ""
              }`}
            >
              {/* Left */}
              <div className="flex flex-col gap-2">
                <span className="text-base font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                  {mod.title}
                </span>
                <p className="text-sm font-['Inter'] text-[#7A7A7A] max-w-[560px]">
                  {mod.description}
                </p>
                <div className="flex gap-2 mt-1">
                  {mod.tags.map((tag) => (
                    <Tag key={tag.label} {...tag} />
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="flex items-center gap-4 flex-shrink-0">
                {mod.link && (
                  <button className="text-[13px] font-['Inter'] text-[#0D0D0D] hover:underline">
                    {mod.link}
                  </button>
                )}
                <ButtonOutline>Uninstall</ButtonOutline>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Category Detail View ────────────────────────────────────────────────────

function CategoryDetailView({
  category,
  onBack,
}: {
  category: string;
  onBack: () => void;
}) {
  return (
    <div className="flex-1 bg-white overflow-y-auto">
      <div className="flex flex-col gap-12 px-12 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="text-[13px] font-['Inter'] text-[#7A7A7A] hover:underline"
          >
            Browse
          </button>
          <span className="text-[13px] font-['Inter'] text-[#B0B0B0]">/</span>
          <span className="text-[13px] font-['Inter'] text-[#0D0D0D]">
            {category}
          </span>
        </div>

        {/* Header */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-[40px] font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
              {category}
            </h1>
            <p className="text-sm font-['Inter'] text-[#7A7A7A]">
              15 modules available for optimizing site speed
            </p>
          </div>
        </div>

        {/* Module List */}
        <div className="border border-[#E8E8E8]">
          {categoryDetailModules.map((mod, i) => (
            <div
              key={mod.title}
              className={`flex items-center justify-between px-7 py-6 ${
                i < categoryDetailModules.length - 1
                  ? "border-b border-[#E8E8E8]"
                  : ""
              }`}
            >
              {/* Left */}
              <div className="flex flex-col gap-2">
                <span className="text-base font-medium font-['Space_Grotesk'] text-[#0D0D0D]">
                  {mod.title}
                </span>
                <p className="text-sm font-['Inter'] text-[#7A7A7A] max-w-[600px]">
                  {mod.description}
                </p>
                <div className="flex gap-2 mt-1">
                  {mod.tags.map((tag) => (
                    <Tag key={tag.label} {...tag} />
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="flex flex-col items-end gap-3 flex-shrink-0">
                <ButtonSolid>Install</ButtonSolid>
                <span className="text-xs font-['Inter'] text-[#B0B0B0]">
                  By {mod.author} • {mod.installs}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function ExtendApp() {
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [categoryDetail, setCategoryDetail] = useState<string | null>(null);

  const handleNavigate = (view: View) => {
    setActiveView(view);
    setCategoryDetail(null);
  };

  const handleCategoryClick = (category: string) => {
    setCategoryDetail(category);
  };

  const handleCategoryBack = () => {
    setCategoryDetail(null);
  };

  const renderContent = () => {
    // If we're in category detail mode from Browse
    if (categoryDetail) {
      return (
        <CategoryDetailView
          category={categoryDetail}
          onBack={handleCategoryBack}
        />
      );
    }

    switch (activeView) {
      case "dashboard":
        return <DashboardView onNavigate={handleNavigate} />;
      case "browse":
        return (
          <BrowseView
            onNavigate={handleNavigate}
            onCategoryClick={handleCategoryClick}
          />
        );
      case "manage":
        return <ManageView onNavigate={handleNavigate} />;
      case "cleanup":
        return <CleanupView onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex h-screen w-[1440px] mx-auto bg-white font-['Inter']">
      <Sidebar
        activeView={categoryDetail ? "browse" : activeView}
        onNavigate={handleNavigate}
      />
      {renderContent()}
    </div>
  );
}
