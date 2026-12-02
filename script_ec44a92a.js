/// Generado por salida.py: puertas automaticas, acciones y trafico.
const CFG = {"doors": ["puerta_principal", "puerta_a", "puerta_b", "puerta_1", "puerta_2", "puerta_3", "puerta_4", "puerta_5", "puerta_6", "puerta_7", "puerta_8", "puerta_9", "puerta_10", "puerta_11", "puerta_12", "puerta_13", "puerta_14"], "actions": [{"area": "cafe_casa", "label": "para servirte un café", "reply": ["Café recién hecho. ¡A trabajar!", "La cafetera necesita agua...", "Un cortadito para el equipo."]}, {"area": "regalo", "label": "para abrir un regalo", "reply": ["Te salió un día libre (de mentiritas).", "¡Un pan con chumpe virtual!", "Carbón... revisa tus tickets pendientes.", "Un tamal y chocolate caliente."]}, {"area": "monumento", "label": "para saber sobre el monumento", "reply": ["Monumento al Divino Salvador del Mundo, símbolo de San Salvador y de El Salvador."]}, {"area": "lapida", "label": "para dejar una flor", "reply": ["Dejaste una flor en la lapida.", "Un minuto de silencio...", "Descanse en paz (el pendiente de HW)."]}, {"area": "colchon", "label": "para echar una siesta", "reply": ["Zzz... cinco minutos mas.", "Siesta activada en el cuarto 2.", "Este colchon ha visto muchos turnos largos."]}, {"area": "basurero", "label": "para revisar el basurero", "reply": ["Mejor no... huele terrible.", "Alguien tiene que sacar la basura.", "Las moscas te miran feo."]}, {"area": "alien_verde", "label": "para hablar con el alien", "reply": ["Bip bup... ¿aquí venden pupusas?", "Llévame con tu supervisor.", "Venimos en paz y con tickets abiertos.", "¡Zorp! Tu planeta tiene buen café."]}, {"area": "alien_morado", "label": "para saludar", "reply": ["Glip glop, terrícola.", "Mi nave no arranca. ¿Probaste apagar y encender?", "En mi planeta no hay lunes."]}, {"area": "nave", "label": "para subir a la luz de la nave", "reply": ["La luz te hace cosquillas... pero no despegas.", "ACCESO DENEGADO: se requiere traje espacial.", "3, 2, 1... era broma."]}], "routes": [[[98, 83, "n"], [98, 82, "n"], [98, 81, "n"], [98, 80, "n"], [97, 80, "n"], [97, 79, "n"], [97, 78, "n"], [96, 77, "n"], [96, 76, "n"], [95, 76, "n"], [95, 75, "n"], [94, 75, "w"], [94, 74, "w"], [93, 74, "w"], [92, 73, "w"], [91, 73, "w"], [90, 73, "w"], [90, 72, "w"], [89, 72, "w"], [88, 72, "w"], [87, 72, "w"], [86, 72, "w"], [85, 72, "w"], [84, 72, "w"], [84, 73, "w"], [83, 73, "w"], [82, 73, "w"], [81, 74, "w"], [80, 74, "w"], [80, 75, "w"], [79, 75, "w"], [79, 76, "s"], [78, 76, "s"], [78, 77, "s"], [77, 78, "s"], [77, 79, "s"], [77, 80, "s"], [76, 80, "s"], [76, 81, "s"], [76, 82, "s"], [76, 83, "s"], [76, 84, "s"], [76, 85, "s"], [76, 86, "s"], [77, 86, "s"], [77, 87, "s"], [77, 88, "s"], [78, 89, "s"], [78, 90, "s"], [79, 90, "s"], [79, 91, "s"], [80, 91, "e"], [80, 92, "e"], [81, 92, "e"], [82, 93, "e"], [83, 93, "e"], [84, 93, "e"], [84, 94, "e"], [85, 94, "e"], [86, 94, "e"], [87, 94, "e"], [88, 94, "e"], [89, 94, "e"], [90, 94, "e"], [90, 93, "e"], [91, 93, "e"], [92, 93, "e"], [93, 92, "e"], [94, 92, "e"], [94, 91, "e"], [95, 91, "e"], [95, 90, "n"], [96, 90, "n"], [96, 89, "n"], [97, 88, "n"], [97, 87, "n"], [97, 86, "n"], [98, 86, "n"], [98, 85, "n"], [98, 84, "n"], [98, 83, "n"]], [[0, 80, "e"], [1, 80, "e"], [2, 80, "e"], [3, 80, "e"], [4, 80, "e"], [5, 80, "e"], [6, 80, "e"], [7, 80, "e"], [8, 80, "e"], [9, 80, "e"], [10, 80, "e"], [11, 80, "e"], [12, 80, "e"], [13, 80, "e"], [14, 80, "e"], [15, 80, "e"], [16, 80, "e"], [17, 80, "e"], [18, 80, "e"], [19, 80, "e"], [20, 80, "e"], [21, 80, "e"], [22, 80, "e"], [23, 80, "e"], [24, 80, "e"], [25, 80, "e"], [26, 80, "e"], [27, 80, "e"], [28, 80, "e"], [29, 80, "e"], [30, 80, "e"], [31, 80, "e"], [32, 80, "e"], [33, 80, "e"], [34, 80, "e"], [35, 80, "e"], [36, 80, "e"], [37, 80, "e"], [38, 80, "e"], [39, 80, "e"], [40, 80, "e"], [41, 80, "e"], [42, 80, "e"], [43, 80, "e"], [44, 80, "e"], [45, 80, "e"], [46, 80, "e"], [47, 80, "e"]], [[47, 78, "w"], [46, 78, "w"], [45, 78, "w"], [44, 78, "w"], [43, 78, "w"], [42, 78, "w"], [41, 78, "w"], [40, 78, "w"], [39, 78, "w"], [38, 78, "w"], [37, 78, "w"], [36, 78, "w"], [35, 78, "w"], [34, 78, "w"], [33, 78, "w"], [32, 78, "w"], [31, 78, "w"], [30, 78, "w"], [29, 78, "w"], [28, 78, "w"], [27, 78, "w"], [26, 78, "w"], [25, 78, "w"], [24, 78, "w"], [23, 78, "w"], [22, 78, "w"], [21, 78, "w"], [20, 78, "w"], [19, 78, "w"], [18, 78, "w"], [17, 78, "w"], [16, 78, "w"], [15, 78, "w"], [14, 78, "w"], [13, 78, "w"], [12, 78, "w"], [11, 78, "w"], [10, 78, "w"], [9, 78, "w"], [8, 78, "w"], [7, 78, "w"], [6, 78, "w"], [5, 78, "w"], [4, 78, "w"], [3, 78, "w"], [2, 78, "w"], [1, 78, "w"], [0, 78, "w"]], [[160, 112, "e"], [161, 112, "e"], [162, 112, "e"], [163, 112, "e"], [164, 112, "e"], [165, 112, "e"], [166, 112, "e"], [167, 112, "e"], [168, 112, "e"], [169, 112, "e"], [170, 112, "e"], [171, 112, "e"], [172, 112, "e"], [173, 112, "e"]]], "cars": [{"color": "d9534f", "route": 0, "pos": 0}, {"color": "4a86c8", "route": 0, "pos": 30}, {"color": "e2b53e", "route": 1, "pos": 5}, {"color": "5e9c76", "route": 2, "pos": 20}], "tiles": {"d9534fn": [5904, 5905, 5906, 5907], "d9534fs": [5908, 5909, 5910, 5911], "d9534fe": [5912, 5913, 5914, 5915], "d9534fw": [5916, 5917, 5918, 5919], "4a86c8n": [5920, 5921, 5922, 5923], "4a86c8s": [5924, 5925, 5926, 5927], "4a86c8e": [5928, 5929, 5930, 5931], "4a86c8w": [5932, 5933, 5934, 5935], "e2b53en": [5936, 5937, 5938, 5939], "e2b53es": [5940, 5941, 5942, 5943], "e2b53ee": [5944, 5945, 5946, 5947], "e2b53ew": [5948, 5949, 5950, 5951], "5e9c76n": [5952, 5953, 5954, 5955], "5e9c76s": [5956, 5957, 5958, 5959], "5e9c76e": [5960, 5961, 5962, 5963], "5e9c76w": [5964, 5965, 5966, 5967]}};

