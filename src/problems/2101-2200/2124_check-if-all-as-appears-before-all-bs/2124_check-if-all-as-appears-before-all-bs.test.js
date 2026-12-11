import { describe, expect, test } from 'bun:test';

import { checkString, checkString1 } from './2124_check-if-all-as-appears-before-all-bs.js';

const testcases = [
        { s: 'aaabbb', expected: true },
        { s: 'abab', expected: false },
        { s: 'bbb', expected: true },
];

describe('checkString', () => {
        test.each(structuredClone(testcases))('checkString($s) -> $expected', ({ s, expected }) => {
                expect(checkString(s)).toStrictEqual(expected);
        });
});

describe('checkString1', () => {
        test.each(structuredClone(testcases))(
                'checkString1($s) -> $expected',
                ({ s, expected }) => {
                        expect(checkString1(s)).toStrictEqual(expected);
                },
        );
});
