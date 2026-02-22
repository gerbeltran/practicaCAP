using ZAPI_BUSINESS_PARTNER from './external/ZAPI_BUSINESS_PARTNER.cds';

service ZAPI_BUSINESS_PARTNERSampleService {
    entity A_AddressEmailAddress as projection on ZAPI_BUSINESS_PARTNER.A_AddressEmailAddress
    {        key AddressID, key Person, key OrdinalNumber, IsDefaultEmailAddress, EmailAddress, SearchEmailAddress, AddressCommunicationRemarkText     }    
;
    @readonly
    entity A_AddressPhoneNumber as projection on ZAPI_BUSINESS_PARTNER.A_AddressPhoneNumber
    {        key AddressID, key Person, key OrdinalNumber, DestinationLocationCountry, IsDefaultPhoneNumber, PhoneNumber, PhoneNumberExtension, InternationalPhoneNumber, PhoneNumberType, AddressCommunicationRemarkText     }    
;
}