// No Man's Delight tags an item it does not register (see missing_tag_references.txt).
// Minecraft drops any tag with a dead entry, and every tag that includes that tag:
// one bad item here empties c:foods/soup and with it the whole c:foods tag.
// KubeJS edits the raw tag entries before Minecraft validates them, so removing the
// dead id here lets both tags load again.
ServerEvents.tags('item', event => {
  event.remove('c:foods/soup', 'no_mans_delight:stuffed_venison')
})
