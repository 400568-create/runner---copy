namespace SpriteKind {
    export const End = SpriteKind.create()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level5`)
    if (true) {
        tiles.placeOnRandomTile(mySprite, assets.tile`myTile10`)
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.isHittingTile(CollisionDirection.Bottom)) {
        mySprite.vy += -75
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`hazardLava1`, function (sprite, location) {
    if (true) {
        game.gameOver(false)
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`myAnim`,
    100,
    true
    )
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.End, function (sprite, otherSprite) {
	
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile11`, function (sprite, location) {
    if (true) {
        game.gameOver(true)
    }
})
let Moving = false
let pixelsToMeters = 0
let mySprite: Sprite = null
mySprite = sprites.create(assets.image`forestMonkey0`, SpriteKind.Player)
animation.runImageAnimation(
mySprite,
assets.animation`myAnim1`,
200,
true
)
controller.moveSprite(mySprite, 100, 0)
let gravity = 9.45 * pixelsToMeters
tiles.setCurrentTilemap(tilemap`level0`)
scene.cameraFollowSprite(mySprite)
scene.setBackgroundImage(assets.image`forest2`)
scene.cameraFollowSprite(mySprite)
mySprite.setVelocity(0, 150)
mySprite.ay = 150
tiles.placeOnRandomTile(mySprite, assets.tile`myTile0`)
game.onUpdate(function () {
    Moving = controller.left.isPressed() || (controller.up.isPressed() || false)
    if (!(Moving)) {
        animation.stopAnimation(animation.AnimationTypes.All, mySprite)
    }
})
game.onUpdate(function () {
    if (mySprite.tileKindAt(TileDirection.Center, assets.tile`myTile4`)) {
        if (controller.A.isPressed()) {
            mySprite.ay = -50
        } else {
            if (controller.down.isPressed()) {
                mySprite.ay = 50
            } else {
                mySprite.vy = 0
                mySprite.ay = 0
            }
        }
    } else {
        mySprite.ay = 150
    }
})
game.onUpdateInterval(500, function () {
	
})
game.onUpdateInterval(100, function () {
	
})
