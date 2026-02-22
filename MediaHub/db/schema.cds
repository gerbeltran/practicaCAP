namespace my.media;

using { cuid, managed } from '@sap/cds/common';

@odata.draft.enabled
entity Customers : cuid, managed {
    name          : String;
    email         : String;
    // Asociación: Un cliente tiene un documento de identidad
    documentImage : Association to Files; 
}

entity Files : cuid, managed {
    fileName  : String;
    
    @Core.MediaType: mediaType
    content   : LargeBinary; // Aquí se almacena el flujo de bytes (la imagen)
    
    @Core.IsMediaType: true
    mediaType : String;     // Almacena el tipo (ej: image/png)
    
    size      : Integer;    // Almacena el tamaño para control
}