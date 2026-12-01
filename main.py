class ActionKind(Enum):
    Walking = 0
    Idle = 1
    Jumping = 2

def on_a_pressed():
    if mySprite.is_hitting_tile(CollisionDirection.BOTTOM):
        mySprite.vy += -100
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

def on_left_pressed():
    animation.run_image_animation(mySprite,
        assets.animation("""
            myAnim
            """),
        100,
        True)
controller.left.on_event(ControllerButtonEvent.PRESSED, on_left_pressed)

def on_left_released():
    pass
controller.left.on_event(ControllerButtonEvent.RELEASED, on_left_released)

Moving = False
pixelsToMeters = 0
mySprite: Sprite = None
mySprite = sprites.create(assets.image("""
        forestMonkey0
        """),
    SpriteKind.player)
animation.run_image_animation(mySprite,
    assets.animation("""
        myAnim1
        """),
    200,
    True)
controller.move_sprite(mySprite, 100, 0)
gravity = 9.45 * pixelsToMeters
tiles.set_current_tilemap(tilemap("""
    level
    """))
scene.camera_follow_sprite(mySprite)
scene.set_background_image(assets.image("""
    forest2
    """))
scene.camera_follow_sprite(mySprite)
mySprite.set_velocity(0, 50)
mySprite.ay = 150

def on_on_update():
    global Moving
    Moving = controller.left.is_pressed() or (controller.up.is_pressed() or False)
    if not (Moving):
        animation.stop_animation(animation.AnimationTypes.ALL, mySprite)
game.on_update(on_on_update)

def on_update_interval():
    pass
game.on_update_interval(100, on_update_interval)
