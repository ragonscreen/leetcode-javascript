/**
 * 2295. Replace Elements in an Array
 *
 * Link: https://leetcode.com/problems/replace-elements-in-an-array/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-03-09 (Updated: 2026-12-14)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Hash Table (topic_6)
 * - Simulation (topic_61055)
 * - Staff (position_staff)
 * - Weekly Contest 296 (contest_weekly-contest-296)
 *
 * Stats:
 *
 * - Total Accepted: 47,285
 * - Total Submissions: 79,224
 * - Acceptance Rate: 59.7%
 *
 * Similar Problems:
 *
 * - find-all-numbers-disappeared-in-an-array (Easy)
 * - maximum-number-of-integers-to-choose-from-a-range-i (Medium)
 * - maximum-number-of-integers-to-choose-from-a-range-ii (Medium) (Premium)
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n + q)
 * Space Complexity: O(1) auxiliary, O(n) total
 * `n` = `nums.length`, `q` = `operations.length`
 *
 * @param {number[]} nums
 * @param {number[][]} operations
 * @returns {number[]}
 */
const arrayChange = (nums, operations) => {
        const MP = new Uint32Array(1e6 + 1);

        for (let i = 0; i < nums.length; ++i) MP[nums[i]] = i;

        for (let i = 0; i < operations.length; ++i) {
                const u = operations[i][0];
                const v = operations[i][1];
                const idx = MP[u];
                MP[v] = idx;
                nums[idx] = v;
        }

        return nums;
};

export { arrayChange };
