import { findPasswords } from "./util.ts";
import { samples } from "./samples.ts";
import { expect, test } from 'vitest'

samples.forEach(({ input, expected }, index) => {
    test(`test sample ${index + 1}`, () => expect(findPasswords(input)).toStrictEqual(expected));
});
