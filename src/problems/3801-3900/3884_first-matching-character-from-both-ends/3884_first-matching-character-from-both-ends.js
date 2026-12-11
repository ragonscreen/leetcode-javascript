/**
 * 3884. First Matching Character From Both Ends
 *
 * Link: https://leetcode.com/problems/first-matching-character-from-both-ends/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-12-05
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Two Pointers (topic_9)
 * - String (topic_10)
 * - Mid Level (position_mid-level)
 * - Weekly Contest 495 (contest_weekly-contest-495)
 *
 * Stats:
 *
 * - Total Accepted: 167,840
 * - Total Submissions: 193,786
 * - Acceptance Rate: 86.6%
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `s.length`
 *
 * @param {string} s
 * @returns {number}
 */
const firstMatchingIndex = (s) => {
        const n = s.length;

        for (let i = 0; i <= (n - 1) >> 1; ++i)
                if (s.charCodeAt(i) === s.charCodeAt(n - i - 1)) return i;

        return -1;
};

export { firstMatchingIndex };
