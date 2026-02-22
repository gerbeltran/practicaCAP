module.exports = (srv) => {
    const { Orders } = srv.entities;

    // Validamos antes de crear (CREATE) un pedido
    srv.before('CREATE', 'Orders', (req) => {
        const order = req.data;
        const today = new Date().toISOString().split('T')[0];

        // 1. Validación de Fecha
        if (order.fechaEntrega < today) {
            req.error(400, `La fecha de entrega ${order.fechaEntrega} no puede ser menor a hoy.`, 'fechaEntrega');
        }

        // 2. Validación de Cantidad
        if (order.cantidad <= 0) {
            req.error(400, 'La cantidad debe ser mayor a cero.', 'cantidad');
        }

        // 3. Validación de Estado (Lógica adicional)
        if (order.estado === 'cerrado') {
            req.error(403, 'No puedes crear un pedido directamente como "cerrado".');
        }
    });
};