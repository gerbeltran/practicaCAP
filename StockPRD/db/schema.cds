using { cuid } from '@sap/cds/common';

namespace my.company;

//Entidad de Productos - Equipo de Almacén
entity Products :cuid {
    material: String;
    descripcion: String;
    stock : Integer; 
}


//Entidad de Pedidos de Ventas

entity Orders: cuid  {
    documento: String;
    material: Association to Products;
    cantidad: Integer;
}