import { describe, expect, it } from "vitest";
import {
  groupSeriesCatalog,
  missingSeriesEpisodes,
  type SeriesCatalogEntry,
} from "./smart-parse.server";

describe("web-series catalog helpers", () => {
  it("sorts episode numbers naturally and places a combined file first", () => {
    const groups = groupSeriesCatalog([
      { id: 10, title: "Mirzapur S01E10 1080p Hindi", year: 2018, media_type: "TV" },
      { id: 2, title: "Mirzapur S01E02 720p Hindi", year: 2018, media_type: "TV" },
      { id: 1, title: "Mirzapur S01E01-E08 Combined", year: 2018, media_type: "TV" },
    ]);

    expect(groups[0]?.files.map((entry) => entry.row.id)).toEqual([1, 2, 10]);
  });

  it("reports missing episode numbers and treats a complete-season file as full coverage", () => {
    const groups = groupSeriesCatalog([
      { id: 1, title: "Dupahiya S01E01", year: 2024, media_type: "TV" },
      { id: 2, title: "Dupahiya S01E03", year: 2024, media_type: "TV" },
      { id: 3, title: "Dupahiya S01 Combined", year: 2024, media_type: "TV" },
    ]);
    const seasonEntries = (groups[0]?.files ?? []).filter((entry) => entry.season === 1);
    const individualEntries = seasonEntries.filter((entry) => entry.row.id !== 3);

    expect(missingSeriesEpisodes([1, 2, 3, 4], individualEntries)).toEqual([2, 4]);
    expect(missingSeriesEpisodes([1, 2, 3, 4], seasonEntries)).toEqual([]);
  });
});

const _seriesEntryTypeCheck: SeriesCatalogEntry = {
  row: { id: 1, title: "Example S01E01" },
  title: "Example",
  season: 1,
  episode_start: 1,
  episode_end: 1,
  combined: false,
};
void _seriesEntryTypeCheck;