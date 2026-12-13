import { describe, expect, test } from 'bun:test';

import { replaceDigits } from './1844_replace-all-digits-with-characters.js';

const testcases = [
        { s: 'a1c1e1', expected: 'abcdef' },
        { s: 'a1b2c3d4e', expected: 'abbdcfdhe' },
        { s: 'a', expected: 'a' },
        { s: 'a9', expected: 'aj' },
];

describe('replaceDigits', () => {
        test.each(structuredClone(testcases))(
                'replaceDigits($s) -> $expected',
                ({ s, expected }) => {
                        expect(replaceDigits(s)).toStrictEqual(expected);
                },
        );
});
