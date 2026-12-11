/**
 * 1352. Product of the Last K Numbers
 *
 * Link: https://leetcode.com/problems/product-of-the-last-k-numbers/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-11-23 (Updated: 2026-12-11)
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Math (topic_8)
 * - Design (topic_25)
 * - Data Stream (topic_61063)
 * - Prefix Sum (topic_61068)
 * - Staff (position_staff)
 * - Weekly Contest 176 (contest_weekly-contest-176)
 *
 * Stats:
 *
 * - Total Accepted: 354,125
 * - Total Submissions: 532,095
 * - Acceptance Rate: 66.6%
 */

/**
 * Approach: Prefix Sum [II]
 */
class ProductOfNumbers {
        /**
         * Time Complexity: O(1)
         * Space Complexity: O(1)
         */
        constructor() {
                this.stream = [1];
        }

        /**
         * Time Complexity: O(1)
         * Space Complexity: O(1)
         *
         * @param {number} num
         * @returns {void}
         */
        add(num) {
                const n = this.stream.length;

                if (num === 0) this.stream = [1];
                else this.stream.push(this.stream[n - 1] * num);
        }

        /**
         * Time Complexity: O(1)
         * Space Complexity: O(1)
         *
         * @param {number} k
         * @returns {number}
         */
        getProduct(k) {
                const n = this.stream.length;

                return k >= n ? 0 : this.stream[n - 1] / this.stream[n - 1 - k];
        }
}

/**
 * Approach: Prefix Sum [I]
 */
class ProductOfNumbers1 {
        /**
         * Time Complexity: O(1)
         * Space Complexity: O(1)
         */
        constructor() {
                this.stream = [1];
                this.prevZero = -1;
        }

        /**
         * Time Complexity: O(1)
         * Space Complexity: O(1)
         *
         * @param {number} num
         * @returns {void}
         */
        add(num) {
                const n = this.stream.length;

                if (num === 0) {
                        this.prevZero = n - 1;
                        this.stream.push(1);
                } else {
                        this.stream.push(this.stream[n - 1] * num);
                }
        }

        /**
         * Time Complexity: O(1)
         * Space Complexity: O(1)
         *
         * @param {number} k
         * @returns {number}
         */
        getProduct(k) {
                const n = this.stream.length;
                const i = n - k - 1;

                return this.prevZero >= i ? 0 : this.stream[n - 1] / this.stream[i];
        }
}

export { ProductOfNumbers, ProductOfNumbers1 };
