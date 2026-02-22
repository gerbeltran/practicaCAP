const cds = require('@sap/cds');
const cdsSwagger = require('cds-swagger-ui-express');

// El evento 'bootstrap' ocurre cuando el servidor está arrancando pero antes de servir las rutas
cds.on('bootstrap', app => {
    app.use(cdsSwagger({
        "basePath": "/swagger", // La URL donde verás el Swagger
        "diagram": true        // Lo pongo en true por si quieres ver el diagrama de entidades
    }));
});

module.exports = cds.server;