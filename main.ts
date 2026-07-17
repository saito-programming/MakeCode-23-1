input.onButtonPressed(Button.A, function () {
    プレイヤー.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    プレイヤー.change(LedSpriteProperty.X, 1)
})
let プレイヤー: game.LedSprite = null
プレイヤー = game.createSprite(2, 2)
basic.forever(function () {
	
})
