using { my.company as my } from '../db/Orders';
@title : 'Un título de prueba para Swagger'
// Anotación de Core para la descripción general
@Core.Description: 'Servicio de Gestión de Pedidos con Validaciones'
service OrderService {
    // Anotación para que en Swagger este campo tenga una descripción clara
    @Capabilities.InsertRestrictions: {Description: 'Crea un nuevo pedido validando fecha y cantidad'}
    @Capabilities.ReadRestrictions: {Description: 'Lista todos los pedidos registrados'}
    @Capabilities.DeleteRestrictions: { Deletable: true }
    entity Orders as projection on my.Orders;
}