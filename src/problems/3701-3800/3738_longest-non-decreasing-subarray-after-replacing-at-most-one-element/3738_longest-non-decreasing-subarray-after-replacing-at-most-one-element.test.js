import { describe, expect, test } from 'bun:test';

import { longestSubarray } from './3738_longest-non-decreasing-subarray-after-replacing-at-most-one-element.js';

const testcases = [
        { nums: [1, 2, 3, 1, 2], expected: 4 },
        { nums: [2, 2, 2, 2, 2], expected: 5 },
        { nums: [1, 2, 3, 4, 5], expected: 5 },
        { nums: [1, 2, 3, 4, 1], expected: 5 },
        { nums: [1, 2, 3, 1, 5], expected: 5 },
        { nums: [3, -4, -2], expected: 3 },
        { nums: [6, -2, 1, 0, 0], expected: 4 },
];

describe('longestSubarray', () => {
        test.each(structuredClone(testcases))(
                'longestSubarray($nums) -> $expected',
                ({ nums, expected }) => {
                        expect(longestSubarray(nums)).toStrictEqual(expected);
                },
        );
});
