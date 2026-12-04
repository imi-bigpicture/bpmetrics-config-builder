import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchAllSchemas, getSchemaMetadata, hasCachedSchemas, SCHEMA_FILES } from "./schemaFetcher";

function makeMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => store.clear(),
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size;
    },
  };
}

describe("schemaFetcher MSMdad source", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", makeMemoryStorage());
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve("<Entity />"),
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("downloads every required schema from main, never initial", async () => {
    await fetchAllSchemas(true);

    expect(fetch).toHaveBeenCalledTimes(SCHEMA_FILES.length);
    for (const call of vi.mocked(fetch).mock.calls) {
      expect(String(call[0])).toContain("/bigpicture-msmdad/main/src/");
      expect(String(call[0])).not.toContain("/initial/");
    }
    expect(getSchemaMetadata()?.branch).toBe("main");
  });

  it("ignores XML cached under the retired initial-branch keys", async () => {
    const filename = SCHEMA_FILES[0];
    localStorage.setItem(`msmdad_schema_${filename}`, "<Entity>old initial data</Entity>");

    const result = await fetchAllSchemas();

    expect(result.schemas.get(filename)).toBe("<Entity />");
    expect(localStorage.getItem(`msmdad_schema_main_${filename}`)).toBe("<Entity />");
  });

  it("only reports schemas as cached when every file is stored", async () => {
    await fetchAllSchemas(true);
    expect(hasCachedSchemas()).toBe(true);

    localStorage.removeItem(`msmdad_schema_main_${SCHEMA_FILES[0]}`);
    expect(hasCachedSchemas()).toBe(false);
  });
});
