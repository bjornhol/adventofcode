import * as fs from "fs";

const turn = (current: number, twist: number) => (100 + current + twist) % 100;
const get_twist = (command: string) =>
  (command[0] === "L" ? -1 : 1) * parseInt(command.substring(1));

try {
  const filePath = "./input.txt";
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const commands = fileContent.split("\n");

  const commands2 = [
    "L68",
    "L30",
    "R48",
    "L5",
    "R60",
    "L55",
    "L1",
    "L99",
    "R14",
    "L82",
  ];

  const commands3 = ["R1000"];

  let position = 50;
  let password = 0;
  commands.forEach((command) => {
    if (command.trim() === "") return;

    const twist = get_twist(command);
    const newPos = turn(position, twist);
    const sum = position + twist;   

    const absTwist = Math.abs(twist);
    if (absTwist > 100) {
      password += Math.floor(absTwist / 100) - 1;
    }
    if (newPos !== sum && position !== 0) {
      password += 1;
    } else if (newPos === 0) {
      password += 1;
    }

    position = newPos;
  });
  console.log("password:", password);
} catch (error) {
  console.error("error:", error);
}
