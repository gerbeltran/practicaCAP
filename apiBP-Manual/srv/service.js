/* const cds = require('@sap/cds');

const constants = require('./Constants.json');

module.exports = cds.service.impl(async function () {

    const service = await cds.connect.to('API_BUSINESS_PARTNER');

    this.on('READ', 'BP', async req => {

        return await service.send({

            query: req.query,

            headers: {

                'APIKey': constants.APIKey

            }

        });

    });    

    this.on(['CREATE', 'UPDATE', 'READ'], 'A_AddressEmailAddress', async req => {

        return await service.send({

            query: req.query,

            headers: {

                'APIKey': constants.APIKey

            }

        });

    });


    this.on('READ', 'A_AddressPhoneNumber', async req => {

        return await service.send({

            query: req.query,

            headers: {

                'APIKey': constants.APIKey

            }

        });

    });

});  */

const cds = require('@sap/cds');
const constants = require('./Constants.json');

module.exports = cds.service.impl(async function () {
    // Conectamos al sistema externo definido en package.json
    const externalService = await cds.connect.to('API_BUSINESS_PARTNER');

    // Lista de entidades que vamos a delegar
    const externalEntities = ['BP', 'A_AddressPhoneNumber'];

    // Handler genérico para lectura
    this.on('READ', externalEntities, async (req) => {
        console.log('>> Delegando READ a API externa');
        return await externalService.run(req.query); 
        // Nota: Si usas destinos en BTP, el APIKey se configura en el Destination Service, 
        // no es necesario pasar headers a mano aquí.
    });

/*     // Handler para escritura (CREATE, UPDATE, DELETE)
    this.on(['CREATE', 'UPDATE', 'DELETE'], 'A_AddressEmailAddress', async (req) => {
        console.log('>> Delegando Escritura a API externa');
        try {
            return await externalService.run(req.query);
        } catch (error) {
            req.error(500, `Error en S/4HANA: ${error.message}`);
        }
    }); */
});