WA.onInit().then(() => {
    // Las puertas estan ocultas en el .tmj para que el mapa siga siendo recorrible sin script.
    for (const puerta of CFG.doors) {
        WA.room.showLayer(puerta);
        WA.room.area.onEnter(puerta).subscribe(() => WA.room.hideLayer(puerta));
        WA.room.area.onLeave(puerta).subscribe(() => WA.room.showLayer(puerta));
    }

    for (const a of CFG.actions) {
        let aviso, cierre;
        const quitar = () => { clearTimeout(cierre); if (aviso) aviso.remove(); aviso = null; };
        WA.room.area.onEnter(a.area).subscribe(() => {
            aviso = WA.ui.displayActionMessage({
                message: "Presiona ESPACIO " + a.label,
                callback: () => a.tab ? WA.nav.openTab(a.tab)
                    : setTimeout(() => {                        // la respuesta sale en pantalla, no en el chat
                        quitar();
                        aviso = WA.ui.displayActionMessage({ message: a.reply[Math.floor(Math.random() * a.reply.length)], callback: () => {} });
                        cierre = setTimeout(quitar, 3500);
                    }, 60),
            });
        });
        WA.room.area.onLeave(a.area).subscribe(quitar);
    }

    // Carros decorativos (cada persona los ve moverse en su pantalla).
    let antes = [];
    setInterval(() => {
        const cambios = new Map();
        for (const p of antes) cambios.set(p.x + "," + p.y, { x: p.x, y: p.y, tile: null, layer: "trafico" });
        antes = [];
        for (const carro of CFG.cars) {
            const ruta = CFG.routes[carro.route];
            carro.pos = (carro.pos + 1) % ruta.length;
            const [x, y, d] = ruta[carro.pos];
            CFG.tiles[carro.color + d].forEach((tile, i) => {
                const p = { x: x + (i % 2), y: y + Math.floor(i / 2), tile, layer: "trafico" };
                cambios.set(p.x + "," + p.y, p);
                antes.push(p);
            });
        }
        WA.room.setTiles([...cambios.values()]);
    }, 220);
}).catch((e) => console.error(e));

