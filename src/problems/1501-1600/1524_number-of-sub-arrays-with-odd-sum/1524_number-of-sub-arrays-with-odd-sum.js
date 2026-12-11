/**
 * 1524. Number of Sub-arrays With Odd Sum
 *
 * Link: https://leetcode.com/problems/number-of-sub-arrays-with-odd-sum/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-04-02 (Updated: 2026-12-11)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Math (topic_8)
 * - Dynamic Programming (topic_13)
 * - Prefix Sum (topic_61068)
 *
 * Stats:
 *
 * - Total Accepted: 175,797
 * - Total Submissions: 315,454
 * - Acceptance Rate: 55.7%
 *
 * Similar Problems:
 *
 * - subsequence-of-size-k-with-the-largest-even-sum (Medium)
 */

/**
 * Approach: Prefix Sum
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * `n` = `arr.length`
 *
 * If the current prefix sum is odd, then we can subtract a subarray with an even prefix sum to keep
 * the prefix sum odd. There are `cnte` such subarrays, so we add `cnte` to our result. Similarly,
 * if the current prefix sum is even, then we need to subtract a subarray with an odd prefix sum to
 * get the prefix sum to be odd. There are `cnto` such subarrays, so we add `cnto` to our result.
 * `cnte` starts off at `1` as the sum of an empty subarray is `0`, which is even.
 *
 * @param {number[]} arr
 * @returns {number}
 */
const numOfSubarrays = (arr) => {
        const MOD = 1e9 + 7;
        let res = 0;

        for (let i = 0, sum = 0, cnto = 0, cnte = 1; i < arr.length; ++i) {
                sum += arr[i];

                if (sum & 1) {
                        res += cnte;
                        cnto++;
                } else {
                        res += cnto;
                        cnte++;
                }

                res %= MOD;
        }

        return res;
};

export { numOfSubarrays };
