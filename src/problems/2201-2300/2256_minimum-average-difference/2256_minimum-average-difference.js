/**
 * 2256. Minimum Average Difference
 *
 * Link: https://leetcode.com/problems/minimum-average-difference/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-08 (Updated: 2026-12-13)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Prefix Sum (topic_61068)
 * - Senior (position_senior)
 * - Biweekly Contest 77 (contest_biweekly-contest-77)
 *
 * Stats:
 *
 * - Total Accepted: 194,153
 * - Total Submissions: 370,877
 * - Acceptance Rate: 52.3%
 *
 * Similar Problems:
 *
 * - number-of-ways-to-split-array (Medium)
 * - split-array-with-same-average (Hard)
 */

/**
 * Approach: Prefix Sum [II]
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `nums.length`
 *
 * @param {number[]} nums
 * @returns {number}
 */
const minimumAverageDifference = (nums) => {
        const n = nums.length;

        let tot = 0;
        for (let i = 0; i < n; ++i) tot += nums[i];

        let res = -1;
        let mn = Number.MAX_SAFE_INTEGER;

        for (let i = 0, p = 0; i < n; ++i) {
                const v = nums[i];
                p += v;
                tot -= v;
                const j = i + 1;
                const d = Math.abs((0 | (p / j)) - (0 | (tot / (n - j))));

                if (d < mn) {
                        if (d === 0) return i;

                        mn = d;
                        res = i;
                }
        }

        return res;
};

/**
 * Approach: Prefix Sum [I]
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * `n` = `nums.length`
 *
 * @param {number[]} nums
 * @returns {number}
 */
const minimumAverageDifference1 = (nums) => {
        const n = nums.length;
        const pl = new Float64Array(n);
        const pr = new Float64Array(n);

        pl[0] = nums[0];
        for (let i = 1; i < n; ++i) pl[i] = pl[i - 1] + nums[i];
        for (let i = 0; i < n; ++i) pl[i] = 0 | (pl[i] / (i + 1));

        pr[n - 2] = nums[n - 1];
        for (let i = n - 3; i > -1; --i) pr[i] = pr[i + 1] + nums[i + 1];
        for (let i = n - 2; i > -1; --i) pr[i] = 0 | (pr[i] / (n - i - 1));

        let res = 0;
        let mn = Math.abs(pl[0] - pr[0]);

        for (let i = 1; i < n; ++i) {
                const d = Math.abs(pl[i] - pr[i]);

                if (d < mn) {
                        mn = d;
                        res = i;
                }
        }

        return res;
};

export { minimumAverageDifference, minimumAverageDifference1 };
