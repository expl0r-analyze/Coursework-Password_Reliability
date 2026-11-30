import { tooglePasswordView } from "./button.js";
import { initLeakChecker } from "./initLeakChecker.js";

tooglePasswordView()
initLeakChecker('password-input', 'check-leak-btn', 'leak-result')