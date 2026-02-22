const cds = require('@sap/cds');

module.exports = async (srv) => 
{        
    // Using CDS API      
    const ZAPI_BUSINESS_PARTNER = await cds.connect.to("ZAPI_BUSINESS_PARTNER"); 
      srv.on('READ', 'A_AddressEmailAddress', async req => ZAPI_BUSINESS_PARTNER.run(req.query)); 
      srv.on('READ', 'A_AddressPhoneNumber', async req => ZAPI_BUSINESS_PARTNER.run(req.query));
      srv.on('CREATE', 'A_AddressEmailAddress', async req => ZAPI_BUSINESS_PARTNER.run(req.query)); 
}