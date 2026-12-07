namespace SpriteKind {
    export const boss = SpriteKind.create()
    export const pacer = SpriteKind.create()
    export const oponent = SpriteKind.create()
    export const sheild = SpriteKind.create()
    export const nothing = SpriteKind.create()
}
controller.player4.onButtonEvent(ControllerButton.Up, ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 1) {
        spiller_4.ay = 0
        spiller_4.vy += -350
        spiller_4.ay = 350
    } else {
        spiller_4.ay = 0
        spiller_4.vy = -200
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.boss, function (sprite, otherSprite) {
    game.splash("game over")
    mySprite.setPosition(32, 0)
    har_poppy = 0
})
controller.player4.onEvent(ControllerEvent.Connected, function () {
    controller.vibrate(100)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 0) {
        mySprite.ay = 0
        mySprite.vy = -200
    } else {
        if (har_poppy == 1) {
            mySprite2.setImage(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                8 8 8 8 8 8 8 8 8 8 2 2 . . . . 
                8 8 8 8 8 8 8 8 8 8 f f . . . . 
                8 8 8 8 8 8 8 8 8 8 2 2 . . . . 
                8 8 8 8 8 8 8 8 8 8 f f . . . . 
                8 8 8 8 8 8 8 8 8 8 2 2 . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `)
            mySprite2.x = mySprite.x
            mySprite2.y = mySprite.y
            mySprite2.ax = 400
        } else if (har_blizzard == 1) {
            bruke_blizzard = 1
            mySprite.startEffect(effects.blizzard)
            bruke_blizzard = 0
        }
    }
})
controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    brukesjold = 1
})
controller.player3.onEvent(ControllerEvent.Disconnected, function () {
    controller.vibrate(100)
})
controller.player4.onEvent(ControllerEvent.Disconnected, function () {
    controller.vibrate(100)
})
sprites.onOverlap(SpriteKind.sheild, SpriteKind.oponent, function (sprite, otherSprite) {
    if (brukesjold == 1) {
        if (the_goat.vx < 0) {
            the_goat.vx += 350
        } else if (the_goat.vx > 0) {
            the_goat.vx += -350
        }
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.player1.moveSprite(mySprite, 200, 0)
    hopp_høde = 1
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile24`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level11`)
    boss_opp = 0
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 1) {
        if (hopp_høde == 1) {
            mySprite.ay = 0
            mySprite.vy += -500
            mySprite.ay = 350
        } else {
            mySprite.ay = 0
            mySprite.vy += -350
            mySprite.ay = 350
        }
    } else {
    	
    }
})
controller.player2.onButtonEvent(ControllerButton.Down, ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 0) {
        spiller2.vy += 200
    }
})
controller.player4.onButtonEvent(ControllerButton.Down, ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 0) {
        spiller_4.vy += 200
    }
})
// --- 8. LAVA OG NIVÅBYTTER ---
scene.onOverlapTile(SpriteKind.Player, assets.tile`hazardLava1`, function (sprite, location) {
    game.splash("game over")
    controller.vibrate(2000)
    mySprite.setPosition(20, 20)
    spiller2.setPosition(35, 20)
    scene.cameraFollowSprite(mySprite)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile9`, function (sprite, location) {
    ay_oh = 1
    spiller_3.setImage(img`
        . . . . c c c c c c . . . . . . 
        . . . c 6 7 7 7 7 6 c . . . . . 
        . . c 7 7 7 7 7 7 7 7 c . . . . 
        . c 6 7 7 7 7 7 7 7 7 6 c . . . 
        . c 7 c 6 6 6 6 c 7 7 7 c . . . 
        . f 7 6 f 6 6 f 6 7 7 7 f . . . 
        . f 7 7 7 7 7 7 7 7 7 7 f . . . 
        . . f 7 7 7 7 6 c 7 7 6 f c . . 
        . . . f c c c c 7 7 6 f 7 7 c . 
        . . c 7 2 7 7 7 6 c f 7 7 7 7 c 
        . c 7 7 2 7 7 c f c 6 7 7 6 c c 
        c 1 1 1 1 7 6 f c c 6 6 6 c . . 
        f 1 1 1 1 1 6 6 c 6 6 6 6 f . . 
        f 6 1 1 1 1 1 6 6 6 6 6 c f . . 
        . f 6 1 1 1 1 1 1 6 6 6 f . . . 
        . . c c c c c c c c c f . . . . 
        `)
    spiller_4.setImage(img`
        . . . . . f f f f f . . . . . . 
        . . . . f e e e e e f . . . . . 
        . . . f d d d d d e e f . . . . 
        . . f f f d d f f d e f f . . . 
        . c d d e e d d d d e d d f . . 
        . c c d d d d c d d e d f f f . 
        . c d c c c c d d d e d f b d f 
        . . c d d d d d d e e f f d d f 
        . . . c d d d d e e f f e f f f 
        . . . . f f f e e f e e e f . . 
        . . . . f e e e e e e e f f f . 
        . . . f e e e e e e f f f e f . 
        . . f f e e e e f f f f f e f . 
        . f b d f e e f b b f f f e f . 
        . f d d f e e f d d b f f f f . 
        . f f f f f f f f f f f f f . . 
        `)
    spiller2.setImage(img`
        . . . . . . . . . . b 5 b . . . 
        . . . . . . . . . b 5 b . . . . 
        . . . . . . . . . b c . . . . . 
        . . . . . . b b b b b b . . . . 
        . . . . . b b 5 5 5 5 5 b . . . 
        . . . . b b 5 d 1 f 5 5 d f . . 
        . . . . b 5 5 1 f f 5 d 4 c . . 
        . . . . b 5 5 d f b d d 4 4 . . 
        b d d d b b d 5 5 5 4 4 4 4 4 b 
        b b d 5 5 5 b 5 5 4 4 4 4 4 b . 
        b d c 5 5 5 5 d 5 5 5 5 5 b . . 
        c d d c d 5 5 b 5 5 5 5 5 5 b . 
        c b d d c c b 5 5 5 5 5 5 5 b . 
        . c d d d d d d 5 5 5 5 5 d b . 
        . . c b d d d d d 5 5 5 b b . . 
        . . . c c c c c c c c b b . . . 
        `)
    mySprite.setImage(assets.image`horsy0`)
    tiles.setCurrentTilemap(tilemap`level 3`)
    spiller_4.ay = 350
    spiller_3.ay = 300
    mySprite.ay = 350
    spiller2.ay = 350
    mySprite.setPosition(20, 0)
    spiller2.setPosition(35, 0)
    game.splash("level 3")
    level = 3
})
controller.player3.onEvent(ControllerEvent.Connected, function () {
    controller.vibrate(100)
})
controller.player2.onButtonEvent(ControllerButton.Up, ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 1) {
        spiller2.ay = 0
        spiller2.vy += -400
        spiller2.ay = 350
    } else {
        spiller2.ay = 0
        spiller2.vy = -200
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile16`, function (sprite, location) {
    boat = 0
    spiller_3.ay = 0
    spiller_4.ay = 0
    if (tatte_level == 4) {
        tiles.setCurrentTilemap(tilemap`map`)
    } else if (tatte_level == 3) {
        tiles.setCurrentTilemap(tilemap`map3`)
    } else if (tatte_level < 2) {
        tiles.setCurrentTilemap(tilemap`map0`)
    }
    ay_oh = 0
    spiller2.setImage(img`
        .....4444.......
        .....4444.......
        .....4444.......
        .....4444.......
        ....444444......
        ....555555......
        ...55555555.....
        ..5555555555....
        ..5555555555....
        ..5555555555....
        ..5555555555....
        ..5555555555....
        ..5555555555....
        ..5555555555....
        ...5dddddd5.....
        ...55555555.....
        ...55555555.....
        ...55555555.....
        ....555555......
        ....555555......
        .....5555.......
        ................
        ................
        ................
        ................
        ................
        `)
    mySprite.setImage(img`
        . . . 8 8 8 8 8 8 8 8 8 8 . . . 
        . . 8 8 8 8 8 8 8 8 8 8 8 8 . . 
        . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . 
        . . 8 8 8 8 8 8 8 8 8 8 8 8 . . 
        . . . 8 8 8 8 8 8 8 8 8 8 . . . 
        `)
    spiller_3.setImage(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . d d . . . . . . . 
        . . . . . . d d d d . . . . . . 
        . . . . . e e e e e e . . . . . 
        . . . . e e e e e e e e . . . . 
        . . . e e e e e e e e e e . . . 
        e e e e e e e e e e e e e e e e 
        . . e e e e e e e e e e e e . . 
        . . e e e e e e e e e e e e . . 
        . . . e e e e e e e e e e . . . 
        . . . . e e e e e e e e . . . . 
        . . . . . e e e e e e . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `)
    spiller_4.setImage(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . 2 2 2 . . . . . . . 
        . . . . . . 2 2 2 . . . . . . . 
        . . . . . 7 7 7 7 7 . . . . . . 
        . . . . 7 7 7 7 7 7 7 . . . . . 
        . . . 7 7 7 7 7 7 7 7 7 . . . . 
        . . . 7 7 7 7 7 7 7 7 7 . . . . 
        . . . 7 7 7 7 7 7 7 7 7 . . . . 
        . . . 7 7 7 7 7 7 7 7 7 . . . . 
        . . . 7 7 7 7 7 7 7 7 7 . . . . 
        . . . . 7 7 7 7 7 7 7 . . . . . 
        . . . . 7 7 7 7 7 7 7 . . . . . 
        . . . . 7 7 7 7 7 7 7 . . . . . 
        . . . . . 7 7 7 7 7 . . . . . . 
        . . . . . 7 7 7 7 7 . . . . . . 
        `)
    tiles.placeOnRandomTile(spiller2, sprites.castle.tilePath5)
    tiles.placeOnRandomTile(mySprite, sprites.castle.tilePath5)
    if (level == 1) {
        if (level_1_tatt == 0) {
            level_1_tatt = 1
            tatte_level += 1
        }
    } else if (level == 2) {
        if (level_2_tatt == 0) {
            level_2_tatt = 1
            tatte_level += 1
        }
    } else if (level == 3) {
        if (level_tre_tatt == 0) {
            level_tre_tatt = 1
            tatte_level += 1
        }
    } else if (level == 4) {
        if (laverl_fire_tatt == 0) {
            laverl_fire_tatt = 1
            tatte_level += 1
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile17`, function (sprite, location) {
    ay_oh = 1
    spiller_3.setImage(img`
        . . . . c c c c c c . . . . . . 
        . . . c 6 7 7 7 7 6 c . . . . . 
        . . c 7 7 7 7 7 7 7 7 c . . . . 
        . c 6 7 7 7 7 7 7 7 7 6 c . . . 
        . c 7 c 6 6 6 6 c 7 7 7 c . . . 
        . f 7 6 f 6 6 f 6 7 7 7 f . . . 
        . f 7 7 7 7 7 7 7 7 7 7 f . . . 
        . . f 7 7 7 7 6 c 7 7 6 f c . . 
        . . . f c c c c 7 7 6 f 7 7 c . 
        . . c 7 2 7 7 7 6 c f 7 7 7 7 c 
        . c 7 7 2 7 7 c f c 6 7 7 6 c c 
        c 1 1 1 1 7 6 f c c 6 6 6 c . . 
        f 1 1 1 1 1 6 6 c 6 6 6 6 f . . 
        f 6 1 1 1 1 1 6 6 6 6 6 c f . . 
        . f 6 1 1 1 1 1 1 6 6 6 f . . . 
        . . c c c c c c c c c f . . . . 
        `)
    spiller_4.setImage(img`
        . . . . . f f f f f . . . . . . 
        . . . . f e e e e e f . . . . . 
        . . . f d d d d d e e f . . . . 
        . . f f f d d f f d e f f . . . 
        . c d d e e d d d d e d d f . . 
        . c c d d d d c d d e d f f f . 
        . c d c c c c d d d e d f b d f 
        . . c d d d d d d e e f f d d f 
        . . . c d d d d e e f f e f f f 
        . . . . f f f e e f e e e f . . 
        . . . . f e e e e e e e f f f . 
        . . . f e e e e e e f f f e f . 
        . . f f e e e e f f f f f e f . 
        . f b d f e e f b b f f f e f . 
        . f d d f e e f d d b f f f f . 
        . f f f f f f f f f f f f f . . 
        `)
    spiller2.setImage(img`
        . . . . . . . . . . b 5 b . . . 
        . . . . . . . . . b 5 b . . . . 
        . . . . . . . . . b c . . . . . 
        . . . . . . b b b b b b . . . . 
        . . . . . b b 5 5 5 5 5 b . . . 
        . . . . b b 5 d 1 f 5 5 d f . . 
        . . . . b 5 5 1 f f 5 d 4 c . . 
        . . . . b 5 5 d f b d d 4 4 . . 
        b d d d b b d 5 5 5 4 4 4 4 4 b 
        b b d 5 5 5 b 5 5 4 4 4 4 4 b . 
        b d c 5 5 5 5 d 5 5 5 5 5 b . . 
        c d d c d 5 5 b 5 5 5 5 5 5 b . 
        c b d d c c b 5 5 5 5 5 5 5 b . 
        . c d d d d d d 5 5 5 5 5 d b . 
        . . c b d d d d d 5 5 5 b b . . 
        . . . c c c c c c c c b b . . . 
        `)
    mySprite.setImage(assets.image`horsy0`)
    tiles.setCurrentTilemap(tilemap`level8`)
    spiller_4.ay = 350
    spiller_3.ay = 300
    mySprite.ay = 350
    spiller2.ay = 350
    mySprite.setPosition(20, 0)
    spiller2.setPosition(35, 0)
    game.splash("level 4")
    level = 4
})
scene.onOverlapTile(SpriteKind.boss, assets.tile`hazardLava1`, function (sprite, location) {
    game.splash("you Win")
    effects.confetti.startScreenEffect(10000)
    sprites.destroy(the_boss, effects.fire, 1000)
    tiles.setCurrentTilemap(tilemap`map5`)
    tiles.placeOnRandomTile(mySprite, sprites.castle.tilePath5)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile8`, function (sprite, location) {
    ay_oh = 1
    game.splash("boss fight")
    tiles.setCurrentTilemap(tilemap`boss level`)
    mySprite.setPosition(24, 0)
    mySprite.setPosition(6, 0)
    spiller2.setPosition(16, 0)
    mySprite.ay = 350
    spiller2.ay = 350
    the_boss = sprites.create(assets.image`boss`, SpriteKind.boss)
    spiller2.setImage(img`
        . . . . . . . . . . b 5 b . . . 
        . . . . . . . . . b 5 b . . . . 
        . . . . . . . . . b c . . . . . 
        . . . . . . b b b b b b . . . . 
        . . . . . b b 5 5 5 5 5 b . . . 
        . . . . b b 5 d 1 f 5 5 d f . . 
        . . . . b 5 5 1 f f 5 d 4 c . . 
        . . . . b 5 5 d f b d d 4 4 . . 
        b d d d b b d 5 5 5 4 4 4 4 4 b 
        b b d 5 5 5 b 5 5 4 4 4 4 4 b . 
        b d c 5 5 5 5 d 5 5 5 5 5 b . . 
        c d d c d 5 5 b 5 5 5 5 5 5 b . 
        c b d d c c b 5 5 5 5 5 5 5 b . 
        . c d d d d d d 5 5 5 5 5 d b . 
        . . c b d d d d d 5 5 5 b b . . 
        . . . c c c c c c c c b b . . . 
        `)
    mySprite.setImage(assets.image`horsy0`)
    the_boss.ay = 300
    boos_bevegelse = 1
})
controller.player2.onEvent(ControllerEvent.Disconnected, function () {
    controller.vibrate(100)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 0) {
        mySprite.vy += 200
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile2`, function (sprite, location) {
    har_poppy = 1
})
controller.player3.onButtonEvent(ControllerButton.Down, ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 0) {
        spiller_3.vy += 200
    }
})
controller.B.onEvent(ControllerButtonEvent.Released, function () {
    controller.player1.moveSprite(mySprite, 100, 0)
    hopp_høde = 0
})
scene.onHitWall(SpriteKind.Projectile, function (sprite, location) {
    mySprite2.setImage(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile10`, function (sprite, location) {
    level = 2
    ay_oh = 1
    game.splash("level 2")
    tiles.setCurrentTilemap(tilemap`level2`)
    boat = 1
    the_goat.setBounceOnWall(true)
    the_goat = sprites.create(assets.image`the goat skin`, SpriteKind.oponent)
    ay_oh = 1
    mySprite.setPosition(20, 20)
    spiller2.setPosition(35, 20)
    mySprite.ay = 350
    tiles.placeOnRandomTile(the_goat, assets.tile`swampTile1`)
    spiller_3.ay = 300
    spiller2.ay = 350
    spiller_4.ay = 350
    spiller_3.setImage(img`
        . . . . . f f f f f . . . . . . 
        . . . . f e e e e e f . . . . . 
        . . . f d d d d d e e f . . . . 
        . . f f f d d f f d e f f . . . 
        . c d d e e d d d d e d d f . . 
        . c c d d d d c d d e d f f f . 
        . c d c c c c d d d e d f b d f 
        . . c d d d d d d e e f f d d f 
        . . . c d d d d e e f f e f f f 
        . . . . f f f e e f e e e f . . 
        . . . . f e e e e e e e f f f . 
        . . . f e e e e e e f f f e f . 
        . . f f e e e e f f f f f e f . 
        . f b d f e e f b b f f f e f . 
        . f d d f e e f d d b f f f f . 
        . f f f f f f f f f f f f f . . 
        `)
    spiller_4.setImage(img`
        . . . . c c c c c c . . . . . . 
        . . . c 6 7 7 7 7 6 c . . . . . 
        . . c 7 7 7 7 7 7 7 7 c . . . . 
        . c 6 7 7 7 7 7 7 7 7 6 c . . . 
        . c 7 c 6 6 6 6 c 7 7 7 c . . . 
        . f 7 6 f 6 6 f 6 7 7 7 f . . . 
        . f 7 7 7 7 7 7 7 7 7 7 f . . . 
        . . f 7 7 7 7 6 c 7 7 6 f c . . 
        . . . f c c c c 7 7 6 f 7 7 c . 
        . . c 7 2 7 7 7 6 c f 7 7 7 7 c 
        . c 7 7 2 7 7 c f c 6 7 7 6 c c 
        c 1 1 1 1 7 6 f c c 6 6 6 c . . 
        f 1 1 1 1 1 6 6 c 6 6 6 6 f . . 
        f 6 1 1 1 1 1 6 6 6 6 6 c f . . 
        . f 6 1 1 1 1 1 1 6 6 6 f . . . 
        . . c c c c c c c c c f . . . . 
        `)
    mySprite.setImage(assets.image`horsy0`)
    spiller2.setImage(img`
        . . . . . . . . . . b 5 b . . . 
        . . . . . . . . . b 5 b . . . . 
        . . . . . . . . . b c . . . . . 
        . . . . . . b b b b b b . . . . 
        . . . . . b b 5 5 5 5 5 b . . . 
        . . . . b b 5 d 1 f 5 5 d f . . 
        . . . . b 5 5 1 f f 5 d 4 c . . 
        . . . . b 5 5 d f b d d 4 4 . . 
        b d d d b b d 5 5 5 4 4 4 4 4 b 
        b b d 5 5 5 b 5 5 4 4 4 4 4 b . 
        b d c 5 5 5 5 d 5 5 5 5 5 b . . 
        c d d c d 5 5 b 5 5 5 5 5 5 b . 
        c b d d c c b 5 5 5 5 5 5 5 b . 
        . c d d d d d d 5 5 5 5 5 d b . 
        . . c b d d d d d 5 5 5 b b . . 
        . . . c c c c c c c c b b . . . 
        `)
})
controller.player2.onEvent(ControllerEvent.Connected, function () {
    controller.vibrate(100)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.oponent, function (sprite, otherSprite) {
    if (bruke_blizzard == 0) {
        if (mySprite.vy > 0) {
            sprites.destroy(the_goat)
        } else {
            game.splash("game over")
            har_poppy = 0
            har_blizzard = 0
            mySprite.setPosition(0, 0)
        }
    } else if (bruke_blizzard == 1) {
        sprites.destroy(the_goat)
    }
})
// --- 7. KOLLISJON MED FIENDER ---
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.oponent, function (sprite, otherSprite) {
    sprites.destroy(the_goat)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile23`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level 1`)
    game.splash("level 1")
    mySprite.setPosition(20, 93)
    mySprite.ay = 350
    spiller2.setPosition(35, 93)
    spiller2.ay = 350
    level = 1
    tatte_level = 0
    scene.cameraFollowSprite(mySprite)
    spiller_3.ay = 300
    spiller_4.ay = 350
    controller.moveSprite(mySprite, 90, 0)
    controller.player2.moveSprite(spiller2, 90, 0)
    level = 1
    ay_oh = 1
    // --- 2. OPPRETT FIGURENE ---
    the_goat = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Enemy)
    mySprite.setImage(assets.image`horsy`)
    spiller2.setImage(img`
        . . . . . . . . . . b 5 b . . . 
        . . . . . . . . . b 5 b . . . . 
        . . . . . . . . . b c . . . . . 
        . . . . . . b b b b b b . . . . 
        . . . . . b b 5 5 5 5 5 b . . . 
        . . . . b b 5 d 1 f 5 5 d f . . 
        . . . . b 5 5 1 f f 5 d 4 c . . 
        . . . . b 5 5 d f b d d 4 4 . . 
        b d d d b b d 5 5 5 4 4 4 4 4 b 
        b b d 5 5 5 b 5 5 4 4 4 4 4 b . 
        b d c 5 5 5 5 d 5 5 5 5 5 b . . 
        c d d c d 5 5 b 5 5 5 5 5 5 b . 
        c b d d c c b 5 5 5 5 5 5 5 b . 
        . c d d d d d d 5 5 5 5 5 d b . 
        . . c b d d d d d 5 5 5 b b . . 
        . . . c c c c c c c c b b . . . 
        `)
    spiller_3.setImage(img`
        . . . . . f f f f f . . . . . . 
        . . . . f e e e e e f . . . . . 
        . . . f d d d d d e e f . . . . 
        . . f f f d d f f d e f f . . . 
        . c d d e e d d d d e d d f . . 
        . c c d d d d c d d e d f f f . 
        . c d c c c c d d d e d f b d f 
        . . c d d d d d d e e f f d d f 
        . . . c d d d d e e f f e f f f 
        . . . . f f f e e f e e e f . . 
        . . . . f e e e e e e e f f f . 
        . . . f e e e e e e f f f e f . 
        . . f f e e e e f f f f f e f . 
        . f b d f e e f b b f f f e f . 
        . f d d f e e f d d b f f f f . 
        . f f f f f f f f f f f f f . . 
        `)
    spiller_4.setImage(img`
        . . . . c c c c c c . . . . . . 
        . . . c 6 7 7 7 7 6 c . . . . . 
        . . c 7 7 7 7 7 7 7 7 c . . . . 
        . c 6 7 7 7 7 7 7 7 7 6 c . . . 
        . c 7 c 6 6 6 6 c 7 7 7 c . . . 
        . f 7 6 f 6 6 f 6 7 7 7 f . . . 
        . f 7 7 7 7 7 7 7 7 7 7 f . . . 
        . . f 7 7 7 7 6 c 7 7 6 f c . . 
        . . . f c c c c 7 7 6 f 7 7 c . 
        . . c 7 2 7 7 7 6 c f 7 7 7 7 c 
        . c 7 7 2 7 7 c f c 6 7 7 6 c c 
        c 1 1 1 1 7 6 f c c 6 6 6 c . . 
        f 1 1 1 1 1 6 6 c 6 6 6 6 f . . 
        f 6 1 1 1 1 1 6 6 6 6 6 c f . . 
        . f 6 1 1 1 1 1 1 6 6 6 f . . . 
        . . c c c c c c c c c f . . . . 
        `)
})
controller.player3.onButtonEvent(ControllerButton.Up, ControllerButtonEvent.Pressed, function () {
    if (ay_oh == 1) {
        spiller_3.ay = 0
        spiller_3.vy += -350
        spiller_3.ay = 300
    } else {
        spiller_3.ay = 0
        spiller_3.vy = -200
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile26`, function (sprite, location) {
    har_blizzard = 1
})
let bevegelse = 0
let goat_bevegelse = 0
let the_boss: Sprite = null
let laverl_fire_tatt = 0
let level_tre_tatt = 0
let level_2_tatt = 0
let level_1_tatt = 0
let boat = 0
let boss_opp = 0
let hopp_høde = 0
let brukesjold = 0
let bruke_blizzard = 0
let har_blizzard = 0
let har_poppy = 0
let spiller2: Sprite = null
let spiller_4: Sprite = null
let spiller_3: Sprite = null
let mySprite: Sprite = null
let the_goat: Sprite = null
let ay_oh = 0
let mySprite2: Sprite = null
let boos_bevegelse = 0
let tatte_level = 0
let level = 0
let mySprite3 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
level = 1
tatte_level = 0
boos_bevegelse = 0
mySprite2 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Projectile)
let antal_spiller = game.askForNumber("", 1)
ay_oh = 1
radio.setGroup(1)
// --- 2. OPPRETT FIGURENE ---
the_goat = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Enemy)
mySprite = sprites.create(assets.image`horsy0`, SpriteKind.Player)
spiller_3 = sprites.create(img`
    . . . . c c c c c c . . . . . . 
    . . . c 6 7 7 7 7 6 c . . . . . 
    . . c 7 7 7 7 7 7 7 7 c . . . . 
    . c 6 7 7 7 7 7 7 7 7 6 c . . . 
    . c 7 c 6 6 6 6 c 7 7 7 c . . . 
    . f 7 6 f 6 6 f 6 7 7 7 f . . . 
    . f 7 7 7 7 7 7 7 7 7 7 f . . . 
    . . f 7 7 7 7 6 c 7 7 6 f c . . 
    . . . f c c c c 7 7 6 f 7 7 c . 
    . . c 7 2 7 7 7 6 c f 7 7 7 7 c 
    . c 7 7 2 7 7 c f c 6 7 7 6 c c 
    c 1 1 1 1 7 6 f c c 6 6 6 c . . 
    f 1 1 1 1 1 6 6 c 6 6 6 6 f . . 
    f 6 1 1 1 1 1 6 6 6 6 6 c f . . 
    . f 6 1 1 1 1 1 1 6 6 6 f . . . 
    . . c c c c c c c c c f . . . . 
    `, SpriteKind.Player)
spiller_4 = sprites.create(img`
    . . . . . f f f f f . . . . . . 
    . . . . f e e e e e f . . . . . 
    . . . f d d d d d e e f . . . . 
    . . f f f d d f f d e f f . . . 
    . c d d e e d d d d e d d f . . 
    . c c d d d d c d d e d f f f . 
    . c d c c c c d d d e d f b d f 
    . . c d d d d d d e e f f d d f 
    . . . c d d d d e e f f e f f f 
    . . . . f f f e e f e e e f . . 
    . . . . f e e e e e e e f f f . 
    . . . f e e e e e e f f f e f . 
    . . f f e e e e f f f f f e f . 
    . f b d f e e f b b f f f e f . 
    . f d d f e e f d d b f f f f . 
    . f f f f f f f f f f f f f . . 
    `, SpriteKind.Player)
spiller2 = sprites.create(img`
    . . . . . . . . . . b 5 b . . . 
    . . . . . . . . . b 5 b . . . . 
    . . . . . . . . . b c . . . . . 
    . . . . . . b b b b b b . . . . 
    . . . . . b b 5 5 5 5 5 b . . . 
    . . . . b b 5 d 1 f 5 5 d f . . 
    . . . . b 5 5 1 f f 5 d 4 c . . 
    . . . . b 5 5 d f b d d 4 4 . . 
    b d d d b b d 5 5 5 4 4 4 4 4 b 
    b b d 5 5 5 b 5 5 4 4 4 4 4 b . 
    b d c 5 5 5 5 d 5 5 5 5 5 b . . 
    c d d c d 5 5 b 5 5 5 5 5 5 b . 
    c b d d c c b 5 5 5 5 5 5 5 b . 
    . c d d d d d d 5 5 5 5 5 d b . 
    . . c b d d d d d 5 5 5 b b . . 
    . . . c c c c c c c c b b . . . 
    `, SpriteKind.Player)
tiles.setCurrentTilemap(tilemap`level 1`)
game.splash("level 1")
mySprite.setPosition(20, 93)
mySprite.ay = 350
spiller2.setPosition(35, 93)
spiller2.ay = 350
scene.cameraFollowSprite(mySprite)
spiller_3.ay = 300
spiller_4.ay = 350
controller.moveSprite(mySprite, 90, 0)
controller.player3.moveSprite(spiller_3, 90, 0)
controller.player4.moveSprite(spiller_4, 100, 0)
controller.player2.moveSprite(spiller2, 90, 0)
game.onUpdate(function () {
    if (Math.abs(mySprite.y - spiller2.y) > 150) {
        spiller2.y = mySprite.y
    }
})
game.onUpdate(function () {
    if (Math.abs(mySprite.x - spiller2.x) > 150) {
        spiller2.x = mySprite.x
    }
})
game.onUpdate(function () {
    if (Math.abs(mySprite.y - spiller_3.y) > 150) {
        spiller_3.y = mySprite.y
    }
})
game.onUpdate(function () {
    if (Math.abs(mySprite.x - spiller_3.x) > 165) {
        spiller_3.x = mySprite.x
    }
})
game.onUpdate(function () {
    if (Math.abs(mySprite.x - spiller_4.x) > 150) {
        spiller_3.x = mySprite.x
    }
})
game.onUpdate(function () {
    if (Math.abs(mySprite.y - spiller_4.y) > 150) {
        spiller_4.y = mySprite.y
    }
})
// --- 6. PARTIKKELEFFEKT ---
game.onUpdate(function () {
    if (controller.right.isPressed()) {
        if (ay_oh == 1) {
            mySprite.startEffect(effects.coolRadial, 100)
            mySprite.setImage(assets.image`horsy0`)
        }
    }
})
forever(function () {
    if (brukesjold == 1) {
        mySprite3 = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.sheild)
        mySprite3.setImage(img`
            .......9999999999999999.......
            ......999999999999999999......
            .....99999999999999999999.....
            ....9999999999999999999999....
            ...999999999999999999999999...
            ..999999999........999999999..
            .999999999..........999999999.
            999999999............999999999
            99999999..............99999999
            9999999................9999999
            999999..................999999
            99999....................99999
            99999....................99999
            99999....................99999
            99999....................99999
            99999....................99999
            99999....................99999
            99999....................99999
            99999....................99999
            999999..................999999
            9999999................9999999
            99999999..............99999999
            999999999............99999999.
            .999999999..........99999999..
            ..999999999........99999999...
            ...99999999999999999999999....
            ....999999999999999999999.....
            .....9999999999999999999......
            ......99999999999999999.......
            .......999999999999999........
            `)
        mySprite3.y = spiller2.y
        mySprite3.x = spiller2.x
        pause(5000)
        mySprite3.setImage(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `)
        brukesjold = 0
    } else {
        mySprite3 = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.nothing)
    }
    mySprite3.setImage(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `)
    mySprite3.y = spiller2.y
    mySprite3.x = spiller2.x
    brukesjold = 0
    for (let index = 0; index < 100000000; index++) {
        for (let index = 0; index < 4; index++) {
            music.play(music.tonePlayable(311, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
            pause(100)
        }
        music.play(music.tonePlayable(330, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(100)
        music.play(music.tonePlayable(311, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(50)
        music.play(music.tonePlayable(311, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(100)
        for (let index = 0; index < 3; index++) {
            music.play(music.tonePlayable(311, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
            pause(100)
        }
        for (let index = 0; index < 2; index++) {
            music.play(music.tonePlayable(311, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
            pause(50)
        }
        music.play(music.tonePlayable(466, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        for (let index = 0; index < 2; index++) {
            music.play(music.tonePlayable(311, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
            pause(50)
        }
        music.play(music.tonePlayable(494, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(50)
        for (let index = 0; index < 2; index++) {
            music.play(music.tonePlayable(311, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
            pause(50)
        }
        music.play(music.tonePlayable(554, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(50)
        music.play(music.tonePlayable(587, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(50)
        music.play(music.tonePlayable(622, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(50)
        music.play(music.tonePlayable(494, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(50)
        music.play(music.tonePlayable(587, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(50)
        music.play(music.tonePlayable(466, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        pause(50)
        music.play(music.tonePlayable(294, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
    }
})
forever(function () {
    if (antal_spiller == 1) {
        sprites.destroy(spiller2)
        sprites.destroy(spiller_3)
        sprites.destroy(spiller_4)
    } else if (antal_spiller == 2) {
        sprites.destroy(spiller_3)
        sprites.destroy(spiller_4)
    } else if (antal_spiller == 3) {
        sprites.destroy(spiller_4)
    }
})
forever(function () {
    if (boat == 1) {
        goat_bevegelse = randint(0, 2)
        if (goat_bevegelse == 0) {
            the_goat.vx += -350
        } else if (goat_bevegelse == 1) {
            the_goat.vx += 350
        } else if (goat_bevegelse == 2) {
            the_goat.vy += 300
        }
    }
})
forever(function () {
	
})
forever(function () {
	
})
forever(function () {
    if (boos_bevegelse == 1) {
        bevegelse = randint(0, 2)
        if (bevegelse == 0) {
            if (boss_opp == 1) {
                the_boss.vy += -350
            }
        } else if (bevegelse == 1) {
            the_boss.vx += 1000
        } else {
            the_boss.vx += -1000
        }
    }
    pause(200)
})
