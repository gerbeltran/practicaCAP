const cds = require('@sap/cds');

// ESTO DEBE APARECER EN LA TERMINAL APENAS ARRANCAS
console.log('!!! LOGICA CARGADA DESDE EL ARCHIVO JS !!!')

module.exports = class SchedulerService extends cds.ApplicationService {
    init() {
        
        this.on('triggerBackgroundProcess', async (req) => {
            const { taskName } = req.data;

            console.log('====================================');
            console.log('   SIMULACIÓN DE JOB SCHEDULER      ');
            console.log('====================================');
            console.log('Ejecutando tarea:', taskName);
            console.log('Fecha y Hora:', new Date().toISOString());
            
            return `Éxito: La tarea [${taskName}] fue recibida por el servidor.`;
        });

        return super.init();
    }
}