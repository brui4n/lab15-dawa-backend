const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'secret_key_por_defecto';

exports.verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    
    // Authorization header typically comes as "Bearer <token>"
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Acceso denegado: Token no proporcionado',
            data: null
        });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({
            success: false,
            message: 'Token inválido o expirado',
            data: null
        });
    }
};

exports.isAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'ADMIN') {
        return res.status(403).json({
            success: false,
            message: 'Acceso denegado: Se requiere rol de administrador',
            data: null
        });
    }
    next();
};
