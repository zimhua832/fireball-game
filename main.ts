namespace SpriteKind {
    export const Fireball = SpriteKind.create()
    export const Fire = SpriteKind.create()
    export const FireSource = SpriteKind.create()
}
sprites.onCreated(SpriteKind.FireSource, function (sprite) {
    sprite.setPosition(randint(0, scene.screenWidth()), randint(0, scene.screenHeight()))
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    info.stopCountdown()
    if (info.life() > 1) {
        fireProjectile()
    } else {
        game.gameOver(false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.FireSource, function (sprite, otherSprite) {
    info.changeLifeBy(5)
    otherSprite.destroy()
})
function fireProjectile () {
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . 4 4 4 4 4 . . . . . . 
        . . . 4 4 4 5 5 5 d 4 4 4 4 . . 
        . . 4 d 5 d 5 5 5 d d d 4 4 . . 
        . . 4 5 5 1 1 1 d d 5 5 5 4 . . 
        . 4 5 5 5 1 1 1 5 1 1 5 5 4 4 . 
        . 4 d d 1 1 5 5 5 1 1 5 5 d 4 . 
        . 4 5 5 1 1 5 1 1 5 5 d d d 4 . 
        . 2 5 5 5 d 1 1 1 5 1 1 5 5 2 . 
        . 2 d 5 5 d 1 1 1 5 1 1 5 5 2 . 
        . . 2 4 d d 5 5 5 5 d d 5 4 . . 
        . . . 2 2 4 d 5 5 d d 4 4 . . . 
        . . 2 2 2 2 2 4 4 4 2 2 2 . . . 
        . . . 2 2 4 4 4 4 4 4 2 2 . . . 
        . . . . . 2 2 2 2 2 2 . . . . . 
        `, mySprite, 50, 50)
    info.changeScoreBy(1)
    info.changeLifeBy(-1)
}
let fireSource: Sprite = null
let projectile: Sprite = null
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . . . . . . f f f . . . . . . 
    . . . . . . f 4 4 4 f . . . . . 
    . . . . . f 4 4 4 4 4 f . . . . 
    . . . . f 4 4 2 2 4 4 4 f . . . 
    . . . . f 4 4 2 2 2 4 4 4 f . . 
    . . . f 4 4 2 2 2 2 2 4 4 f . . 
    . . . f 4 4 2 2 2 2 2 2 4 4 f . 
    . . . f 4 4 2 2 2 5 5 2 4 4 f . 
    . . f 4 4 4 2 2 2 5 5 5 4 4 4 f 
    . f 4 4 4 2 2 2 5 5 5 5 4 4 4 f 
    f 4 4 2 2 2 2 5 5 5 5 5 5 4 4 f 
    f 4 4 2 2 2 2 5 5 5 5 5 5 4 4 f 
    . f 4 4 4 2 2 5 5 5 5 5 5 4 f . 
    . . f 4 4 4 4 4 4 4 4 4 4 4 f . 
    . . . f 4 4 4 4 4 4 4 4 f f . . 
    . . . . f f f f f f f f . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite, 50, 50)
mySprite.setStayInScreen(true)
info.setScore(0)
info.setLife(15)
info.startCountdown(3)
game.onUpdateInterval(500, function () {
    fireSource = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . 2 2 2 2 2 2 . . 5 . . . . . 
        . . 2 . . . . 2 2 5 . . . . . . 
        . . 2 . . . . 2 2 2 . . . . . . 
        . . 2 2 2 2 2 2 2 2 . . . . . . 
        . . 2 f 2 2 2 2 f 2 . . . . . . 
        . . 2 2 f 2 2 f 2 2 . . . . . . 
        . . 2 2 2 f f 2 2 2 . . . . . . 
        . . 2 2 2 f f 2 2 2 . . . . . . 
        . . 2 2 2 f f 2 2 2 . . . . . . 
        . . 2 2 2 f f 2 2 2 . . . . . . 
        . . 2 2 f 2 2 f 2 2 . . . . . . 
        . . 2 f 2 2 2 2 f 2 . . . . . . 
        . . 2 2 2 2 2 2 2 2 . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.FireSource)
})
