const cds = require('@sap/cds');

module.exports = cds.service.impl(async function() {
    //  Conectamos al servicio de Stock
    const stockSrv = await cds.connect.to('StockService');

    // Validaciones antes de crear el pedido
    this.before('CREATE', 'order_srv', async (req) => {
        const { material_ID, cantidad } = req.data;

        // Validamos que el usuario haya enviado un material
        if (!material_ID) return req.error(400, "Debe seleccionar un material.");

        // Consultamos el stock al servicio (product_srv) 
        const product = await stockSrv.run(
            SELECT.one.from('StockService.product_srv')
            .where({ ID: material_ID })
        );

        // Errores
        if (product === null || product === undefined) {
            return req.error(404, `El material con ID ${material_ID} no existe en Almacén.`);
        }

        if (product.stock < cantidad) {
            return req.error(400, `Stock insuficiente para ${product.material}. Disponible: ${product.stock}`);
        }

        console.log(`Validación exitosa: Hay stock para el material ${product.material}`);
    });
});
