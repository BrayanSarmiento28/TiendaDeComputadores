const sql = require('mssql');

const config = {
    user: 'sa',
    password: 'admin1234',
    server: 'localhost',
    database: 'TiendaNueva',
    port: 1433,
    options: {
        trustServerCertificate: true
    }
};

const pool = new sql.ConnectionPool(config);

module.exports = pool;