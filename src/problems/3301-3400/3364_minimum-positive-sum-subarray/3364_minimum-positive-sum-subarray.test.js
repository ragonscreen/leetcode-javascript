import { describe, expect, test } from 'bun:test';

import { minimumSumSubarray } from './3364_minimum-positive-sum-subarray.js';

const testcases = [
        { nums: [3, -2, 1, 4], l: 2, r: 3, expected: 1 },
        { nums: [-2, 2, -3, 1], l: 2, r: 3, expected: -1 },
        { nums: [1, 2, 3, 4], l: 2, r: 4, expected: 3 },
];

describe('minimumSumSubarray', () => {
        test.each(structuredClone(testcases))(
                'minimumSumSubarray($nums, $l, $r) -> $expected',
                ({ nums, l, r, expected }) => {
                        expect(minimumSumSubarray(nums, l, r)).toStrictEqual(expected);
                },
        );
});
