import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { candidates, type Candidate } from "./candidates.ts";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const weights = {
  office: 0.34,
  twist: 0.26,
  freshness: 0.16,
  compression: 0.09,
  voice: 0.15
};

function utf8Bytes(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

function weightedScore(candidate: Candidate): number {
  return (
    candidate.office * weights.office +
    candidate.twist * weights.twist +
    candidate.freshness * weights.freshness +
    candidate.compression * weights.compression +
    candidate.voice * weights.voice
  );
}

function selectEntry(pool: Candidate[]): Candidate {
  if (pool.length === 0) {
    throw new Error("at least one candidate is required");
  }

  return pool.reduce((best, candidate) => {
    const candidateScore = weightedScore(candidate);
    const bestScore = weightedScore(best);

    if (candidateScore !== bestScore) {
      return candidateScore > bestScore ? candidate : best;
    }

    return utf8Bytes(candidate.text) < utf8Bytes(best.text) ? candidate : best;
  });
}

const selected = selectEntry(candidates);
const entry = selected.text.trim();

if (entry.length === 0 || utf8Bytes(entry) > 280) {
  throw new Error(`entry must be non-empty UTF-8 text of at most 280 bytes; got ${utf8Bytes(entry)}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
