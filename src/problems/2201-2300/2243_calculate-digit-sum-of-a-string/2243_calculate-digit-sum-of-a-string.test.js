import { describe, expect, test } from 'bun:test';

import { digitSum } from './2243_calculate-digit-sum-of-a-string.js';

const testcases = [
        { s: '11111222223', k: 3, expected: '135' },
        { s: '00000000', k: 3, expected: '000' },
        { s: '01234567890', k: 2, expected: '27' },
];

describe('digitSum', () => {
        test.each(structuredClone(testcases))(
                'digitSum($s, $k) -> $expected',
                ({ s, k, expected }) => {
                        expect(digitSum(s, k)).toStrictEqual(expected);
                },
        );
});
