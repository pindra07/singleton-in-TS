import express from "express";
// import { createClient, RedisClientType } from "redis";
import { GameManager } from "./store.js";
import { startLogger } from "./logger.js";

startLogger()

setInterval(() => {
   GameManager.getInstance().addGame(Math.random().toString()) 
}, 5000)


