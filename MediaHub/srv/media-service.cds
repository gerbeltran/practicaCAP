using {my.media as my} from '../db/schema';

service MediaService {
  entity Customers as projection on my.Customers {
    *,
    // Lo definimos como String porque le pasaremos una URL (un texto)
    // y no los bytes directamente. Esto evita el error de "Expected stream"
    virtual null as dniStream    : String, 
    virtual null as dniMediaType : String
};

    entity Files     as projection on my.Files;
}

// 1. CONFIGURACIÓN DE LA ENTIDAD CUSTOMERS (TABLA Y CABECERA)
 annotate MediaService.Customers with @(
    UI.HeaderInfo          : {
        TypeName      : 'Cliente',
        TypeNamePlural: 'Clientes',
        Title         : {Value: name},
        Description   : {Value: email},
        // Ruta correcta: asociación/propiedad
        //ImageUrl       : { $value: 'documentImage/content' }
        // Ruta de navegación estándar OData V4
        ImageUrl      : dniStream
    },
    UI.LineItem            : [
        // Añadimos la miniatura también en la lista
        {

            //Value : documentImage.content,
            Value         : dniStream,
            @UI.IsImageURL: true,
            Label         : 'Foto DNI'
        },
        {Value: name},
        {Value: email}
    ],
    UI.Facets              : [{
        $Type : 'UI.ReferenceFacet',
        Label : 'Datos Generales',
        Target: '@UI.FieldGroup#Detalles'
    }],
    UI.FieldGroup #Detalles: {Data: [
        {Value: name},
        {Value: email},
        {Value: documentImage_ID}
    ]}
); 


// 2. AYUDA DE BÚSQUEDA (Value Help) PARA CUSTOMERS
annotate MediaService.Customers with {
    documentImage @(Common.ValueList: {
        $Type         : 'Common.ValueListType',
        CollectionPath: 'Files',
        Parameters    : [
            {
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: documentImage_ID,
                ValueListProperty: 'ID'
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'fileName'
            }
        ]
    })
};

// 3. CONFIGURACIÓN DE FILES (MEDIA STREAM)
/* annotate MediaService.Files with @(
    Core.HasStream    : true,
    Common.SemanticKey: [fileName]
) {
    // Marcamos 'content' como una URL de imagen para que Fiori la pinte
    content  @Core.MediaType: mediaType  @UI.IsImageURL: true;
}; */

// Asegúrate de que Files esté así para que el "Grifo" esté abierto:
annotate MediaService.Files with @(Core.HasStream: true) {
    content @Core.MediaType: mediaType;
};
