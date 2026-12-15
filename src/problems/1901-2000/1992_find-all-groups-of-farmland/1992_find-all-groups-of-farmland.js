/**
 * 1992. Find All Groups of Farmland
 *
 * Link: https://leetcode.com/problems/find-all-groups-of-farmland/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-15
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Depth-First Search (topic_21)
 * - Breadth-First Search (topic_22)
 * - Matrix (topic_61053)
 * - Senior (position_senior)
 * - Biweekly Contest 60 (contest_biweekly-contest-60)
 *
 * Stats:
 *
 * - Total Accepted: 173,920
 * - Total Submissions: 225,762
 * - Acceptance Rate: 77.0%
 *
 * Similar Problems:
 *
 * - count-sub-islands (Medium)
 * - number-of-islands (Medium)
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n * m)
 * Space Complexity: O(1)
 * `n` = `land.length`, `m` = `land[i].length`
 *
 * As all groups are rectangular, we can simply traverse the top and left edges of the rectangle to
 * get its width and height respectively. During traversal, we mark off the left edge with the width
 * of the rectangle so when we land on this edge again we can simply skip forward as this group has
 * already been counted. This allows us to not have to explore as much of the grid, while it does
 * come at a cost of modifying the grid cells.
 *
 * @param {number[][]} land
 * @returns {number[][]}
 */
const findFarmland = (land) => {
        const n = land.length;
        const m = land[0].length;

        const group = (y0, x0) => {
                let x = x0 + 1;
                while (x < m && land[y0][x] === 1) ++x;
                const w = x - x0;

                let y = y0 + 1;
                while (y < n && land[y][x0] === 1) land[y++][x0] = w + 1;
                const h = y - y0;

                return [w, h];
        };

        const res = [];

        for (let y = 0; y < n; ++y) {
                for (let x = 0; x < m; ++x) {
                        const v = land[y][x];

                        if (v === 0) {
                                continue;
                        } else if (v === 1) {
                                const [w, h] = group(y, x);
                                res.push([y, x, y + h - 1, x + w - 1]);
                                x += w - 1;
                        } else {
                                x += v - 2;
                        }
                }
        }

        return res;
};

export { findFarmland };
