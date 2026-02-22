namespace bookshop;

entity Books {
 key id: Integer;
     title: String;
     stock: Integer;
     price: Decimal(9, 2);
     autor : Association to Authors;
}

entity Authors {
    key id    : Integer;
        name  : String;
        books : Association to many Books
                    on books.autor = $self;
}
