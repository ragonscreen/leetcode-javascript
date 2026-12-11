import { describe, expect, test } from 'bun:test';

import { Cashier } from './1357_apply-discount-every-n-orders.js';

describe('Cashier', () => {
        test('default test 1', () => {
                const cashier = new Cashier(
                        3,
                        50,
                        [1, 2, 3, 4, 5, 6, 7],
                        [100, 200, 300, 400, 300, 200, 100],
                );

                expect(cashier.getBill([1, 2], [1, 2])).toStrictEqual(500);
                expect(cashier.getBill([3, 7], [10, 10])).toStrictEqual(4000);
                expect(cashier.getBill([1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1])).toStrictEqual(
                        800,
                );
                expect(cashier.getBill([4], [10])).toStrictEqual(4000);
                expect(cashier.getBill([7, 3], [10, 10])).toStrictEqual(4000);
                expect(
                        cashier.getBill([7, 5, 3, 1, 6, 4, 2], [10, 10, 10, 9, 9, 9, 7]),
                ).toStrictEqual(7350);
                expect(cashier.getBill([2, 3, 5], [5, 3, 2])).toStrictEqual(2500);
        });
});
