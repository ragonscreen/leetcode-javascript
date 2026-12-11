/**
 * 3364. Minimum Positive Sum Subarray
 *
 * Link: https://leetcode.com/problems/minimum-positive-sum-subarray/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-11-15
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Sliding Window (topic_55821)
 * - Prefix Sum (topic_61068)
 * - Mid Level (position_mid-level)
 * - Weekly Contest 425 (contest_weekly-contest-425)
 *
 * Stats:
 *
 * - Total Accepted: 143,433
 * - Total Submissions: 238,474
 * - Acceptance Rate: 60.1%
 *
 * Similar Problems:
 *
 * - minimum-size-subarray-sum (Medium)
 */

/**
 * Approach: Sliding Window
 * Time Complexity: O(n * D)
 * Space Complexity: O(1)
 * `n` = `nums.length`, `D` = `r - l`
 *
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @returns {number}
 */
const minimumSumSubarray = (nums, l, r) => {
        const INF = Number.MAX_SAFE_INTEGER;
        const n = nums.length;
        let res = INF;

        for (let sz = l; sz <= r; ++sz) {
                for (let ll = 0, rr = 0, sum = 0; rr < n; ++rr) {
                        sum += nums[rr];

                        if (rr - ll + 1 < sz) continue;
                        if (sum > 0) res = Math.min(res, sum);

                        sum -= nums[ll++];
                }
        }

        return res === INF ? -1 : res;
};

export { minimumSumSubarray };
