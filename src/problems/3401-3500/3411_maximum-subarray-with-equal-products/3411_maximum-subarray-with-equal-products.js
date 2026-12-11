/**
 * 3411. Maximum Subarray With Equal Products
 *
 * Link: https://leetcode.com/problems/maximum-subarray-with-equal-products/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-11-24 (Updated: 2026-12-11)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Math (topic_8)
 * - Sliding Window (topic_55821)
 * - Enumeration (topic_61066)
 * - Number Theory (topic_61067)
 * - Mid Level (position_mid-level)
 * - Weekly Contest 431 (contest_weekly-contest-431)
 *
 * Stats:
 *
 * - Total Accepted: 107,159
 * - Total Submissions: 176,801
 * - Acceptance Rate: 60.6%
 *
 * Similar Problems:
 *
 * - find-greatest-common-divisor-of-array (Easy)
 */

/**
 * Approach: Math + Sliding Window
 * Time Complexity: O(n lg K)
 * Space Complexity: O(1)
 * `n` = `nums.length`, `K` = `max(nums[i])`
 *
 * @param {number[]} nums
 * @returns {number}
 */
const maxLength = (nums) => {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);

        let res = 2;

        for (let l = 0, r = 0, mul = 1; r < nums.length; ++r) {
                const v = nums[r];

                while (gcd(mul, v) > 1) mul /= nums[l++];

                mul *= v;
                res = Math.max(res, r - l + 1);
        }

        return res;
};

export { maxLength };
