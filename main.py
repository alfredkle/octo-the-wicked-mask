# --- 1. DEFINER ALLE FIGURER OG VARIABLER FØRST ---
mySprite: Sprite = None
spiller2: Sprite = None
the_goat: Sprite = None
the_boss: Sprite = None

ay_oh = 1
har_poppy = 0
bevegelse = 0

radio.set_group(1)

# --- 2. OPPRETT FIGURENE ---
the_goat = sprites.create(img("""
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
"""), SpriteKind.enemy)

mySprite = sprites.create(img("""
    . . . . . . f f f f . . . . . .
    . . . . f f 1 1 1 1 f f . . . .
    . . . f 1 1 1 1 1 1 1 1 f . . .
    . . . f 1 1 f 1 1 f 1 1 f . . .
    . . . f 1 1 1 1 1 1 1 1 f . . .
    . . . . f 1 1 1 1 1 1 f . . . .
    . . . . . f f f f f f . . . . .
    . . . . f 8 8 8 8 8 8 f . . . .
    . . . f 8 8 8 8 8 8 8 8 f . . .
    . . . . . f 8 8 8 8 f . . . . .
    . . . . . f 8 . . 8 f . . . . .
    . . . . . f f . . f f . . . . .
"""), SpriteKind.player)

spiller2 = sprites.create(img("""
    . . . . . 2 2 2 2 2 2 . . . . .
    . . . . 2 2 2 2 2 2 2 2 . . . .
    . . . . f f f f f f f f . . . .
    . . . f 5 5 f 5 5 f 5 5 f . . .
    . . . f 5 5 5 5 5 5 5 5 f . . .
    . . . . f 5 5 5 5 5 5 f . . . .
    . . . . . f f f f f f . . . . .
    . . . . f 2 2 2 2 2 2 f . . . .
    . . . f 2 2 2 2 2 2 2 2 f . . .
    . . . . . f 2 2 2 2 f . . . . .
    . . . . . f 2 . . 2 f . . . . .
    . . . . . f f . . f f . . . . .
"""), SpriteKind.player)

# --- 3. OPPSTART (LEVEL 1) ---
scene.set_background_color(9)
game.splash("level 1")
mySprite.set_position(20, 93)
mySprite.ay = 350
spiller2.set_position(35, 93)
spiller2.ay = 350
scene.camera_follow_sprite(mySprite)
controller.move_sprite(mySprite, 100, 0)

# --- 4. KNAPPER FOR SPILLER 1 ---
def on_up_pressed():
    if ay_oh == 1:
        mySprite.ay = 0
        mySprite.vy += -200
        mySprite.ay = 350
    else:
        mySprite.ay = 0
        mySprite.vy = -200
controller.up.on_event(ControllerButtonEvent.PRESSED, on_up_pressed)

def on_down_pressed():
    if ay_oh == 0:
        mySprite.vy = 200
controller.down.on_event(ControllerButtonEvent.PRESSED, on_down_pressed)

def on_a_pressed():
    if har_poppy == 1:
        mySprite.start_effect(effects.fire, 1000)
        if mySprite.is_hitting_tile(CollisionDirection.RIGHT):
            sprites.destroy(the_goat)
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

# --- 5. TRÅDLØS KONTROLLER FOR SPILLER 2 ---
def on_received_string(receivedString):
    if receivedString == "VENSTRE":
        spiller2.vx = -100
        if ay_oh == 1:
            spiller2.start_effect(effects.cool_radial, 100)
    elif receivedString == "HOYRE":
        spiller2.vx = 100
    elif receivedString == "STOPP":
        spiller2.vx = 0
    elif receivedString == "HOPP":
        if ay_oh == 1:
            spiller2.ay = 0
            spiller2.vy += -200
            spiller2.ay = 350
        else:
            spiller2.ay = 0
            spiller2.vy = -200
radio.on_received_string(on_received_string)

# --- 6. PARTIKKELEFFEKT ---
def on_on_update():
    if controller.left.is_pressed():
        if ay_oh == 1:
            mySprite.start_effect(effects.cool_radial, 100)
game.on_update(on_on_update)

# --- 7. KOLLISJON MED FIENDER ---
def on_on_overlap(sprite, otherSprite):
    if sprite.vy >= 0:
        sprites.destroy(otherSprite)
    else:
        sprites.destroy(otherSprite)
        sprite.set_position(20, 93)
sprites.on_overlap(SpriteKind.player, SpriteKind.enemy, on_on_overlap)

# --- 8. LAVA OG NIVÅBYTTER ---
def on_overlap_lava(sprite, location):
    game.splash("game over")
    controller.vibrate(2000)
    mySprite.set_position(20, 20)
    spiller2.set_position(35, 20)
scene.on_overlap_tile(SpriteKind.player, sprites.dungeon.hazard_lava0, on_overlap_lava)

def on_overlap_lvl2(sprite, location):
    global ay_oh
    ay_oh = 1
    game.splash("level 2")
    mySprite.set_position(20, 20)
    spiller2.set_position(35, 20)
scene.on_overlap_tile(SpriteKind.player, sprites.dungeon.chest_closed, on_overlap_lvl2)

def on_overlap_lvl3(sprite, location):
    global ay_oh
    ay_oh = 1
    mySprite.ay = 350
    spiller2.ay = 350
    game.splash("level 3")
    mySprite.set_position(20, 93)
    spiller2.set_position(35, 93)
scene.on_overlap_tile(SpriteKind.player, sprites.dungeon.chest_open, on_overlap_lvl3)

def on_overlap_lvl4(sprite, location):
    global ay_oh
    ay_oh = 1
    mySprite.ay = 350
    spiller2.ay = 350
    mySprite.set_position(20, 0)
    spiller2.set_position(35, 0)
    game.splash("level 4")
scene.on_overlap_tile(SpriteKind.player, sprites.dungeon.door_open_north, on_overlap_lvl4)

def on_overlap_boss(sprite, location):
    global the_boss, ay_oh, bevegelse
    ay_oh = 1
    game.splash("boss fight")
    mySprite.set_position(6, 0)
    spiller2.set_position(16, 0)
    mySprite.ay = 350
    spiller2.ay = 350
    the_boss = sprites.create(img("""
        . . 2 2 2 2 2 2 2 2 2 2 2 2 . .
        . 2 2 5 5 2 2 2 2 2 2 5 5 2 2 .
        2 2 2 5 5 2 2 2 2 2 2 5 5 2 2 2
        2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
        2 2 2 f f f f f f f f f f 2 2 2
        2 2 2 f 1 1 f 1 1 f 1 1 f 2 2 2
        . 2 2 2 2 2 2 2 2 2 2 2 2 2 2 .
        . . 2 2 2 2 2 2 2 2 2 2 2 2 . .
    """), SpriteKind.projectile)
    the_boss.ay = 300
    bevegelse = randint(0, 1)
    if bevegelse == 0:
        mySprite.vx += 300
        spiller2.vx += 300
    else:
        mySprite.vx += -300
        spiller2.vx += -300
scene.on_overlap_tile(SpriteKind.player, sprites.dungeon.door_locked_north, on_overlap_boss)
