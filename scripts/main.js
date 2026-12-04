import { tooglePasswordView } from "./logicIcons.js";
import { initLeakChecker } from "./initLeakChecker.js";
import { passwordStrength } from "./passwordStrength.js";

tooglePasswordView()
initLeakChecker('password', 'check-leak-btn', 'leak-status')
passwordStrength()