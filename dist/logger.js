// log the state in 5s
import { games } from "./store.js";
export function startLogger() {
    setInterval(() => {
        console.log(games);
    }, 5000);
}
//# sourceMappingURL=logger.js.map