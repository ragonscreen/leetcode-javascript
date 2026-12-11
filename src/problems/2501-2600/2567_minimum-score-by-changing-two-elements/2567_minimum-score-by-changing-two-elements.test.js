import { describe, expect, test } from 'bun:test';

import { minimizeSum } from './2567_minimum-score-by-changing-two-elements.js';

const testcases = [
        { nums: [1, 4, 7, 8, 5], expected: 3 },
        { nums: [1, 4, 3], expected: 0 },
        { nums: [58, 42, 8, 75, 28], expected: 30 },
];

describe('minimizeSum', () => {
        test.each(structuredClone(testcases))(
                'minimizeSum($nums) -> $expected',
                ({ nums, expected }) => {
                        expect(minimizeSum(nums)).toStrictEqual(expected);
                },
        );
});
