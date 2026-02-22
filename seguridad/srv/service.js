module.exports = (srv) => {
    
    // Lógica para la hora
    srv.on('getTime', () => {
        return `Hora actual: ${new Date().toLocaleTimeString()}`;
    });

    // Lógica para la fecha
    srv.on('getDate', () => {
        const fecha = new Date().toLocaleDateString('es-ES', {
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric'
        });
        return `Hoy es: ${fecha}`;
    });
}