// test-db.js
require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Producto'); // Asegúrate de que este sea el nombre correcto de tu modelo

async function testDatabase() {
    try {
        // 1. Probar la conexión
        await sequelize.authenticate();
        console.log('✅ Conexión a la base de datos establecida correctamente.');

        // 2. Insertar un producto de prueba
        const nuevoProducto = await Product.create({
            nombre: 'Producto de Prueba',
            precio: 150.50,
            descripcion: 'Este es un producto insertado desde el script de prueba para validar la conexión.'
        });

        console.log('✅ Producto insertado con éxito:');
        console.log(nuevoProducto.toJSON());

    } catch (error) {
        console.error('❌ Error al interactuar con la base de datos:', error);
    } finally {
        // 3. Cerrar la conexión para que el script termine correctamente
        await sequelize.close();
        console.log('Conexión cerrada.');
    }
}

testDatabase();
