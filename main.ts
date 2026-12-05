controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.y += -16
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.x += -16
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.x += 16
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.y += 16
})
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . 1 1 1 
    . . . . . . . . . . . 1 1 1 1 1 
    . . . . . . . . . 1 1 1 1 1 1 1 
    . . . . . . . 1 1 1 1 1 1 1 1 . 
    . . . . . 1 1 1 1 1 1 1 1 1 1 . 
    . . . . 1 1 1 1 1 1 1 1 1 1 . . 
    . . . . . 1 1 1 1 1 1 1 1 1 . . 
    . . . . . . 1 1 1 1 1 1 1 . . . 
    . . . . . 1 1 1 1 1 1 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 1 . . . . 
    . . . . 1 1 1 1 . 1 1 1 . . . . 
    . . . . 1 1 1 . . . 1 . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
tiles.setCurrentTilemap(tilemap`level3`)
tiles.placeOnRandomTile(mySprite, assets.tile`myTile7`)
