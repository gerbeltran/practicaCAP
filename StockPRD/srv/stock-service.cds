using { my.company as my } from '../db/schema';

extend my.Products with {
    sucursalID: String;
    prioridad: String;
};

service StockService @(requires: 'authenticated-user') {    
    entity product_srv @(restrict: [ { 
        grant: '*',  // Permite todo: READ, CREATE, UPDATE, DELETE
        to: 'admin'  // Solo al rol 'admin'
        }]) as projection on my.Products {
        * ,
        sucursalID,
        prioridad,
    };
}

annotate StockService.product_srv with @(
    UI.Identification: [{Value: material}],
    // Esto hace que las columnas aparezcan en el Matchcode
    UI.SelectionFields: [ material ],
    UI.LineItem: [
        {Value: material},
        {Value: descripcion},
        {Value: stock}
    ]
);