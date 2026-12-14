import { describe, expect, test } from 'bun:test';

import { maxProduct } from './3732_maximum-product-of-three-elements-after-one-replacement.js';

const testcases = [
        { nums: [-5, 7, 0], expected: 3_500_000 },
        { nums: [-4, -2, -1, -3], expected: 1_200_000 },
        { nums: [0, 10, 0], expected: 0 },
];

describe('maxProduct', () => {
        test.each(structuredClone(testcases))(
                'maxProduct($nums) -> $expected',
                ({ nums, expected }) => {
                        expect(maxProduct(nums)).toStrictEqual(expected);
                },
        );
});
