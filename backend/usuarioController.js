const { loginUsuario } = require('./usuarioModel');

const login = async (req, res) => {
    const { nombre, contrasena } = req.body;

    const usuario = await loginUsuario(nombre, contrasena);

    if (usuario) {
        res.json({ ok: true, usuario });
    } else {
        res.json({ ok: false });
    }
};

module.exports = { login };