import ProductModel from "../models/product.model.js";

export const getProducts = async (req, res) => {

    try {

        let {
            limit = 10,
            page = 1,
            query,
            sort
        } = req.query;

        const filter = {};

        if (query) {
            filter.category = query;
        }

        const options = {
            page,
            limit,
            lean: true
        };

        if (sort) {
            options.sort = {
                price: sort === "asc" ? 1 : -1
            };
        }

        const result = await ProductModel.paginate(filter, options);

        res.json({
            status: "success",
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: null,
            nextLink: null
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getProductById = async (req, res) => {

    const product = await ProductModel.findById(req.params.pid);

    res.json(product);
};

export const createProduct = async (req, res) => {

    const newProduct = await ProductModel.create(req.body);

    res.json(newProduct);
};

export const updateProduct = async (req, res) => {

    await ProductModel.findByIdAndUpdate(
        req.params.pid,
        req.body
    );

    res.json({ message: "Producto actualizado" });
};

export const deleteProduct = async (req, res) => {

    await ProductModel.findByIdAndDelete(req.params.pid);

    res.json({ message: "Producto eliminado" });
};