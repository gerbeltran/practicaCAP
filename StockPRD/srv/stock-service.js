const cds = require('@sap/cds');
module.exports = cds.service.impl(async function () {

    //Evento que avisa que alguien está haciendo un GET a productos_srv
    this.on('READ', 'product_srv', async (req, next) => {
        
        // Si no hay filtros, no hacemos nada y seguimos
        if (req.query.SELECT && req.query.SELECT.where) {

            // Creamos la referencia para modificar 
            let modifyQuery = req.query.SELECT.where;

            // --- PROCESO PARA SUCURSAL ---
            // Buscamos si el usuario filtró por 'sucursalID'
            let idxSuc = modifyQuery.findIndex(item => item.ref && item.ref[0] === 'sucursalID');
            if (idxSuc !== -1) {
                // Capturamos el valor (2 posiciones después del nombre del campo)
                let valSuc = modifyQuery[idxSuc + 2].val;
                console.log(`>>> LOG: Sucursal detectada: ${valSuc}`);

                // Borramos el campo, el operador y el valor del array
                modifyQuery.splice(idxSuc, 3);

                // Limpiamos el conector 'and' si quedó sobrando
                if (modifyQuery[idxSuc] === 'and') modifyQuery.splice(idxSuc, 1);
                else if (idxSuc > 0 && modifyQuery[idxSuc - 1] === 'and') modifyQuery.splice(idxSuc - 1, 1);
            }

            // --- PROCESO PARA PRIORIDAD ---
            // Buscamos si el usuario filtró por 'prioridad'
            let idxPrio = modifyQuery.findIndex(item => item.ref && item.ref[0] === 'prioridad');
            if (idxPrio !== -1) {
                let valPrio = modifyQuery[idxPrio + 2].val;
                console.log(`>>> LOG: Prioridad detectada: ${valPrio}`);

                modifyQuery.splice(idxPrio, 3);

                if (modifyQuery[idxPrio] === 'and') modifyQuery.splice(idxPrio, 1);
                else if (idxPrio > 0 && modifyQuery[idxPrio - 1] === 'and') modifyQuery.splice(idxPrio - 1, 1);
            }

            // Si después de limpiar todo el filtro quedó vacío, eliminamos la propiedad where
            if (modifyQuery.length === 0) delete req.query.SELECT.where;
        }
        return next();
    });

});