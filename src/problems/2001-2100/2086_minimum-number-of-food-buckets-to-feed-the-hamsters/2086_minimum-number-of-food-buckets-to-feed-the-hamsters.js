/**
 * 2086. Minimum Number of Food Buckets to Feed the Hamsters
 *
 * Link: https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-07 (Updated: 2026-12-13)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - String (topic_10)
 * - Dynamic Programming (topic_13)
 * - Greedy (topic_17)
 * - Senior (position_senior)
 * - Biweekly Contest 66 (contest_biweekly-contest-66)
 *
 * Stats:
 *
 * - Total Accepted: 112,834
 * - Total Submissions: 180,660
 * - Acceptance Rate: 62.5%
 *
 * Similar Problems:
 *
 * - brightest-position-on-street (Medium) (Premium)
 * - maximum-number-of-people-that-can-be-caught-in-tag (Medium) (Premium)
 */

/**
 * Approach: Greedy
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `hamsters.length`
 *
 * @param {string} hamsters
 * @returns {number}
 */
const minimumBuckets = (hamsters) => {
        const n = hamsters.length;
        const H = 72;

        if (n === 1) return hamsters.charCodeAt(0) === H ? -1 : 0;
        if (hamsters.startsWith('HH') || hamsters.endsWith('HH') || hamsters.includes('HHH'))
                return -1;

        let res = 0;

        for (let i = 0; i < n; ++i) {
                if (hamsters.charCodeAt(i) === H) {
                        if (i + 2 < n && hamsters.charCodeAt(i + 2) === H) i += 2;

                        ++res;
                }
        }

        return res;
};

export { minimumBuckets };
