/**
 * 1357. Apply Discount Every n Orders
 *
 * Link: https://leetcode.com/problems/apply-discount-every-n-orders/
 * Category: Algorithms
 * Difficulty: Medium
 * Date: 2026-12-11
 * Author: ragonscreen (https://github.com/ragonscreen/)
 *
 * Topics:
 *
 * - Array (topic_5)
 * - Hash Table (topic_6)
 * - Design (topic_25)
 * - Senior (position_senior)
 * - Biweekly Contest 20 (contest_biweekly-contest-20)
 *
 * Stats:
 *
 * - Total Accepted: 101,707
 * - Total Submissions: 127,312
 * - Acceptance Rate: 79.9%
 *
 * Similar Problems:
 *
 * - apply-discount-to-prices (Medium)
 */

/**
 * Approach: Simulation
 */
class Cashier {
        /**
         * Time Complexity: O(m)
         * Space Complexity: O(1)
         * `m` = `products.length`
         *
         * @param {number} n
         * @param {number} discount
         * @param {number[]} products
         * @param {number[]} prices
         */
        constructor(n, discount, products, prices) {
                this.n = n;
                this.mult = 1 - discount / 100;
                this.mp = new Uint16Array(201);
                this.cnt = 0;

                for (let i = 0; i < products.length; ++i) this.mp[products[i]] = prices[i];
        }

        /**
         * Time Complexity: O(m)
         * Space Complexity: O(1)
         * `m` = `product.length`
         *
         * @param {number[]} product
         * @param {number[]} amount
         * @returns {number}
         */
        getBill(product, amount) {
                ++this.cnt;
                let res = 0;

                for (let i = 0; i < product.length; ++i) res += this.mp[product[i]] * amount[i];

                if (this.cnt % this.n === 0) res *= this.mult;

                return res;
        }
}

export { Cashier };
