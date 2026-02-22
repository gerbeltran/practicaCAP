using {API_BUSINESS_PARTNER as my} from './external/API_BUSINESS_PARTNER'; 
using { my.practica as db } from '../db/schemma';

@path: 'api' 

service api { 
                @readonly 
                entity BP as projection on my.A_BusinessPartner {
                    BusinessPartner,
                    BusinessPartnerFullName,
                    Language
                }
                
                @odata.draft.enabled: true
                entity A_AddressEmailAddress as projection on db.AddressEmailAddress ; //my.A_AddressEmailAddress; 

              //  @odata.draft.enabled: true
                entity A_AddressPhoneNumber as select from my.A_AddressPhoneNumber {
                    key AddressID,     // Clave requerida
                    key Person,        // Cave requerida
                    key OrdinalNumber, // Clave requerida
                    PhoneNumber,
                    PhoneNumberType       
                }
} 

annotate api.A_AddressEmailAddress with @(
   Common.DraftRoot: { NewAction: 'api.A_AddressEmailAddress' },
    UI.ListReport: {
        EditSupport: {
            $Type: 'UI.EditSupportType',
            Insertable: true,
            Updatable: true,
            Deletable: true
        }
    }
   
  /*   Capabilities: {
        Insertable: true,
        Updatable: true,
        Deletable: true
    },
    
    UI.LineItem: [
        {Value: BusinessPartner},
        {Value: EmailAddress}
    ],
    UI.HeaderInfo: {
        TypeName: 'Email',
        TypeNamePlural: 'Emails',
        Title: {Value: EmailAddress}
    },
    UI.Facets: [
        {$Type: 'UI.ReferenceFacet', Label: 'Main', Target: '@UI.FieldGroup#Main'}
    ],
    UI.FieldGroup #Main: {
        Data: [{Value: EmailAddress}, {Value: BusinessPartner}]
    } */
);