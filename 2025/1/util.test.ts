import { findPasswords, get_twist, turn } from "./util.ts";
import { samples } from "./samples.ts";
import { expect, test } from 'vitest'

samples.forEach(({ input, expected }, index) => {
    test(`test sample ${index + 1}. ${input.join(", ")}`, () => expect(findPasswords(input)).toStrictEqual(expected));
});

test('test turn', () => {
    expect(turn(11, 8)).toStrictEqual({end_pos: 19, zero_clicks: 0});
    expect(turn(19, -19)).toStrictEqual({end_pos: 0, zero_clicks: 0});
    expect(turn(0, -1)).toStrictEqual({end_pos: 99, zero_clicks: 0});
    expect(turn(99, 1)).toStrictEqual({end_pos: 0, zero_clicks: 0});
    expect(turn(50, 100)).toStrictEqual({end_pos: 50, zero_clicks: 1});
    expect(turn(50, 200)).toStrictEqual({end_pos: 50, zero_clicks: 2});
    expect(turn(50, -100)).toStrictEqual({end_pos: 50, zero_clicks: 1});
    expect(turn(50, -200)).toStrictEqual({end_pos: 50, zero_clicks: 2});
    expect(turn(50, -500)).toStrictEqual({end_pos: 50, zero_clicks: 5});
    expect(turn(50, 500)).toStrictEqual({end_pos: 50, zero_clicks: 5});
    expect(turn(99, 1)).toStrictEqual({end_pos: 0, zero_clicks: 0});
    expect(turn(0, 1)).toStrictEqual({end_pos: 1, zero_clicks: 0});
    expect(turn(1, -2)).toStrictEqual({end_pos: 99, zero_clicks: 1});
    expect(turn(0, -200)).toStrictEqual({end_pos: 0, zero_clicks: 1});
});

test('test twist', () => {
    expect(get_twist("L68")).toBe(-68);
    expect(get_twist("R48")).toBe(48);
});
