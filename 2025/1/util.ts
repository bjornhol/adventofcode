export const turn = (current: number, twist: number) => {  
  const rest_twist = twist % 100;

  // Start with whole rounds around the dial
  let zero_clicks = Math.floor(Math.abs(twist/100));
  let end_pos = current + rest_twist;

  if (end_pos >= 100) {
    end_pos = end_pos - 100;    

    if (end_pos !== 0)
      zero_clicks += 1;

  }
  if (end_pos < 0) {
    end_pos = 100 + end_pos;

    if (current !== 0)
      zero_clicks += 1;
  }

  if (end_pos === 0 && rest_twist === 0) {   
    zero_clicks -= 1;
  }

  return { 
    end_pos, 
    zero_clicks
   };
};
export const get_twist = (command: string) =>
  (command[0] === "L" ? -1 : 1) * parseInt(command.substring(1));

export const findPasswords = (commands: string[]) => {
  let position = 50;
  let password1 = 0;
  let password2 = 0;

  for (let i = 0; i < commands.length; i++) {
    const command = commands[i].trim();
    
    if (command === "") continue;

    const twist = get_twist(command);
    const {end_pos, zero_clicks} = turn(position, twist);

    //console.log(`Command ${command}: from ${position} to ${end_pos} with ${zero_clicks} zero clicks`);

    if (end_pos === 0) {
      password1 += 1;
      password2 += 1;
    }
    
    password2 += zero_clicks;    

    position = end_pos;
  }

  return { password1, password2 };

};
