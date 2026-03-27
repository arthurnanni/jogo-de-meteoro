input.onButtonPressed(Button.A, function () {
    Player.move(-1)
})
input.onButtonPressed(Button.AB, function () {
    Score = 0
    Game_over = 0
})
input.onButtonPressed(Button.B, function () {
    Player.move(1)
})
let Score2 = 0
let Meteoro: game.LedSprite = null
let Game_over = 0
let Score = 0
let Player: game.LedSprite = null
Player = game.createSprite(2, 3)
music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.LoopingInBackground)
basic.forever(function () {
    if (Score == 50) {
        Game_over = 1
        music.stopMelody(MelodyStopOptions.All)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Punchline), music.PlaybackMode.LoopingInBackground)
        basic.showString("You win")
    }
})
basic.forever(function () {
    if (Game_over == 0) {
        Meteoro = game.createSprite(randint(0, 4), 0)
        basic.pause(200)
        Meteoro.change(LedSpriteProperty.Y, 1)
        basic.pause(200)
        Meteoro.change(LedSpriteProperty.Y, 1)
        basic.pause(200)
        Meteoro.change(LedSpriteProperty.Y, 1)
        basic.pause(200)
        Meteoro.change(LedSpriteProperty.Y, 1)
        if (Meteoro.isTouchingEdge()) {
            Score2 += 1
            Score += 1
            Meteoro.delete()
        }
    } else {
        basic.showString("" + (Score))
    }
})
basic.forever(function () {
    if (Meteoro.isTouching(Player)) {
        Game_over = 1
    }
})
