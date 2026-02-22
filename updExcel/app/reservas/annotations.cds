using ReservaService as service from '../../srv/reserva-service';
annotate service.Files with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'filename',
                Value : filename,
            },
            {
                $Type : 'UI.DataField',
                Label : 'filetype',
                Value : filetype,
            },
            {
                $Type : 'UI.DataField',
                Label : 'content',
                Value : content,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'filename',
            Value : filename,
        },
        {
            $Type : 'UI.DataField',
            Label : 'filetype',
            Value : filetype,
        },
        {
            $Type : 'UI.DataField',
            Label : 'content',
            Value : content,
        },
    ],
);

