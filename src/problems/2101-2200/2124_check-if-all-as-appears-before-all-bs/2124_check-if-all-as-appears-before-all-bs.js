/**
 * 2124. Check if All A's Appears Before All B's
 *
 * Link: https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-09-27 (Updated: 2026-12-11)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - String (topic_10)
 * - Mid Level (position_mid-level)
 * - Weekly Contest 274 (contest_weekly-contest-274)
 *
 * Stats:
 *
 * - Total Accepted: 238,262
 * - Total Submissions: 303,771
 * - Acceptance Rate: 78.4%
 *
 * Similar Problems:
 *
 * - check-if-array-is-sorted-and-rotated (Easy)
 * - check-if-numbers-are-ascending-in-a-sentence (Easy)
 * - minimum-deletions-to-make-string-balanced (Medium)
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `s.length`
 *
 * @param {string} s
 * @returns {boolean}
 */
const checkString = (s) => !s.includes('ba');

/**
 * Approach: Bit Manipulation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `s.length`
 *
 * @param {string} s
 * @returns {boolean}
 */
const checkString1 = (s) => {
        let b = 0;

        for (let i = 0; i < s.length; ++i) {
                const v = s.charCodeAt(i) - 97;
                b |= v;

                if (b && v === 0) return false;
        }

        return true;
};

export { checkString, checkString1 };
