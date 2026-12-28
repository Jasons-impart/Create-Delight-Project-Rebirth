if (global.hasMod('neapolitan')) {
  ServerEvents.tags('item', (event) => {
    const existingItems = (ids) => ids.filter((id) => global.itemExists(id));
    const strawberries = existingItems([
      'northstar:martian_strawberry',
      'neapolitan:white_strawberries',
    ]);

    event.add('c:foods/strawberry', strawberries);
    event.add('c:fruits/strawberry', strawberries);
    event.add('forge:fruits/strawberry', strawberries);
    event.removeAllTagsFrom(['neapolitan:chocolate_bar']);
  });
}
