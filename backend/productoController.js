const modelo = require('./productoModel');

const getProductos = async (req, res) => {
    const productos = await modelo.obtenerProductos();
    res.json(productos);
};

const postProducto = async (req, res) => {
    await modelo.agregarProducto(req.body);
    res.json({ ok: true });
};

const deleteProducto = async (req, res) => {
    await modelo.eliminarProducto(req.params.id);
    res.json({ ok: true });
};

const putProducto = async (req, res) => {
    await modelo.actualizarProducto(req.params.id, req.body);
    res.json({ ok: true });
};

module.exports = {
    getProductos,
    postProducto,
    deleteProducto,
    putProducto
};