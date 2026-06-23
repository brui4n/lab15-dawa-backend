const User = require('./User');
const Category = require('./Category');
const Product = require('./Producto');

// Configurar relaciones
Category.hasMany(Product, { foreignKey: 'CategoryId' });
Product.belongsTo(Category, { foreignKey: 'CategoryId' });

module.exports = {
    User,
    Category,
    Product
};
