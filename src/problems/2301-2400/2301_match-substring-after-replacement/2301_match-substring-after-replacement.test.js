import { describe, expect, test } from 'bun:test';

import { matchReplacement, matchReplacement1 } from './2301_match-substring-after-replacement.js';

const testcases = [
        {
                s: 'fool3e7bar',
                sub: 'leet',
                mappings: [
                        ['e', '3'],
                        ['t', '7'],
                        ['t', '8'],
                ],
                expected: true,
        },
        { s: 'fooleetbar', sub: 'f00l', mappings: [['o', '0']], expected: false },
        {
                s: 'Fool33tbaR',
                sub: 'leetd',
                mappings: [
                        ['e', '3'],
                        ['t', '7'],
                        ['t', '8'],
                        ['d', 'b'],
                        ['p', 'b'],
                ],
                expected: true,
        },
];

describe('matchReplacement', () => {
        test.each(structuredClone(testcases))(
                'matchReplacement($s, $sub, $mappings) -> $expected',
                ({ s, sub, mappings, expected }) => {
                        expect(matchReplacement(s, sub, mappings)).toStrictEqual(expected);
                },
        );
});

describe('matchReplacement1', () => {
        test.each(structuredClone(testcases))(
                'matchReplacement1($s, $sub, $mappings) -> $expected',
                ({ s, sub, mappings, expected }) => {
                        expect(matchReplacement1(s, sub, mappings)).toStrictEqual(expected);
                },
        );
});
