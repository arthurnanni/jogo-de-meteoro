def on_button_pressed_a():
    Player.move(-1)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_ab():
    global Game_over, Score
    Game_over = 0
    Score = 0
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_button_pressed_b():
    Player.move(1)
input.on_button_pressed(Button.B, on_button_pressed_b)

Meteoro: game.LedSprite = None
Score = 0
Game_over = 0
Player: game.LedSprite = None
Player = game.create_sprite(2, 3)

def on_forever():
    global Meteoro, Score
    if Game_over == 0:
        Meteoro = game.create_sprite(randint(0, 4), 0)
        basic.pause(200)
        Meteoro.change(LedSpriteProperty.Y, 1)
        basic.pause(200)
        Meteoro.change(LedSpriteProperty.Y, 1)
        basic.pause(200)
        Meteoro.change(LedSpriteProperty.Y, 1)
        basic.pause(200)
        Meteoro.change(LedSpriteProperty.Y, 1)
        if Meteoro.is_touching_edge():
            Score += 1
            Meteoro.delete()
    else:
        basic.show_string("" + str((Score)))
basic.forever(on_forever)

def on_forever2():
    global Game_over
    if Meteoro.is_touching(Player):
        Game_over = 1
basic.forever(on_forever2)
