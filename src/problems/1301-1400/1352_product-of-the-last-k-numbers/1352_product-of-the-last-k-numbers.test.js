import { describe, expect, test } from 'bun:test';

import { ProductOfNumbers, ProductOfNumbers1 } from './1352_product-of-the-last-k-numbers.js';

describe('ProductOfNumbers', () => {
        test('default test 1', () => {
                const productOfNumbers = new ProductOfNumbers();

                expect(productOfNumbers.add(3)).toBeNil();
                expect(productOfNumbers.add(0)).toBeNil();
                expect(productOfNumbers.add(2)).toBeNil();
                expect(productOfNumbers.add(5)).toBeNil();
                expect(productOfNumbers.add(4)).toBeNil();
                expect(productOfNumbers.getProduct(2)).toStrictEqual(20);
                expect(productOfNumbers.getProduct(3)).toStrictEqual(40);
                expect(productOfNumbers.getProduct(4)).toStrictEqual(0);
                expect(productOfNumbers.add(8)).toBeNil();
                expect(productOfNumbers.getProduct(2)).toStrictEqual(32);
        });
});

describe('ProductOfNumbers1', () => {
        test('default test 1', () => {
                const productOfNumbers = new ProductOfNumbers1();

                expect(productOfNumbers.add(3)).toBeNil();
                expect(productOfNumbers.add(0)).toBeNil();
                expect(productOfNumbers.add(2)).toBeNil();
                expect(productOfNumbers.add(5)).toBeNil();
                expect(productOfNumbers.add(4)).toBeNil();
                expect(productOfNumbers.getProduct(2)).toStrictEqual(20);
                expect(productOfNumbers.getProduct(3)).toStrictEqual(40);
                expect(productOfNumbers.getProduct(4)).toStrictEqual(0);
                expect(productOfNumbers.add(8)).toBeNil();
                expect(productOfNumbers.getProduct(2)).toStrictEqual(32);
        });
});
