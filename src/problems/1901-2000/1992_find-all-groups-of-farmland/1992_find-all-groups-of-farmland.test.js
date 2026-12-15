import { describe, expect, test } from 'bun:test';

import { findFarmland } from './1992_find-all-groups-of-farmland.js';

const testcases = [
        // {
        //         land: [
        //                 [1, 0, 0],
        //                 [0, 1, 1],
        //                 [0, 1, 1],
        //         ],
        //         expected: [
        //                 [0, 0, 0, 0],
        //                 [1, 1, 2, 2],
        //         ],
        // },
        // {
        //         land: [
        //                 [1, 1],
        //                 [1, 1],
        //         ],
        //         expected: [[0, 0, 1, 1]],
        // },
        // { land: [[0]], expected: [] },
        // {
        //         land: [
        //                 [1, 1],
        //                 [0, 0],
        //         ],
        //         expected: [[0, 0, 0, 1]],
        // },
        // {
        //         land: [
        //                 [1, 1, 0, 0, 0, 1],
        //                 [1, 1, 0, 0, 0, 0],
        //         ],
        //         expected: [
        //                 [0, 0, 1, 1],
        //                 [0, 5, 0, 5],
        //         ],
        // },
        {
                land: [[1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1]],
                expected: [
                        [0, 0, 0, 0],
                        [0, 3, 0, 3],
                        [0, 5, 0, 6],
                        [0, 9, 0, 9],
                        [0, 11, 0, 12],
                ],
        },
];

describe('findFarmland', () => {
        test.each(structuredClone(testcases))(
                'findFarmland($land) -> $expected',
                ({ land, expected }) => {
                        expect(findFarmland(land)).toStrictEqual(expected);
                },
        );
});
