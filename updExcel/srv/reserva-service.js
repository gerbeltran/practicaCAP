const cds = require('@sap/cds');
const readXlsxFile = require('read-excel-file/node');

module.exports = class AttachmentHandler extends cds.ApplicationService {

    async init() {
        const { Reservas, Clientes, Files } = this.entities;

        this.on('CREATE', Files, async (req, next) => {

            // 1. Validar que el contenido existe
            if (!req.data.content) return;
            const chunks = [];
            // 2. Consumir el contenido de forma segura 
            for await (const chunk of req.data.content) chunks.push(chunk);

            // 3. Crear el Buffer final
            const fullBuffer = Buffer.concat(chunks);

            try {
                // Read data from a file by file path.
                const rows = await readXlsxFile(fullBuffer);

                // --- Paso previo: Creamos un contenedor para los datos limpios ---
                const clientesParaBaseDeDatos = [];
                const reservasParaBaseDeDatos = [];

                // Empezamos en 1 para saltarnos los encabezados (Id_Reserva, Id_inquilino...)
                for (let i = 1; i < rows.length; i++) {
                    const filaActual = rows[i]; // Aquí 'i' es el índice, 'filaActual' es el array de esa fila
                    
                    // Separamos la fila Actual en cada variable
                    const [idRes, idInq, nombre, dni, desde, hasta, depto, personas, monto, seña] = filaActual;
                    
                    // 1. Mapeamos los datos del CLIENTE
                    clientesParaBaseDeDatos.push({
                        ID: idInq,         // Id_inquilino del Excel
                        dni: dni,          // DNI del Excel
                        nombre: nombre     // Nombre_inq del Excel
                    });

                    console.log(clientesParaBaseDeDatos);
                    // 2. Mapeamos los datos de la RESERVA
                    reservasParaBaseDeDatos.push({
                        // Convertimos la fecha de "DD.MM.YYYY" a "YYYY-MM-DD"
                        fechaDesde: desde.split('.').reverse().join( ),
                        fechaHasta: hasta.split('.').reverse().join( ),
                        departamento: depto,
                        cantPersonas: personas,
                        monto: Number(monto), // Aseguramos que sea un número
                        seña: Number(seña),   // Aseguramos que sea un número
                        cliente_ID: idInq    // Vinculamos la reserva al ID del inquilino
                    });
                }
                    //  4. Guardamos en la Base de Datos ---
                // Usamos UPSERT para los clientes para evitar errores de duplicados
                await UPSERT.into(Clientes).entries(clientesParaBaseDeDatos);
                // Insertamos las nuevas reservas
                await INSERT.into(Reservas).entries(reservasParaBaseDeDatos);

                console.log(`🚀 Éxito: Se han mapeado e insertado ${reservasParaBaseDeDatos.length} registros.`);

            } catch (error) {
                console.error('❌ Error durante el mapeo:', error);
                req.error(500, 'Error al procesar el archivo Excel: ' + error.message);
            }


            return next();
        })

        return super.init()

    }

}