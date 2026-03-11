class Juego extends Phaser.Scene {

    constructor(){
        super("Juego");
    }

    create(){

        // Fondo negro explícito
        this.cameras.main.setBackgroundColor("#000000");

        // ==================== FONDO DE VICTORIA (oculto hasta ganar) ====================
        this.fondoGanar = this.add.image(
            this.scale.width / 2,
            this.scale.height / 2,
            "fondo-ganar"
        );
        this.fondoGanar.setDisplaySize(this.scale.width, this.scale.height);
        this.fondoGanar.setVisible(false);   // se activa solo al ganar
        this.fondoGanar.setDepth(-1);        // siempre detrás de todo

        // ==================== TEXTO OCULTO "FELICIDADES" ====================
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2,
            "FELICIDADES",
            {
                fontSize: "50px",
                color: "#ffff00",
                fontStyle: "bold"
            }
        ).setOrigin(0.5).setDepth(0);

        // ==================== VARIABLES DE PUNTOS ====================
        this.puntos = 0;

        // ==================== TEXTO DE PUNTOS MEJORADO ====================
        this.textoPuntos = this.add.text(
            20, 20,
            "Puntos: 0",
            {
                fontSize: "28px",
                color: "#ffffff",
                backgroundColor: "#00000088",   // fondo semi-transparente
                padding: { x: 15, y: 8 },
                fontStyle: "bold"
            }
        ).setDepth(10);

        // ==================== GRUPO DE IMÁGENES ====================
        this.cubierta = this.add.group();

        this.imagenesJuego = ["reze", "denji", "makima"];
        let tamaño = 100;
        let columnas = Math.floor(this.scale.width / tamaño);
        let filas = Math.floor(this.scale.height / tamaño);
        let offsetX = (this.scale.width - (columnas * tamaño)) / 2;
        let offsetY = (this.scale.height - (filas * tamaño)) / 2;

      // ==================== PARTÍCULAS DE BOMBA (explosión) ====================
        // Creamos una textura dinámica de bomba (sin archivo extra)
        const graphics = this.make.graphics();
        graphics.fillStyle(0xff8800, 1);     // naranja explosivo
        graphics.fillCircle(5, 5, 5);
        graphics.generateTexture("particleBomba", 10, 10);

        // ✅ NUEVA FORMA (Phaser 3.90+)
        this.emitterBomba = this.add.particles(0, 0, "particleBomba", {
            speed: { min: 120, max: 280 },
            angle: { min: 0, max: 360 },
            scale: { start: 1.2, end: 0 },
            alpha: { start: 1, end: 0 },
            lifespan: 700,
            blendMode: Phaser.BlendModes.ADD,
            frequency: -1,           // modo manual (solo explode)
            quantity: 1
        });

        // ==================== CREAR CUADRÍCULA ====================
        for (let x = 0; x < columnas; x++){
            for (let y = 0; y < filas; y++){

                let key = Phaser.Utils.Array.GetRandom(this.imagenesJuego);
                let posX = offsetX + x * tamaño + tamaño / 2;
                let posY = offsetY + y * tamaño + tamaño / 2;

                let img = this.add.image(posX, posY, key);
                img.setDisplaySize(tamaño, tamaño);
                img.setInteractive();
                this.cubierta.add(img);

                // ==================== CLICK ====================
                img.on("pointerdown", () => {

                    // puntos
                    if (key === "reze") this.puntos += 1;
                    if (key === "denji") this.puntos += 2;
                    if (key === "makima") this.puntos += 3;

                    this.textoPuntos.setText("Puntos: " + this.puntos);

                    // ==================== PARTÍCULAS DE BOMBA ====================
                    this.emitterBomba.explode(28, img.x, img.y);   // ¡explosión!

                    // animación desaparecer
                    this.tweens.add({
                        targets: img,
                        scale: 0,
                        duration: 180,
                        onComplete: () => {
                            img.destroy();

                            // ==================== VICTORIA ====================
                            if (this.cubierta.countActive(true) === 0){
                                this.fondoGanar.setVisible(true);   // ← aparece el fondo bonito

                                this.add.text(
                                    this.scale.width / 2,
                                    120,
                                    "ERES UN GANADOR",
                                    {
                                        fontSize: "48px",
                                        color: "#ffff00",
                                        fontStyle: "bold",
                                        shadow: { offsetX: 3, offsetY: 3, color: "#000", blur: 8, fill: true }
                                    }
                                ).setOrigin(0.5).setDepth(20);
                            }
                        }
                    });
                });
            }
        }

        // ==================== BOTÓN REINICIAR MEJORADO ====================
        this.botonReiniciar = this.add.text(
            this.scale.width - 140,
            20,
            "Reiniciar",
            {
                fontSize: "26px",
                color: "#ffffff",
                backgroundColor: "#00000088",
                padding: { x: 20, y: 10 },
                fontStyle: "bold"
            }
        ).setOrigin(0.5).setDepth(10);

        this.botonReiniciar.setInteractive();

        this.botonReiniciar.on("pointerdown", () => {
            this.scene.restart();
        });

        // Efecto hover (igual que el botón JUGAR)
        this.botonReiniciar.on("pointerover", () => {
            this.botonReiniciar.setStyle({ color: "#ffff00" });
        });
        this.botonReiniciar.on("pointerout", () => {
            this.botonReiniciar.setStyle({ color: "#ffffff" });
        });
    }
}