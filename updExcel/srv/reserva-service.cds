using { my.alquileres as my } from '../db/schema';

service ReservaService {
    @odata.draft.enabled
    entity Clientes as projection on my.Clientes;

    @odata.draft.enabled
    entity Reservas as projection on my.Reservas;

    @odata.draft.enabled
     entity Files as projection on my.Files;

}

