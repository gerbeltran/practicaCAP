using {my.company as my} from '../db/schema';
using { StockService as stock } from './stock-service';

service SalesService {
    @odata.draft.enabled
    entity order_srv as projection on my.Orders;

// Agrego acá el servicio de sde producto para que el Matchcode lea los productos desde este mismo servicio
    @readonly
    entity product_vh as projection on stock.product_srv;
}
// 1. ASIGNAMOS LABELS A LOS CAMPOS (Esto le da nombre a los inputs)
annotate my.Orders with {
    documento @title: 'Número de Pedido';
    material  @title: 'Material (ID)' @Common.ValueList : {
        $Type : 'Common.ValueListType',
        CollectionPath : 'product_vh', // Entidad de donde salen los datos
        Label : 'Seleccionar Material',
        Parameters : [
            {
                $Type : 'Common.ValueListParameterInOut',
                LocalDataProperty : material_ID, // Campo en Orders
                ValueListProperty : 'ID'        // Campo en product_srv
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'material' // Columna que se verá en la lista
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'descripcion' // Otra columna para ayudar al usuario
            }
        ]
    };
    cantidad  @title: 'Cantidad a Solicitar';
};

// Anotaciones para que Fiori muestre la tabla y el formulario
annotate SalesService.order_srv with @(
    UI.LineItem : [
        { Value: documento },
        { Value: material_ID, Label: 'ID Material' },
        { Value: cantidad }
    ],
    UI.FieldGroup #Detalles : {
        Data : [
            { Value: documento },
            { Value: material_ID },
            { Value: cantidad }
        ]
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'FacetDetalles',
            Label : 'Información del Pedido',
            Target: '@UI.FieldGroup#Detalles'
        }
    ]
);