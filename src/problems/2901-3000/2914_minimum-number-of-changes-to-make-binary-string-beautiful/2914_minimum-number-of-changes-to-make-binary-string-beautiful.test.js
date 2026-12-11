import { describe, expect, test } from 'bun:test';

import { minChanges } from './2914_minimum-number-of-changes-to-make-binary-string-beautiful.js';

const testcases = [
        { s: '1001', expected: 2 },
        { s: '10', expected: 1 },
        { s: '0000', expected: 0 },
];

describe('minChanges', () => {
        test.each(structuredClone(testcases))('minChanges($s) -> $expected', ({ s, expected }) => {
                expect(minChanges(s)).toStrictEqual(expected);
        });
});
