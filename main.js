
import { moo } from "./moo.js";
import { say } from "cowsay";

let NAME = "hooman";
console.log(say({text: moo(NAME)}));
//console.log(moo(NAME));
//console.log(`moo, ${NAME}!`);