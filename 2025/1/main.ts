import * as fs from "fs";
import path from "path";
import { findPasswords } from "./util.ts";

try {
  const filePath = path.resolve(import.meta.dirname, "input.txt");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const commands = fileContent.split("\n");
  const { password1, password2 } = findPasswords(commands);
  console.log("password part 1:", password1);
  console.log("password part 2:", password2);
} catch (error) {
  console.error("error:", error);
}