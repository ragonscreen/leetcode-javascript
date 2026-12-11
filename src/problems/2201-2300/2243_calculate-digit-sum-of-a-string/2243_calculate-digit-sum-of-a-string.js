/**
 * 2243. Calculate Digit Sum of a String
 *
 * Link: https://leetcode.com/problems/calculate-digit-sum-of-a-string/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-12-11
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - String (topic_10)
 * - Simulation (topic_61055)
 * - Mid Level (position_mid-level)
 * - Weekly Contest 289 (contest_weekly-contest-289)
 *
 * Stats:
 *
 * - Total Accepted: 154,255
 * - Total Submissions: 198,386
 * - Acceptance Rate: 77.8%
 *
 * Similar Problems:
 *
 * - add-digits (Easy)
 * - find-triangular-sum-of-an-array (Medium)
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `s.length`, `K` = `k`
 *
 * @param {string} s
 * @param {number} k
 * @returns {string}
 */
const digitSum = (s, k) => {
        while (s.length > k) {
                const n = s.length;
                let nxt = '';

                for (let i = 0, sum = 0; i < n; i += k, nxt += sum, sum = 0)
                        for (let j = i; j < Math.min(n, i + k); ++j) sum += Number(s[j]);

                s = nxt;
        }

        return s;
};

export { digitSum };
