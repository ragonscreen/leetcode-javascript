/**
 * 3561. Resulting String After Adjacent Removals
 *
 * Link: https://leetcode.com/problems/resulting-string-after-adjacent-removals/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-05 (Updated: 2026-12-11)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - String (topic_10)
 * - Stack (topic_15)
 * - Simulation (topic_61055)
 * - Senior (position_senior)
 * - Weekly Contest 451 (contest_weekly-contest-451)
 *
 * Stats:
 *
 * - Total Accepted: 118,652
 * - Total Submissions: 166,143
 * - Acceptance Rate: 71.4%
 */

/**
 * Approach: Stack
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * `n` = `s.length`
 *
 * @param {string} s
 * @returns {string}
 */
const resultingString = (s) => {
        const n = s.length;
        const st = new Uint8Array(n);
        let sp = 0;

        for (let i = 0; i < n; ++i) {
                const v = s.charCodeAt(i);

                if (sp > 0) {
                        const d = Math.abs(v - st[sp - 1]);

                        if (d === 1 || d === 25) {
                                --sp;
                                continue;
                        }
                }

                st[sp++] = v;
        }

        return Buffer.from(st.buffer, st.byteOffset, st.byteLength).utf8Slice(0, sp);
};

export { resultingString };
