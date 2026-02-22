
using my.bookshop as db from '../db/schema';
using {  } from '../app/services';

annotate db.Books with @(
  UI.LineItem: [
    { Value: ID,     Label: 'ID' },
    { Value: title,  Label: 'Título' },
    { Value: stock,  Label: 'Stock' },
    { Value: author.fullname, Label: 'Autor' },
  
// Esto hace que "Autor" sea navegable
/*     {
      $Type: 'UI.DataFieldWithNavigationPath',
      Value: author.fullname,
      Label: 'Autor',
      NavigationPath: author
    } */

  ],
  UI.SelectionFields: [ title, author_ID ]
);


annotate CatalogService.Libros with {
  author @assert.target;
};

