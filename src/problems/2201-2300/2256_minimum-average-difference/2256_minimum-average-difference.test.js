import { describe, expect, test } from 'bun:test';

import {
        minimumAverageDifference,
        minimumAverageDifference1,
} from './2256_minimum-average-difference.js';

const testcases = [
        { nums: [2, 5, 3, 9, 5, 3], expected: 3 },
        { nums: [0], expected: 0 },
        { nums: [4, 2, 0], expected: 2 },
        { nums: [0, 1, 0, 1, 0, 1], expected: 0 },
        { nums: [5, 4, 3, 2, 1], expected: 1 },
];

describe('minimumAverageDifference', () => {
        test.each(structuredClone(testcases))(
                'minimumAverageDifference($nums) -> $expected',
                ({ nums, expected }) => {
                        expect(minimumAverageDifference(nums)).toStrictEqual(expected);
                },
        );
});

describe('minimumAverageDifference1', () => {
        test.each(structuredClone(testcases))(
                'minimumAverageDifference1($nums) -> $expected',
                ({ nums, expected }) => {
                        expect(minimumAverageDifference1(nums)).toStrictEqual(expected);
                },
        );
});
