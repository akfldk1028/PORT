"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getProjectsByCategory, getCategoryLabel } from "@/lib/projects";
import type { ProjectCategory } from "@/types/project";

const categories: ProjectCategory[] = [
  "architecture",
  "development",
  "research",
  "follow-up-study",
];

const categoryIcons: Record<ProjectCategory, string> = {
  architecture: "A",
  development: "D",
  research: "R",
  "follow-up-study": "F",
};

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(
    { architecture: true, development: true, research: true, "follow-up-study": true }
  );

  const toggleCategory = (cat: string) => {
    setOpenCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="fixed top-0 left-0 z-50 p-2.5 cursor-pointer md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <svg width={25} height={25} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-screen bg-[#1a1a2e] text-white z-40 overflow-y-auto
          transition-transform duration-300
          w-[250px]
          max-md:${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:w-[var(--sidebar-width)] md:translate-x-0
        `}
        style={{
          transform: mobileOpen ? "translateX(0)" : undefined,
        }}
      >
        {/* Logo */}
        <div className="px-5 py-6">
          <Link href="/" onClick={closeMobile} className="flex items-center gap-2 no-underline text-white">
            <span className="w-6 h-6 bg-white text-[#1a1a2e] flex items-center justify-center text-sm font-bold rounded-sm">
              D
            </span>
            <span className="text-sm font-medium tracking-wide sidebar-text">Portfolio</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="px-3">
          {categories.map((cat) => {
            const projectsInCat = getProjectsByCategory(cat);
            return (
              <div key={cat} className="mb-1">
                <div className="h-px bg-white/10 mx-2 my-2" />
                <button
                  onClick={() => toggleCategory(cat)}
                  className="w-full flex items-center gap-2 px-2 py-1.5 text-xs uppercase tracking-wider text-white/70 hover:text-white cursor-pointer bg-transparent border-none"
                >
                  <span className="w-4 h-4 flex items-center justify-center text-[10px] font-bold">
                    {categoryIcons[cat]}
                  </span>
                  <span className="sidebar-text">{getCategoryLabel(cat)}</span>
                </button>
                {openCategories[cat] && (
                  <ul className="list-none p-0 m-0">
                    {projectsInCat.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          onClick={closeMobile}
                          className={`
                            flex items-center gap-2 px-2 py-1 ml-4 text-xs no-underline
                            ${pathname === `/projects/${project.slug}` ? "text-white font-medium" : "text-white/50 hover:text-white/80"}
                          `}
                        >
                          <span className="w-3.5 h-3.5 flex items-center justify-center text-[10px] font-bold">
                            {project.title[0]}
                          </span>
                          <span className="sidebar-text truncate">{project.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}

          <div className="h-px bg-white/10 mx-2 my-2" />
          <Link
            href="/contact"
            onClick={closeMobile}
            className={`
              flex items-center gap-2 px-2 py-1.5 text-xs uppercase tracking-wider no-underline
              ${pathname === "/contact" ? "text-white font-medium" : "text-white/70 hover:text-white"}
            `}
          >
            <span className="w-4 h-4 flex items-center justify-center text-[10px] font-bold">C</span>
            <span className="sidebar-text">Contact</span>
          </Link>
        </nav>
      </aside>

      <style jsx global>{`
        @media (min-width: 1025px) and (max-width: 1439px),
          (min-width: 720px) and (max-width: 1024px) {
          .sidebar-text {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
