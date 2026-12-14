/**
 * 3732. Maximum Product of Three Elements After One Replacement
 *
 * Link: https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-12
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Math (topic_8)
 * - Greedy (topic_17)
 * - Sorting (topic_61049)
 * - Senior (position_senior)
 * - Weekly Contest 474 (contest_weekly-contest-474)
 *
 * Stats:
 *
 * - Total Accepted: 121,570
 * - Total Submissions: 185,614
 * - Acceptance Rate: 65.5%
 *
 * Similar Problems:
 *
 * - maximum-product-of-three-numbers (Easy)
 */

/**
 * Approach: Greedy
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `nums.length`
 *
 * @param {number[]} nums
 * @returns {number}
 */
const maxProduct = (nums) => {
        const NINF = Number.MIN_SAFE_INTEGER;
        let mx1 = NINF;
        let mx2 = NINF;

        for (let i = 0; i < nums.length; ++i) {
                const v = Math.abs(nums[i]);

                if (v > mx1) {
                        mx2 = mx1;
                        mx1 = v;
                } else if (v > mx2) {
                        mx2 = v;
                }
        }

        return mx1 * mx2 * 1e5;
};

export { maxProduct };
