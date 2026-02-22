namespace sap.extensions.soap.busers;

service BusinessUsers @(path : '/consumeSOAP') {
    entity BusinessUser {
       key ID : String(12);
        FirstName : String(128);
        LastName : String(128);
        PersonFullName : String(258);
        BusinessPartnerRoleCode : String(6);
        HasUser : Boolean;
    }
}