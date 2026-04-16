const pool = require('./db');

const obtenerProductos = async () => {
    await pool.connect();
    const result = await pool.request().query("SELECT * FROM Productos");
    return result.recordset;
};

const agregarProducto = async (producto) => {
    await pool.connect();
    await pool.request()
        .input('nombre', producto.nombre_producto)
        .input('precio', producto.precio)
        .input('stock', producto.stock)
        .query(`
            INSERT INTO Productos (nombre_producto, precio, stock)
            VALUES (@nombre, @precio, @stock)
        `);
};

const eliminarProducto = async (id) => {
    await pool.connect();
    await pool.request()
        .input('id', id)
        .query("DELETE FROM Productos WHERE id_producto = @id");
};

const actualizarProducto = async (id, producto) => {
    await pool.connect();
    await pool.request()
        .input('id', id)
        .input('nombre', producto.nombre_producto)
        .input('precio', producto.precio)
        .input('stock', producto.stock)
        .query(`
            UPDATE Productos 
            SET nombre_producto = @nombre, precio = @precio, stock = @stock
            WHERE id_producto = @id
        `);
};

module.exports = {
    obtenerProductos,
    agregarProducto,
    eliminarProducto,
    actualizarProducto
};