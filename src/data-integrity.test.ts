import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { dict } from "./i18n";
import { certifications } from "./data/certifications";
import { projects } from "./data/projects";
import { skillCategories } from "./data/skills";
import { BRAND_ICONS, GENERIC_ICONS } from "./components/ui/TechIcon";
import { repoUrl } from "./github";

const srcDir = dirname(fileURLToPath(import.meta.url));

describe("i18n dictionary", () => {
  it("has exactly the same keys in Indonesian and English", () => {
    expect(Object.keys(dict.en).sort()).toEqual(Object.keys(dict.id).sort());
  });

  it("has no empty values", () => {
    for (const lang of ["id", "en"] as const) {
      for (const [key, value] of Object.entries(dict[lang])) {
        expect(value.trim(), `${lang}.${key}`).not.toBe("");
      }
    }
  });
});

describe("certifications data", () => {
  it("has unique titles and non-empty issuer/title", () => {
    const titles = certifications.map((c) => c.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const cert of certifications) {
      expect(cert.title.trim()).not.toBe("");
      expect(cert.issuer.trim()).not.toBe("");
      expect(["Software Engineering", "Data & AI", "Professional Skills"]).toContain(cert.category);
    }
  });

  it("points every earned certificate image at an existing asset file", () => {
    for (const cert of certifications) {
      if (cert.image) {
        expect(existsSync(join(srcDir, "assets", cert.image)), cert.image).toBe(true);
      }
    }
  });
});

describe("projects data", () => {
  it("has unique slugs and well-formed repository URLs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const project of projects) {
      expect(repoUrl(project)).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+$/);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.description.id.trim()).not.toBe("");
      expect(project.description.en.trim()).not.toBe("");
    }
  });

  it("includes BookVault as a featured project pointing at its GitHub repository", () => {
    const bookVault = projects.find((p) => p.name === "BookVault");
    expect(bookVault).toBeDefined();
    expect(bookVault?.featured).toBe(true);
    expect(repoUrl(bookVault!)).toBe("https://github.com/Fictophilians/BookVault");
    expect(bookVault?.stack).toEqual(["Flutter", "TypeScript", "Express", "PostgreSQL"]);
  });
});

describe("tech stack icons", () => {
  it("has a brand or generic icon for every stack name used on the site", () => {
    const names = new Set<string>();
    for (const category of skillCategories) {
      for (const skill of category.skills) names.add(skill);
    }
    for (const project of projects) {
      for (const stack of project.stack) names.add(stack);
    }

    for (const name of names) {
      const key = name.trim().toLowerCase();
      const covered = key in BRAND_ICONS || key in GENERIC_ICONS;
      expect(covered, `missing icon mapping for "${name}"`).toBe(true);
    }
  });
});
