import express from "express";
// import { createClient, RedisClientType } from "redis";
import { games } from "./store.js";
import { startLogger } from "./logger.js";
startLogger();
setInterval(() => {
    games.push({
        id: Math.random().toString(),
        whitePlayerName: "Alice",
        blackPlayerName: "Bob",
        moves: []
    });
}, 5000);
//# sourceMappingURL=index.js.map