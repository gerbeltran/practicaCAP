namespace my.company;

entity Orders {
    key ID : Integer;
    descripcion : String;
    fechaEntrega : Date;
    estado : String enum { abierto; cerrado; cancelado };
    cantidad : Integer;
}