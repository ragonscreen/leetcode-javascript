/**
 * 2914. Minimum Number of Changes to Make Binary String Beautiful
 *
 * Link: https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-11
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - String (topic_10)
 * - Senior (position_senior)
 * - Biweekly Contest 116 (contest_biweekly-contest-116)
 *
 * Stats:
 *
 * - Total Accepted: 251,851
 * - Total Submissions: 316,613
 * - Acceptance Rate: 79.5%
 */

/**
 * Approach: Bit Manipulation
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `s.length`
 *
 * @param {string} s
 * @returns {number}
 */
const minChanges = (s) => {
        let res = 0;

        for (let i = 0; i < s.length; i += 2)
                res += (s.charCodeAt(i) - 48) ^ (s.charCodeAt(i + 1) - 48);

        return res;
};

export { minChanges };
