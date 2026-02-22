const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    const { Libros, autores } = this.entities;

    // --- LÓGICA PARA LIBROS ---

    /**
     * Validación antes de crear o guardar un libro.
     * El evento 'BEFORE' es ideal para reglas de integridad.
     */
    this.before(['CREATE', 'UPDATE'], Libros, (req) => {
        const { stock, price } = req.data;

        // Regla: No se pueden registrar libros con stock negativo
        if (stock < 0) req.error(400, 'EL_STOCK_NEGATIVO', 'El stock no puede ser menor a cero');

        // Regla: Si el precio es mayor a 1000, lanzamos un warning (informativo)
        if (price > 1000) console.warn(`[Business Logic] Libro de alto valor detectado: ${req.data.title}`);
    });

    /**
     * Ejemplo de cálculo dinámico:
     * Si quieres añadir un mensaje al título cada vez que se lee un libro.
     */
    this.after('READ', Libros, (each) => {
        if (each.stock > 100) {
            each.title += ' -- ¡Bestseller disponible!';
        }
    });


    // --- LÓGICA PARA AUTORES ---

    /**
     * Validación para autores usando el evento 'BEFORE'
     */
    this.before(['CREATE', 'UPDATE'], autores, (req) => {
        if (req.data.age < 18) {
            return req.error(400, 'EDAD_MINIMA', 'El autor debe ser mayor de edad para firmar contratos.');
        }
    });

    /**
     * Manejo de errores genérico para el servicio
     */
    this.on('error', (err, req) => {
        console.error('Error detectado en CatalogService:', err.message);
        // Aquí podrías loguear errores en SAP Cloud Logging
    });
});