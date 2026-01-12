// Code Practice: Making a Scene
// Name: William (Liam) McCabe
// Date: 1/12/2026

"use strict"

let config = {
    type: Phaser.AUTO, 
    scene: [ MainMenu, Play ] //order matters, not including StatsOverlay
}
let game = new Phaser.Game(config)