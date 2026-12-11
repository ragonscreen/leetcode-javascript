import { describe, expect, test } from 'bun:test';

import { resultingString } from './3561_resulting-string-after-adjacent-removals.js';

const testcases = [
        { s: 'abc', expected: 'c' },
        { s: 'adcb', expected: '' },
        { s: 'zadb', expected: 'db' },
];

describe('resultingString', () => {
        test.each(structuredClone(testcases))(
                'resultingString($s) -> $expected',
                ({ s, expected }) => {
                        expect(resultingString(s)).toStrictEqual(expected);
                },
        );
});
