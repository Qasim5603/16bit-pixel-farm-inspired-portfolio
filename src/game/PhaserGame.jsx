import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

function PhaserGame() {
  const gameRef = useRef(null)

  useEffect(() => {
    const config = {
      type: Phaser.AUTO,
      width: window.innerWidth,
      height: window.innerHeight,
      parent: gameRef.current,

      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
      },

      physics: {
        default: 'arcade',
        arcade: { gravity: { y: 0 }, debug: false }
      },

      scene: {
        preload() {
          this.load.image('bg', '/assets/bg.png')

          // ✅ ADDED ASSETS (correct place: preload)
          this.load.image('windmill', '/assets/windmill.png')
          this.load.image('wheat', '/assets/wheat field.png')
          this.load.image('cow', '/assets/cow.png')

          this.load.spritesheet('up', '/assets/up.png', { frameWidth: 256, frameHeight: 256 })
          this.load.spritesheet('down', '/assets/down.png', { frameWidth: 256, frameHeight: 256 })
          this.load.spritesheet('right', '/assets/right.png', { frameWidth: 256, frameHeight: 256 })
        },

        create() {
          this.bg = this.add.image(0, 0, 'bg')
            .setOrigin(0, 0)
            .setDisplaySize(this.scale.width, this.scale.height)

          this.scale.on('resize', (gameSize) => {
            const { width, height } = gameSize
            this.bg.setDisplaySize(width, height)
          })

          // ✅ ADDED WORLD OBJECTS (after background)
          this.add.image(1150, 300, 'windmill').setScale(0.3)
          this.add.image(205, 340, 'wheat').setScale(0.3)
          this.add.image(200, 600, 'cow').setScale(0.3)

          this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers('up', { start: 0, end: 24 }),
            frameRate: 10,
            repeat: -1
          })

          this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers('down', { start: 0, end: 24 }),
            frameRate: 10,
            repeat: -1
          })

          this.anims.create({
            key: 'walk-right',
            frames: this.anims.generateFrameNumbers('right', { start: 0, end: 24 }),
            frameRate: 10,
            repeat: -1
          })

          this.player = this.physics.add.sprite(688, 600, 'down')
          this.player.setScale(0.3)
          this.player.play('walk-down')

          // ✅ WORLD BOUNDS + COLLISION
          this.physics.world.setBounds(0, 0, this.scale.width, this.scale.height)
          this.player.setCollideWorldBounds(true)

          this.cursors = this.input.keyboard.createCursorKeys()
        },

        update() {
          const speed = 160
          this.player.setVelocity(0)

          if (this.cursors.up.isDown) {
            this.player.setVelocityY(-speed)
            this.player.play('walk-up', true)
          } else if (this.cursors.down.isDown) {
            this.player.setVelocityY(speed)
            this.player.play('walk-down', true)
          } else if (this.cursors.left.isDown) {
            this.player.setVelocityX(-speed)
            this.player.play('walk-right', true)
            this.player.setFlipX(true)
          } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(speed)
            this.player.play('walk-right', true)
            this.player.setFlipX(false)
          } else {
            this.player.stop()
            this.player.setFrame(0)
          }
        }
      }
    }

    const game = new Phaser.Game(config)
    return () => game.destroy(true)
  }, [])

  return <div ref={gameRef} />
}

export default PhaserGame