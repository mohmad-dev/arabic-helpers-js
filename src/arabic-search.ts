import { normalizeArabicText } from "./arabic-text.js";

/**
 * Forgiving Arabic search matching for client-side lists (products,
 * clinics, contacts): the query "احمد" should find "أحمد", "مدرسه"
 * should find "مدرسة", and "عيادة ٢٠٢٦" should find "عيادة 2026".
 * Both sides are normalized the same way before comparing, so
 * diacritics, alef/ya/ta-marbuta variants and digit systems stop
 * mattering.
 */

export interface ArabicSearchOptions {
  /**
   * Every query token must match (default true). With false, any
   * single matching token is enough.
   */
  requireAllTokens?: boolean;
}

function normalizeForSearch(text: string): string {
  return normalizeArabicText(text, {
    normalizeTaMarbuta: true,
    normalizeDigits: true,
    removeBidiControls: true,
  }).toLowerCase();
}

/**
 * Split text into normalized search tokens (letters and digits;
 * punctuation and spaces are separators).
 *
 * @example
 * tokenizeArabicSearch("عيادات الأسنان، ٢٠٢٦"); // ["عيادات", "الاسنان", "2026"]
 */
export function tokenizeArabicSearch(text: string): string[] {
  return normalizeForSearch(text).match(/[\p{L}\p{N}]+/gu) ?? [];
}

function tokenScore(haystackTokens: string[], queryToken: string): number {
  let best = 0;
  for (const token of haystackTokens) {
    if (token === queryToken) {
      return 3;
    }
    if (token.startsWith(queryToken)) {
      best = Math.max(best, 2);
    } else if (token.includes(queryToken)) {
      best = Math.max(best, 1);
    }
  }
  return best;
}

/**
 * Relevance score of `text` for `query`: 0 when it does not match,
 * higher when query tokens match whole words (3) rather than word
 * prefixes (2) or substrings (1). An empty query scores 0.
 * Sort search results by this, descending.
 */
export function scoreArabicSearch(
  text: string,
  query: string,
  options: ArabicSearchOptions = {},
): number {
  const queryTokens = tokenizeArabicSearch(query);
  if (queryTokens.length === 0) {
    return 0;
  }
  const haystackTokens = tokenizeArabicSearch(text);
  const scores = queryTokens.map((token) => tokenScore(haystackTokens, token));
  if (options.requireAllTokens ?? true) {
    return scores.includes(0) ? 0 : scores.reduce((sum, s) => sum + s, 0);
  }
  return scores.reduce((sum, s) => sum + s, 0);
}

/**
 * Whether `text` matches `query` under Arabic-aware normalization.
 * An empty query matches everything (the "no filter" state of a
 * search box).
 *
 * @example
 * matchesArabicSearch("عيادات الأسنان الحديثة", "اسنان"); // true
 * matchesArabicSearch("مدرسة النور", "مدرسه");             // true
 */
export function matchesArabicSearch(
  text: string,
  query: string,
  options: ArabicSearchOptions = {},
): boolean {
  if (tokenizeArabicSearch(query).length === 0) {
    return true;
  }
  return scoreArabicSearch(text, query, options) > 0;
}

/**
 * Filter and rank a list by an Arabic search query, best match
 * first. Ties keep their original order. An empty query returns
 * the list unchanged (a copy).
 *
 * @example
 * filterArabicSearch(clinics, "اسنان", (c) => c.name);
 */
export function filterArabicSearch<T>(
  items: readonly T[],
  query: string,
  getText: (item: T) => string,
  options: ArabicSearchOptions = {},
): T[] {
  if (tokenizeArabicSearch(query).length === 0) {
    return [...items];
  }
  return items
    .map((item, index) => ({
      item,
      index,
      score: scoreArabicSearch(getText(item), query, options),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.item);
}

/** Namespace-style access. */
export const ArabicSearch = {
  tokenize: tokenizeArabicSearch,
  matches: matchesArabicSearch,
  score: scoreArabicSearch,
  filter: filterArabicSearch,
} as const;
