import { describe, expect, it } from "vitest";
import {
  chooseSeriesDeliveryEntries,
  groupSeriesCatalog,
  missingSeriesEpisodes,
} from "./smart-parse.server";
import { requestMatchesMovie } from "./caption.server";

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

  it("keeps a TV-series request matched when a file is uploaded with episode tags", () => {
    expect(requestMatchesMovie("[TV Series] Mirzapur (2018)", "Mirzapur S01E01"))
      .toBe(true);
  });

  it("sends one best file per episode and honors a selected quality", () => {
    const groups = groupSeriesCatalog([
      { id: 1, title: "Panchayat S01E01 480p Hindi", year: 2020, media_type: "TV", quality: "480p", language: "Hindi" },
      { id: 2, title: "Panchayat S01E01 1080p English", year: 2020, media_type: "TV", quality: "1080p", language: "English" },
      { id: 3, title: "Panchayat S01E02 720p English", year: 2020, media_type: "TV", quality: "720p", language: "English" },
      { id: 4, title: "Panchayat S01E02 720p Hindi", year: 2020, media_type: "TV", quality: "720p", language: "Hindi" },
    ]);
    const entries = groups[0]?.files ?? [];

    expect(chooseSeriesDeliveryEntries(entries, "all").map((entry) => entry.row.id)).toEqual([2, 4]);
    expect(chooseSeriesDeliveryEntries(entries, "480p").map((entry) => entry.row.id)).toEqual([1]);
  });
});