import { tooglePasswordView } from "./button.js";
import { initLeakChecker } from "./initLeakChecker.js";

tooglePasswordView()
initLeakChecker('password', 'check-leak-btn', 'leak-status')