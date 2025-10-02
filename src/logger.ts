// log the state in 5s
import { GameManager } from "./store.js";


export function startLogger() {
  setInterval(() => {
    console.log(GameManager.getInstance().log());
  }, 5000);
}


