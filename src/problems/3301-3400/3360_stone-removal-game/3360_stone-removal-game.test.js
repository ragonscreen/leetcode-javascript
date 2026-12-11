import { describe, expect, test } from 'bun:test';

import { canAliceWin } from './3360_stone-removal-game.js';

const testcases = [
        { n: 12, expected: true },
        { n: 1, expected: false },
];

describe('canAliceWin', () => {
        test.each(structuredClone(testcases))('canAliceWin($n) -> $expected', ({ n, expected }) => {
                expect(canAliceWin(n)).toStrictEqual(expected);
        });
});
