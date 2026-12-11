/**
 * 3402. Minimum Operations to Make Columns Strictly Increasing
 *
 * Link: https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-12-11
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Greedy (topic_17)
 * - Matrix (topic_61053)
 * - Mid Level (position_mid-level)
 * - Weekly Contest 430 (contest_weekly-contest-430)
 *
 * Stats:
 *
 * - Total Accepted: 41,523
 * - Total Submissions: 57,510
 * - Acceptance Rate: 72.2%
 *
 * Similar Problems:
 *
 * - minimum-operations-to-make-the-array-increasing (Easy)
 */

/**
 * Approach: Greedy
 * Time Complexity: O(n * m)
 * Space Complexity: O(1)
 * `n` = `grid.length`, `m` = `grid[i].length`
 *
 * @param {number[][]} grid
 * @returns {number}
 */
const minimumOperations = (grid) => {
        const n = grid.length;
        const m = grid[0].length;
        let res = 0;

        for (let x = 0; x < m; ++x) {
                let pre = grid[0][x];

                for (let y = 1; y < n; ++y) {
                        const v = grid[y][x];
                        res += Math.max(0, pre - v + 1);
                        pre = Math.max(v, pre + 1);
                }
        }

        return res;
};

export { minimumOperations };
