# schéma de la table dons

```
{
  $jsonSchema: {
    required: [
      'donneur',
      'produit',
      'quantité',
      'réception'
    ],
    properties: {
      donneur: {
        bsonType: 'string'
      },
      produit: {
        bsonType: 'object',
        required: [
          'nom',
          'catégorie'
        ],
        properties: {
          nom: {
            bsonType: 'string'
          },
          'catégorie': {
            bsonType: 'string'
          }
        }
      },
      'quantité': {
        bsonType: 'int'
      },
      'réception': {
        bsonType: 'date'
      }
    }
  }
}
```