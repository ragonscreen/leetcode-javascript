/**
 * 2301. Match Substring After Replacement
 *
 * Link: https://leetcode.com/problems/match-substring-after-replacement/
 * Category: Algorithms
 * Difficulty: Hard
 * Date: 2026-12-09 (Updated: 2026-12-14)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Hash Table (topic_6)
 * - String (topic_10)
 * - String Matching (topic_61052)
 * - Senior Staff (position_senior-staff)
 * - Biweekly Contest 80 (contest_biweekly-contest-80)
 *
 * Stats:
 *
 * - Total Accepted: 83,398
 * - Total Submissions: 126,552
 * - Acceptance Rate: 65.9%
 *
 * Similar Problems:
 *
 * - design-add-and-search-words-data-structure (Medium)
 * - number-of-subarrays-that-match-a-pattern-ii (Hard)
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n * m + q)
 * Space Complexity: O(n + m)
 * `n` = `s.length`, `m` = `sub.length`, `q` = `mappings.length`
 *
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @returns {boolean}
 */
const matchReplacement = (s, sub, mappings) => {
        const n = s.length;
        const m = sub.length;
        const mp = new Uint8Array(1 << 14);

        for (let i = 0; i < 128; ++i) mp[(i << 7) + i] = 1;

        for (let i = 0; i < mappings.length; ++i) {
                const cur = mappings[i];
                mp[(cur[0].charCodeAt(0) << 7) + cur[1].charCodeAt(0)] = 1;
        }

        const sc = new Uint8Array(n);
        for (let i = 0; i < n; ++i) sc[i] = s.charCodeAt(i);

        const tc = new Uint32Array(m);
        for (let i = 0; i < m; ++i) tc[i] = sub.charCodeAt(i) << 7;

        for (let i = 0, j = 0; i + m <= n; ++i, j = 0) {
                while (j < m && mp[tc[j] + sc[j + i]]) ++j;

                if (j === m) return true;
        }

        return false;
};

/**
 * Approach: Simulation
 * Time Complexity: O(n * m + q)
 * Space Complexity: O(q)
 * `n` = `s.length`, `m` = `sub.length`, `q` = `mappings.length`
 *
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @returns {boolean}
 */
const matchReplacement1 = (s, sub, mappings) => {
        const mp = new Map();

        for (const [c, d] of mappings) {
                if (!mp.has(c)) mp.set(c, new Set());
                mp.get(c).add(d);
        }

        const m = sub.length;

        outer: for (let i = 0; i + m <= s.length; ++i) {
                for (let j = 0; j < m; ++j) {
                        const c = sub[j];
                        const d = s[j + i];

                        if (c === d || mp.get(c)?.has(d)) continue;
                        continue outer;
                }

                return true;
        }

        return false;
};

export { matchReplacement, matchReplacement1 };
