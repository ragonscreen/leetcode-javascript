/**
 * 2109. Adding Spaces to a String
 *
 * Link: https://leetcode.com/problems/adding-spaces-to-a-string/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-04-08 (Updated: 2026-12-11)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Two Pointers (topic_9)
 * - String (topic_10)
 * - Simulation (topic_61055)
 *
 * Stats:
 *
 * - Total Accepted: 224,018
 * - Total Submissions: 311,997
 * - Acceptance Rate: 71.8%
 */

/**
 * Approach: Simulation
 * Time Complexity: O(n + m)
 * Space Complexity: O(1) auxiliary, O(n + m) total
 * `n` = `s.length`, `m` = `spaces.length`
 *
 * @param {string} s
 * @param {number[]} spaces
 * @returns {string}
 */
const addSpaces = (s, spaces) => {
        const n = spaces.length;
        const res = new Array(n + 1).fill('');

        for (let i = 0; i < n; ++i) res[i] = s.slice(spaces[i - 1], spaces[i]);

        res[n] = s.slice(spaces[n - 1]);

        return res.join(' ');
};

/**
 * Approach: Two Pointers
 * Time Complexity: O(n + m)
 * Space Complexity: O(1) auxiliary, O(n + m) total
 * `n` = `s.length`, `m` = `spaces.length`
 *
 * @param {string} s
 * @param {number[]} spaces
 * @returns {string}
 */
const addSpaces1 = (s, spaces) => {
        let res = '';

        for (let i = 0, j = 0; i < s.length; ++i) {
                if (i === spaces[j]) {
                        res += ' ';
                        ++j;
                }

                res += s[i];
        }

        return res;
};

export { addSpaces, addSpaces1 };
