import { describe, expect, test } from 'bun:test';

import { maxLength } from './3411_maximum-subarray-with-equal-products.js';

const testcases = [
        { nums: [1, 2, 1, 2, 1, 1, 1], expected: 5 },
        { nums: [2, 3, 4, 5, 6], expected: 3 },
        { nums: [1, 2, 3, 1, 4, 5, 1], expected: 5 },
];

describe('maxLength', () => {
        test.each(structuredClone(testcases))(
                'maxLength($nums) -> $expected',
                ({ nums, expected }) => {
                        expect(maxLength(nums)).toStrictEqual(expected);
                },
        );
});
