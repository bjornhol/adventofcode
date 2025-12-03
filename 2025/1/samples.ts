export const samples = [
  {
    input: ["L68", "L30", "R48", "L5", "R60", "L55", "L1", "L99", "R14", "L82"],
    expected: { password1: 3, password2: 6 },
  },
  {
    input: ["R1000"],
    expected: { password1: 0, password2: 10 },
  },
  {
    input: ["L1000"],
    expected: { password1: 0, password2: 10 },
  },
  {
    input: ["R100"],
    expected: { password1: 0, password2: 1 },
  },
  {
    input: ["L100"],
    expected: { password1: 0, password2: 1 },
  },
  {
    input: ["R100", "L100"],
    expected: { password1: 0, password2: 2 },
  },
  {
    input: ["R50", "L200"],
    expected: { password1: 2, password2: 3 },
  },
  {
    input: ["R150"],
    expected: { password1: 1, password2: 2 },
  },
  {
    input: ["L150", "L50", "R100", "R250", "L300"],
    expected: { password1: 3, password2: 9 },
  },
  {
    input: ["L101", "L202", "R104", "R300"],
    expected: { password1: 0, password2: 7 },
  },
  {
    input: ["L49", "L1", "L1", "R2"],
    expected: { password1: 1, password2: 2 },
  },
  {
    input: ["R49", "R1", "R1", "L2"],
    expected: { password1: 1, password2: 2 },
  },
  {
    input: ["R50", "R1", "L1"],
    expected: { password1: 2, password2: 2 },
  },
  {
    input: ["R40", "R1", "R8", "L50", "R50", "R10", "L10", "R1"],
    expected: { password1: 1, password2: 3 },
  },
  {
    input: ["L10", "L10", "L10", "L10", "L10", "L10"],
    expected: { password1: 1, password2: 1 },
  },
  {
    input: ["L150", "L50"],
    expected: { password1: 1, password2: 2 },
  },
  {
    input: ["L150", "R50"],
    expected: { password1: 1, password2: 2 },
  },
  {
    input: ["R150", "L50"],
    expected: { password1: 1, password2: 2 },
  },
  {
    input: ["R150", "R50"],
    expected: { password1: 1, password2: 2 },
  },
  {
    input: ["L50", "R50"],
    expected: { password1: 1, password2: 1 },
  },
  {
    input: ["L50", "L50"],
    expected: { password1: 1, password2: 1 },
  },
  {
    input: ["R50", "L50"],
    expected: { password1: 1, password2: 1 },
  },
  {
    input: ["R50", "R50"],
    expected: { password1: 1, password2: 1 },
  },
];
