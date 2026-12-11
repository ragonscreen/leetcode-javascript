import { describe, expect, test } from 'bun:test';

import { minimumOperations } from './3402_minimum-operations-to-make-columns-strictly-increasing.js';

const testcases = [
        {
                grid: [
                        [3, 2],
                        [1, 3],
                        [3, 4],
                        [0, 1],
                ],
                expected: 15,
        },
        {
                grid: [
                        [3, 2, 1],
                        [2, 1, 0],
                        [1, 2, 3],
                ],
                expected: 12,
        },
];

describe('minimumOperations', () => {
        test.each(structuredClone(testcases))(
                'minimumOperations($grid) -> $expected',
                ({ grid, expected }) => {
                        expect(minimumOperations(grid)).toStrictEqual(expected);
                },
        );
});
