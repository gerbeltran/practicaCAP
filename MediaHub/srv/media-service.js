const cds = require('@sap/cds');
const { Readable } = require('stream'); // Importamos esta utilidad de Node.js

/*module.exports = class MediaService extends cds.ApplicationService {
    init() {
        const { Customers, Files } = this.entities;

        // Handler antes de crear el registro
        this.before('CREATE', Files, (req) => {
            // CAP extrae el Content-Type del header HTTP y lo pone en req.data.mediaType
            // Nosotros capturamos el tamaño manualmente del header para guardarlo
            if (req.headers['content-length']) {
                req.data.size = parseInt(req.headers['content-length']);
            }

            // Si el cliente no envía un nombre, le asignamos uno genérico
            if (!req.data.fileName) {
                req.data.fileName = `upload-${Date.now()}`;
            }

            console.log(`✅ MediaHub: Procesando subida de ${req.data.fileName} (${req.data.mediaType})`);
        });

        // 1. Cuando se lee la lista de clientes, asignamos el MediaType
        this.after('READ', 'Customers', (data) => {
            const each = Array.isArray(data) ? data : [data];
            for (const customer of each) {
                if (customer.documentImage_ID) {
                    customer.dniStream = `/odata/v4/media/Customers(${customer.ID})/dniStream`;
                    customer.dniMediaType = 'image/jpeg';
                }
            }
        });
        // 2. Manejador específico para cuando Fiori pide el stream directamente
        // 2. EL ARREGLO: Entregamos el Stream puro, no el objeto
        this.on('READ', 'Customers/dniStream', async (req) => {
            const id = req.params[0].ID || req.params[0]
            const customer = await SELECT.one.from(Customers).where({ ID: id })

            if (customer?.documentImage_ID) {
                // Buscamos el registro en Files
                const file = await SELECT.one.from(Files, customer.documentImage_ID).columns('content')

                if (file && file.content) {
                    // IMPORTANTE: Convertimos el Buffer de SQLite en un Stream.Readable
                    return {
                    value: Readable.from(file.content)
                };
                }
            }
            return null
        })
        return super.init();
    }
} */

module.exports = cds.service.impl(async function() {
    this.after('READ', 'Customers', (data) => {
        const each = Array.isArray(data) ? data : [data];
        for (const customer of each) {
            if (customer.documentImage_ID) {
                // APUNTAMOS DIRECTAMENTE AL SERVICIO DE ARCHIVOS
                // CAP ya tiene un manejador nativo para esto que NO falla
                customer.dniStream = `/odata/v4/media/Files(${customer.documentImage_ID})/content`;
                customer.dniMediaType = 'image/jpeg'; 
            }
        }
    });
});