import { tooglePasswordView } from "./logicIcons.js";
import { initLeakChecker } from "./initLeakChecker.js";
import { passwordStrength } from "./passwordStrength.js";
import { moveGrid } from "./moveGrid.js";
import { generatePassword, initPasswordGen } from "./generatePass.js";

tooglePasswordView()
initLeakChecker('password', 'check-leak-btn', 'leak-status')
passwordStrength()
moveGrid()
generatePassword()
initPasswordGen()