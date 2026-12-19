/**
 * 1961. Check If String Is a Prefix of Array
 *
 * Link: https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-12-20
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Two Pointers (topic_9)
 * - String (topic_10)
 * - Mid Level (position_mid-level)
 * - Weekly Contest 253 (contest_weekly-contest-253)
 *
 * Stats:
 *
 * - Total Accepted: 172,926
 * - Total Submissions: 283,427
 * - Acceptance Rate: 61.0%
 *
 * Similar Problems:
 *
 * - count-prefixes-of-a-given-string (Easy)
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `s.length`
 *
 * @param {string} s
 * @param {string[]} words
 * @returns {boolean}
 */
const isPrefixString = (s, words) => {
        const n = s.length;

        const check = (t, p) => {
                const l = t.length;

                if (n - p < l) return false;

                for (let i = 0; i < l; ++i)
                        if (s.charCodeAt(p + i) !== t.charCodeAt(i)) return false;

                return true;
        };

        let p = 0;

        for (let i = 0; i < words.length && p < n; ++i) {
                const t = words[i];

                if (!check(t, p)) return false;

                p += t.length;
        }

        return p === n;
};

export { isPrefixString };
