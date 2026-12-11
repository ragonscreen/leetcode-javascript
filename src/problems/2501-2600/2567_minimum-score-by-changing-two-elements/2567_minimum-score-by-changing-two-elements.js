/**
 * 2567. Minimum Score by Changing Two Elements
 *
 * Link: https://leetcode.com/problems/minimum-score-by-changing-two-elements/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-11-19
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Greedy (topic_17)
 * - Sorting (topic_61049)
 * - Senior (position_senior)
 * - Biweekly Contest 98 (contest_biweekly-contest-98)
 *
 * Stats:
 *
 * - Total Accepted: 104,729
 * - Total Submissions: 156,009
 * - Acceptance Rate: 67.1%
 */

/**
 * Approach: Greedy
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `nums.length`
 *
 * There are three possible modifications: change lowest and second lowest to third lowest; change
 * highest and second highest to third highest; change highest to second highest AND lowest to
 * second lowest. The minimum score after applying any of these modifications is the result.
 *
 * @param {number[]} nums
 * @returns {number}
 */
const minimizeSum = (nums) => {
        const n = nums.length;

        if (n === 3) return 0;

        const INF = Number.MAX_SAFE_INTEGER;
        let mx1 = 0;
        let mx2 = 0;
        let mx3 = 0;
        let mn1 = INF;
        let mn2 = INF;
        let mn3 = INF;

        for (let i = 0; i < n; ++i) {
                const v = nums[i];

                if (v > mx1) {
                        mx3 = mx2;
                        mx2 = mx1;
                        mx1 = v;
                } else if (v > mx2) {
                        mx3 = mx2;
                        mx2 = v;
                } else if (v > mx3) {
                        mx3 = v;
                }

                if (v < mn1) {
                        mn3 = mn2;
                        mn2 = mn1;
                        mn1 = v;
                } else if (v < mn2) {
                        mn3 = mn2;
                        mn2 = v;
                } else if (v < mn3) {
                        mn3 = v;
                }
        }

        return Math.min(mx1 - mn3, mx3 - mn1, mx2 - mn2);
};

export { minimizeSum };
