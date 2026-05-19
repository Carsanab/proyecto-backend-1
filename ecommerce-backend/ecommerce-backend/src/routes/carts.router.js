import { Router } from "express";

import {
    createCart,
    getCartById,
    addProductToCart,
    deleteProductFromCart,
    emptyCart
} from "../controllers/carts.controller.js";

const router = Router();

router.post("/", createCart);

router.get("/:cid", getCartById);

router.post("/:cid/products/:pid", addProductToCart);

router.delete("/:cid/products/:pid", deleteProductFromCart);

router.delete("/:cid", emptyCart);

export default router;