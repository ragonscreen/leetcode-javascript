/**
 * 3360. Stone Removal Game
 *
 * Link: https://leetcode.com/problems/stone-removal-game/
 * Category: Algorithms
 * Difficulty: Easy
 * Date: 2026-11-26
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Math (topic_8)
 * - Simulation (topic_61055)
 * - Mid Level (position_mid-level)
 * - Biweekly Contest 144 (contest_biweekly-contest-144)
 *
 * Stats:
 *
 * - Total Accepted: 135,018
 * - Total Submissions: 240,855
 * - Acceptance Rate: 56.1%
 *
 * Similar Problems:
 *
 * - stone-game-iv (Hard)
 */

/**
 * Approach: Simulation
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 *
 * @param {number} n
 * @returns {boolean}
 */
const canAliceWin = (n) => {
        let turn = true;

        for (let cur = 10; n >= cur; --cur, turn = !turn) n -= cur;

        return !turn;
};

export { canAliceWin };
