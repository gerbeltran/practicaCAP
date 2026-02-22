namespace my.bookshop;

entity Books {
  key ID    : Integer;
      title : String @mandatory;
      stock : Integer;
      author: Association to Authors; //@assert.target ;
}


entity Authors {
key ID : Integer;
fullname: String @assert.format: '^[A-Za-z.\s_-]+$'; // sólo mayúsculas y minúsculas sin caracteres raros ni acentos
age: Integer @assert.range: [ 0, 99 ]; // Edad entre 0-99;
Books: Association to many Books on Books.author = $self;

}

entity BookAuthor { 
  book : Association to Books;
  author : Association to Authors;
}
annotate BookAuthor with @assert.unique.authors: [ book, author ];