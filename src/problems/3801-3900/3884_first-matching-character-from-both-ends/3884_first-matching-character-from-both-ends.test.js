import { describe, expect, test } from 'bun:test';

import { firstMatchingIndex } from './3884_first-matching-character-from-both-ends.js';

const testcases = [
        { s: 'abcacbd', expected: 1 },
        { s: 'abc', expected: 1 },
        { s: 'abcdab', expected: -1 },
];

describe('firstMatchingIndex', () => {
        test.each(structuredClone(testcases))(
                'firstMatchingIndex($s) -> $expected',
                ({ s, expected }) => {
                        expect(firstMatchingIndex(s)).toStrictEqual(expected);
                },
        );
});
