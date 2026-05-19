import express from "express";
import { engine } from "express-handlebars";
import http from "http";
import { Server } from "socket.io";

import { connectDB } from "./config/db.js";

import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";

const app = express();

const server = http.createServer(app);

const io = new Server(server);

connectDB();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(express.static("src/public"));

app.engine("handlebars", engine());

app.set("view engine", "handlebars");

app.set("views", "./src/views");

app.use("/api/products", productsRouter);

app.use("/api/carts", cartsRouter);

io.on("connection", socket => {
    console.log("Cliente conectado");
});

server.listen(8080, () => {
    console.log("Servidor ejecutándose en puerto 8080");
});