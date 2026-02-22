const cds = require('@sap/cds')

module.exports = class BookstoreService extends cds.ApplicationService {

    init() {
        const { Books, Authors } = this.entities;

    
        this.on('READ', 'Books', async (req) => {

            console.log("Se ha solicitado la lectura de libros");

        });
        return super.init(); // ¡Importante! Llama a la inicialización de la clase base.
    }


}