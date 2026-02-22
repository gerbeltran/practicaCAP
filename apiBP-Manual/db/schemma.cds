namespace my.practica;

using { cuid, managed } from '@sap/cds/common';

// Definimos la entidad de Emails local
entity AddressEmailAddress : cuid, managed {
    BusinessPartner : String(10);
    AddressID       : String(10);
    Person          : String(10);
    OrdinalNumber   : String(3);
    EmailAddress    : String(255);
}

// Definimos la entidad de Teléfonos local
entity AddressPhoneNumber : cuid, managed {
    BusinessPartner : String(10);
    AddressID       : String(10);
    Person          : String(10);
    OrdinalNumber   : String(3);
    PhoneNumber     : String(30);
    PhoneNumberType : String(10);
}