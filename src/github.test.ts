import { describe, expect, it } from "vitest";
import { META_CACHE_TTL_MS, parseCachedMeta, serializeCachedMeta, type RepoMeta } from "./github";

const meta: RepoMeta = { language: "TypeScript", stars: 3, pushedAt: "2026-12-01T00:00:00Z" };

describe("GitHub metadata session cache", () => {
  it("round-trips a fresh entry", () => {
    const raw = serializeCachedMeta(meta, 1000);
    expect(parseCachedMeta(raw, 1000)).toEqual(meta);
    expect(parseCachedMeta(raw, 1000 + META_CACHE_TTL_MS - 1)).toEqual(meta);
  });

  it("rejects expired entries at and after the expiry boundary", () => {
    const raw = serializeCachedMeta(meta, 1000);
    expect(parseCachedMeta(raw, 1000 + META_CACHE_TTL_MS)).toBeNull();
    expect(parseCachedMeta(raw, 1000 + META_CACHE_TTL_MS + 1)).toBeNull();
  });

  it("rejects missing, malformed, and wrongly-shaped entries", () => {
    expect(parseCachedMeta(null, 1000)).toBeNull();
    expect(parseCachedMeta("not json", 1000)).toBeNull();
    expect(parseCachedMeta(JSON.stringify({ meta: { language: 1 }, expiresAt: 9999 }), 1000)).toBeNull();
    expect(parseCachedMeta(JSON.stringify({ meta }), 1000)).toBeNull();
  });
});
