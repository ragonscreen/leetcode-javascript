/**
 * 1844. Replace All Digits with Characters
 *
 * Link: https://leetcode.com/problems/replace-all-digits-with-characters/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-12-13
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - String (topic_10)
 * - Mid Level (position_mid-level)
 * - Biweekly Contest 51 (contest_biweekly-contest-51)
 *
 * Stats:
 *
 * - Total Accepted: 200,432
 * - Total Submissions: 230,400
 * - Acceptance Rate: 87.0%
 *
 * Similar Problems:
 *
 * - shifting-letters (Medium)
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * `n` = `s.length`
 *
 * @param {string} s
 * @returns {string}
 */
const replaceDigits = (s) => {
        const n = s.length;
        const str = new Uint8Array(n);

        for (let i = 0; i < n; i += 2) str[i] = s.charCodeAt(i);
        for (let i = 1; i < n; i += 2) str[i] = str[i - 1] + s.charCodeAt(i) - 48;

        return Buffer.from(str.buffer, str.byteOffset, str.byteLength).utf8Slice();
};

export { replaceDigits };
