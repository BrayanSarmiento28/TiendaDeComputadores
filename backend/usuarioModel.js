const pool = require('./db');

const loginUsuario = async (nombre, contrasena) => {
    try {
        await pool.connect();

        const result = await pool.request()
            .input('nombre', nombre)
            .input('contrasena', contrasena)
            .query(`
                SELECT * FROM Usuarios
                WHERE nombre = @nombre AND contrasena = @contrasena
            `);

        console.log("BD:", result.recordset);

        return result.recordset[0];

    } catch (error) {
        console.log("ERROR:", error);
    }
};

module.exports = { loginUsuario };