const express = require('express');
const cors = require('cors');

const { login } = require('./usuarioController');
const productoController = require('./productoController');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/login', login);

app.get('/productos', productoController.getProductos);
app.post('/productos', productoController.postProducto);
app.put('/productos/:id', productoController.putProducto);
app.delete('/productos/:id', productoController.deleteProducto);

app.get('/', (req, res) => {
    res.send('Servidor funcionando 🚀');
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});