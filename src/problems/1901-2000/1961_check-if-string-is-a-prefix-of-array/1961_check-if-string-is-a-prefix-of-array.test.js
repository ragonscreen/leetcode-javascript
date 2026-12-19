import { describe, expect, test } from 'bun:test';

import { isPrefixString } from './1961_check-if-string-is-a-prefix-of-array.js';

const testcases = [
        { s: 'iloveleetcode', words: ['i', 'love', 'leetcode', 'apples'], expected: true },
        { s: 'iloveleetcode', words: ['apples', 'i', 'love', 'leetcode'], expected: false },
        { s: 'a', words: ['aa', 'aaaa', 'banana'], expected: false },
        { s: 'ccccccccc', words: ['c', 'cc'], expected: false },
];

describe('isPrefixString', () => {
        test.each(structuredClone(testcases))(
                'isPrefixString($s, $words) -> $expected',
                ({ s, words, expected }) => {
                        expect(isPrefixString(s, words)).toStrictEqual(expected);
                },
        );
});
