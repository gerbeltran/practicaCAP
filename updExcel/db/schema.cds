namespace my.alquileres;

using { cuid, managed } from '@sap/cds/common';

entity Clientes : managed {
    key ID     : Integer; // Usamos el ID del excel (Id_inquilino)
    dni        : Integer;
    nombre     : String(100);
    reservas   : Association to many Reservas on reservas.cliente = $self;
}

entity Reservas : cuid, managed {
    fechaDesde   : Date;
    fechaHasta   : Date;
    departamento : String(10);
    cantPersonas : Integer;
    monto        : Decimal(15, 2);
    seña         : Decimal(15, 2);
    cliente      : Association to Clientes;
}

entity Files : cuid {

filename : String(260);
filetype : String @Core.IsMediaType;
content  : LargeBinary @Core.MediaType: filetype
                       @Core.AcceptableMediaTypes : ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
                       @Core.ContentDisposition.Filename: filename;


}