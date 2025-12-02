const turn = (current: number, twist: number) => (100 + current + twist) % 100;
const get_twist = (command: string) =>
  (command[0] === "L" ? -1 : 1) * parseInt(command.substring(1));

export const findPasswords = (commands: string[]) => {
  let position = 50;
  let password1 = 0;
  let password2 = 0;

  for (let i = 0; i < commands.length; i++) {
    const command = commands[i].trim();
    
    if (command === "") continue;

    const twist = get_twist(command);
    const newPos = turn(position, twist);
    const sum = position + twist;

    const absTwist = Math.abs(twist);
    if (absTwist > 100) {
      password2 += Math.floor(absTwist / 100);

      if (newPos === 0 && absTwist % 100 > 0) {
        password2 += 1;
      }
    } else if (newPos !== sum && position !== 0 && newPos !== 0) {
      password2 += 1;
    } else if (newPos === 0) {
      password2 += 1;
    }
    if (newPos === 0) {
      password1 += 1;
    }

    position = newPos;
  }

  return { password1, password2 };

};
