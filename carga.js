class Carga extends Phaser.Scene {

    constructor(){
        super("Carga");
    }

    preload(){

        // fondo de carga (igual que antes)
        this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2,
            this.scale.width,
            this.scale.height,
            0x222222
        );

        let texto = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 50,
            "Cargando 0%",
            { fontSize: "30px", color: "#ffffff" }
        ).setOrigin(0.5);

        let barraFondo = this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2,
            400,
            30,
            0x555555
        );

        let barra = this.add.rectangle(
            this.scale.width / 2 - 200,
            this.scale.height / 2,
            0,
            30,
            0xffff00
        ).setOrigin(0, 0.5);

        // === ARCHIVOS A CARGAR ===
        this.load.image("reze", "reze.jpg");
        this.load.image("denji", "denji.jpg");
        this.load.image("makima", "makima.jpg");

        // ←←← NUEVO: imagen de fondo que aparece al ganar
        this.load.image("fondo-ganar", "fondo-ganar.jpg");

        // progreso de carga (igual)
        this.load.on("progress", (valor) => {
            let porcentaje = parseInt(valor * 100);
            texto.setText("Cargando " + porcentaje + "%");
            barra.width = 400 * valor;
        });
    }

    create(){
        this.time.delayedCall(1500, () => {
            this.scene.start("Inicio");
        });
    }
}