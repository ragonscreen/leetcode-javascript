/**
 * 1202. Smallest String With Swaps
 *
 * Link: https://leetcode.com/problems/smallest-string-with-swaps/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-02 (Updated: 2026-12-11)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Hash Table (topic_6)
 * - String (topic_10)
 * - Depth-First Search (topic_21)
 * - Breadth-First Search (topic_22)
 * - Union-Find (topic_23)
 * - Sorting (topic_61049)
 * - Staff (position_staff)
 * - Weekly Contest 155 (contest_weekly-contest-155)
 *
 * Stats:
 *
 * - Total Accepted: 224,296
 * - Total Submissions: 334,518
 * - Acceptance Rate: 67.1%
 *
 * Similar Problems:
 *
 * - largest-number-after-digit-swaps-by-parity (Easy)
 * - make-lexicographically-smallest-array-by-swapping-elements (Medium)
 * - minimize-hamming-distance-after-swap-operations (Medium)
 * - lexicographically-smallest-beautiful-string (Hard)
 * - process-restricted-friend-requests (Hard)
 */

/**
 * Approach: DFS
 * Time Complexity: O(V lg V + E)
 * Space Complexity: O(V)
 * `V` = `s.length`, `E` = `pairs.length`
 *
 * @param {string} s
 * @param {number[][]} pairs
 * @returns {string}
 */
const smallestStringWithSwaps = (s, pairs) => {
        const n = s.length;
        const g = Array.from({ length: n }, () => []);
        const vis = new Uint8Array(n);

        for (const [u, v] of pairs) {
                g[u].push(v);
                g[v].push(u);
        }

        const cur = [];
        const mp = new Uint32Array(128);

        const dfs = (u) => {
                if (vis[u]) return;

                vis[u] = 1;
                cur.push(u);
                ++mp[s.charCodeAt(u)];

                for (const v of g[u]) dfs(v);
        };

        const res = new Array(n).fill('');

        for (let u = 0; u < n; ++u) {
                if (g[u].length === 0 || vis[u]) continue;

                cur.length = 0;
                mp.fill(0);
                dfs(u);
                cur.sort((a, b) => a - b);

                for (let i = 0, c = 0; i < cur.length; ++i) {
                        while (mp[c]-- === 0) ++c;

                        res[cur[i]] = String.fromCharCode(c);
                }
        }

        for (let i = 0; i < n; ++i) if (!res[i]) res[i] = s[i];

        return res.join('');
};

export { smallestStringWithSwaps };