// ---------------------------------------------------------------- clima, rayos, incendios y el senor del telefono
WA.onInit().then(() => {
    // Todo sale del reloj, asi todas las personas ven lo mismo al mismo tiempo.
    const CICLO = 240000, LLUEVE = [150000, 230000], CAE = 175000, DESTELLOS = [158000, 175000, 196000, 214000];
    const ARDE = 15000, APAGA = 50000, REBROTA = 210000;
    const visto = {};
    const capa = (nombre, ver) => {
        if (visto[nombre] === ver) return false;
        const primera = visto[nombre] === undefined;
        visto[nombre] = ver;
        if (ver) WA.room.showLayer(nombre); else WA.room.hideLayer(nombre);
        return !primera;
    };

    setInterval(() => {
        const ahora = Date.now(), t = ahora % CICLO, n = Math.floor(ahora / CICLO);
        const llueve = t >= LLUEVE[0] && t < LLUEVE[1];
        capa("lluvia", llueve);
        capa("destello", DESTELLOS.some((d) => (t >= d && t < d + 130) || (t >= d + 260 && t < d + 360)));
        for (let g = 0; g < 3; g++) {
            let d = -1;                                         // tiempo desde el ultimo rayo en esta arboleda
            for (const c of [n, n - 1]) if (c % 3 === g) { const x = ahora - (c * CICLO + CAE); if (x >= 0) d = x; }
            capa("rayo_" + g, d >= 0 && d < 700);
            const arde = d >= 0 && d < APAGA, seco = d >= ARDE && d < REBROTA;
            capa("quemado_" + g, seco);
            capa("bosque_" + g, !seco);
            capa("fuego_" + g, arde);
        }
    }, 100);

    const FRASES = [0, 1, 2, 3];
    const saludo = WA.sound.loadSound(new URL("hola.m4a", WA.room.mapURL).href);   // "Hola hola" en audio
    let reloj = null, cual = 0;                        // el turno 0 es el audio; los demas, las frases
    const callar = () => FRASES.forEach((_, k) => WA.room.hideLayer("dice_" + k));
    const hablar = () => {
        callar();
        const turno = cual;
        cual = (cual + 1) % (FRASES.length + 1);
        if (turno === 0) { saludo.play({ volume: 1, loop: false, rate: 1, detune: 0, delay: 0, seek: 0, mute: false }); return; }
        WA.room.showLayer("dice_" + (turno - 1));
    };
    WA.room.area.onEnter("senor").subscribe(() => { clearInterval(reloj); cual = 0; hablar(); reloj = setInterval(hablar, 6000); });
    WA.room.area.onLeave("senor").subscribe(() => { clearInterval(reloj); callar(); saludo.stop(); });
}).catch((e) => console.error(e));

// ---------------------------------------------------------------- modo impostor (boton general en la barra)
WA.onInit().then(() => {
    let panel = null, aviso = null, abriendo = false;
    const alternar = async () => {
        if (aviso) { aviso.remove(); aviso = null; }
        if (abriendo) return;
        if (panel) { panel.close(); panel = null; return; }
        abriendo = true;
        try {
            panel = await WA.ui.website.open({ url: new URL("impostor.html", WA.room.mapURL).href, allowApi: true,
                position: { vertical: "middle", horizontal: "right" }, size: { width: "320px", height: "78vh" } });
        } finally { abriendo = false; }
    };
    WA.ui.actionBar.addButton({ id: "modo-impostor", label: "Impostor", callback: alternar });
    WA.ui.actionBar.addButton({ id: "impostor-3d", label: "Impostor 3D", callback: () => WA.nav.openCoWebSite(new URL("impostor3d.html", WA.room.mapURL).href, true) });
    let fase = "";
    WA.state.onVariableChange("au_partida").subscribe((v) => {                 // invita a todos cuando abren una sala
        let nueva = "";
        try { nueva = JSON.parse(v).fase; } catch (e) { /* sin partida */ }
        if (nueva === "sala" && fase !== "sala" && !panel) aviso = WA.ui.displayActionMessage({ message: "Abrieron una partida de Impostor. Presiona ESPACIO para entrar", callback: alternar });
        else if (nueva !== "sala" && aviso) { aviso.remove(); aviso = null; }
        fase = nueva;
    });
}).catch((e) => console.error(e));
