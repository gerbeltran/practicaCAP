using bookshop as my from '../db/schema' ;

service BookStoreService {
    
    entity Authors as projection on my.Authors;
    entity Books_srv as projection on my.Books;
}