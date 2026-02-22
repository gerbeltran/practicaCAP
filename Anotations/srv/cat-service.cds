using my.bookshop as my from '../db/schema';

service CatalogService {
    @odata.draft.enabled 
    entity Libros as projection on my.Books ;

    @odata.draft.enabled 
    entity autores as select from my.Authors { ID, fullname , age } ;
};
