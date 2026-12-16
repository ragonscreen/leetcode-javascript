/**
 * 3738. Longest Non-Decreasing Subarray After Replacing at Most One Element
 *
 * Link:
 * https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/
 *
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-17
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Dynamic Programming (topic_13)
 * - Staff (position_staff)
 * - Biweekly Contest 169 (contest_biweekly-contest-169)
 *
 * Stats:
 *
 * - Total Accepted: 76,859
 * - Total Submissions: 172,232
 * - Acceptance Rate: 44.6%
 */

/**
 * Approach: Greedy
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * `n` = `nums.length`
 *
 * @param {number[]} nums
 * @returns {number}
 */
const longestSubarray = (nums) => {
        const n = nums.length;
        const runs = [];
        let mx = 0;
        let l = 0;

        for (let r = 0; r < n - 1; ++r) {
                if (nums[r] > nums[r + 1]) {
                        runs.push([l, r]);
                        l = r + 1;
                }
        }

        if (l < n) runs.push([l, n - 1]);

        const m = runs.length;

        if (m === 1) return n;

        for (let i = 0; i < m - 1; ++i) {
                const [li, ri] = runs[i];
                mx = Math.max(mx, ri - li + 2);
                const [nli, nri] = runs[i + 1];

                if (
                        (ri > 0 && nums[ri - 1] <= nums[nli]) ||
                        (nli + 1 < n && nums[ri] <= nums[nli + 1])
                )
                        mx = Math.max(mx, ri - li + 1 + nri - nli + 1);
        }

        mx = Math.max(mx, runs[m - 1][1] - runs[m - 1][0] + 2);

        return mx;
};

export { longestSubarray };
