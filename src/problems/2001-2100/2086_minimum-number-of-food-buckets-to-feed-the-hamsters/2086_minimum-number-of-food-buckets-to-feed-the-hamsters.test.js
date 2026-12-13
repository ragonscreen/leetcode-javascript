import { describe, expect, test } from 'bun:test';

import { minimumBuckets } from './2086_minimum-number-of-food-buckets-to-feed-the-hamsters.js';

const testcases = [
        { hamsters: 'H', expected: -1 },
        { hamsters: '.', expected: 0 },
        { hamsters: 'H..H', expected: 2 },
        { hamsters: '.H.H.', expected: 1 },
        { hamsters: '.HHH.', expected: -1 },
        { hamsters: 'H.HHH.H', expected: -1 },
];

describe('minimumBuckets', () => {
        test.each(structuredClone(testcases))(
                'minimumBuckets($hamsters) -> $expected',
                ({ hamsters, expected }) => {
                        expect(minimumBuckets(hamsters)).toStrictEqual(expected);
                },
        );
});
