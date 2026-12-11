import { describe, expect, test } from 'bun:test';

import { smallestStringWithSwaps } from './1202_smallest-string-with-swaps.js';

const testcases = [
        {
                s: 'dcab',
                pairs: [
                        [0, 3],
                        [1, 2],
                ],
                expected: 'bacd',
        },
        {
                s: 'dcab',
                pairs: [
                        [0, 3],
                        [1, 2],
                        [0, 2],
                ],
                expected: 'abcd',
        },
        {
                s: 'cba',
                pairs: [
                        [0, 1],
                        [1, 2],
                ],
                expected: 'abc',
        },
];

describe('smallestStringWithSwaps', () => {
        test.each(structuredClone(testcases))(
                'smallestStringWithSwaps($s, $pairs) -> $expected',
                ({ s, pairs, expected }) => {
                        expect(smallestStringWithSwaps(s, pairs)).toStrictEqual(expected);
                },
        );
});
