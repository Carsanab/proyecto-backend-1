import CartModel from "../models/cart.model.js";

export const createCart = async (req, res) => {

    const cart = await CartModel.create({
        products: []
    });

    res.json(cart);
};

export const getCartById = async (req, res) => {

    const cart = await CartModel.findById(req.params.cid)
        .populate("products.product");

    res.json(cart);
};

export const addProductToCart = async (req, res) => {

    const { cid, pid } = req.params;

    const cart = await CartModel.findById(cid);

    const productExists = cart.products.find(
        p => p.product.toString() === pid
    );

    if (productExists) {

        productExists.quantity += 1;

    } else {

        cart.products.push({
            product: pid,
            quantity: 1
        });
    }

    await cart.save();

    res.json(cart);
};

export const deleteProductFromCart = async (req, res) => {

    const { cid, pid } = req.params;

    const cart = await CartModel.findById(cid);

    cart.products = cart.products.filter(
        p => p.product.toString() !== pid
    );

    await cart.save();

    res.json(cart);
};

export const emptyCart = async (req, res) => {

    const cart = await CartModel.findById(req.params.cid);

    cart.products = [];

    await cart.save();

    res.json(cart);
};