/// Generado por salida.py: puertas automaticas, acciones y trafico.
const CFG = {"doors": ["puerta_principal", "puerta_a", "puerta_b", "puerta_1", "puerta_2", "puerta_3", "puerta_4", "puerta_5", "puerta_6", "puerta_7", "puerta_8", "puerta_9", "puerta_10", "puerta_11", "puerta_12", "puerta_13", "puerta_14"], "actions": [{"area": "cafe_casa", "label": "para servirte un café", "reply": ["Café recién hecho. ¡A trabajar!", "La cafetera necesita agua...", "Un cortadito para el equipo."]}, {"area": "regalo", "label": "para abrir un regalo", "reply": ["Te salió un día libre (de mentiritas).", "¡Un pan con chumpe virtual!", "Carbón... revisa tus tickets pendientes.", "Un tamal y chocolate caliente."]}, {"area": "monumento", "label": "para saber sobre el monumento", "reply": ["Monumento al Divino Salvador del Mundo, símbolo de San Salvador y de El Salvador."]}, {"area": "lapida", "label": "para dejar una flor", "reply": ["Dejaste una flor en la lapida.", "Un minuto de silencio...", "Descanse en paz (el pendiente de HW)."]}, {"area": "colchon", "label": "para echar una siesta", "reply": ["Zzz... cinco minutos mas.", "Siesta activada en el cuarto 2.", "Este colchon ha visto muchos turnos largos."]}, {"area": "basurero", "label": "para revisar el basurero", "reply": ["Mejor no... huele terrible.", "Alguien tiene que sacar la basura.", "Las moscas te miran feo."]}], "routes": [[[98, 83, "n"], [98, 82, "n"], [98, 81, "n"], [98, 80, "n"], [97, 80, "n"], [97, 79, "n"], [97, 78, "n"], [96, 77, "n"], [96, 76, "n"], [95, 76, "n"], [95, 75, "n"], [94, 75, "w"], [94, 74, "w"], [93, 74, "w"], [92, 73, "w"], [91, 73, "w"], [90, 73, "w"], [90, 72, "w"], [89, 72, "w"], [88, 72, "w"], [87, 72, "w"], [86, 72, "w"], [85, 72, "w"], [84, 72, "w"], [84, 73, "w"], [83, 73, "w"], [82, 73, "w"], [81, 74, "w"], [80, 74, "w"], [80, 75, "w"], [79, 75, "w"], [79, 76, "s"], [78, 76, "s"], [78, 77, "s"], [77, 78, "s"], [77, 79, "s"], [77, 80, "s"], [76, 80, "s"], [76, 81, "s"], [76, 82, "s"], [76, 83, "s"], [76, 84, "s"], [76, 85, "s"], [76, 86, "s"], [77, 86, "s"], [77, 87, "s"], [77, 88, "s"], [78, 89, "s"], [78, 90, "s"], [79, 90, "s"], [79, 91, "s"], [80, 91, "e"], [80, 92, "e"], [81, 92, "e"], [82, 93, "e"], [83, 93, "e"], [84, 93, "e"], [84, 94, "e"], [85, 94, "e"], [86, 94, "e"], [87, 94, "e"], [88, 94, "e"], [89, 94, "e"], [90, 94, "e"], [90, 93, "e"], [91, 93, "e"], [92, 93, "e"], [93, 92, "e"], [94, 92, "e"], [94, 91, "e"], [95, 91, "e"], [95, 90, "n"], [96, 90, "n"], [96, 89, "n"], [97, 88, "n"], [97, 87, "n"], [97, 86, "n"], [98, 86, "n"], [98, 85, "n"], [98, 84, "n"], [98, 83, "n"]], [[0, 80, "e"], [1, 80, "e"], [2, 80, "e"], [3, 80, "e"], [4, 80, "e"], [5, 80, "e"], [6, 80, "e"], [7, 80, "e"], [8, 80, "e"], [9, 80, "e"], [10, 80, "e"], [11, 80, "e"], [12, 80, "e"], [13, 80, "e"], [14, 80, "e"], [15, 80, "e"], [16, 80, "e"], [17, 80, "e"], [18, 80, "e"], [19, 80, "e"], [20, 80, "e"], [21, 80, "e"], [22, 80, "e"], [23, 80, "e"], [24, 80, "e"], [25, 80, "e"], [26, 80, "e"], [27, 80, "e"], [28, 80, "e"], [29, 80, "e"], [30, 80, "e"], [31, 80, "e"], [32, 80, "e"], [33, 80, "e"], [34, 80, "e"], [35, 80, "e"], [36, 80, "e"], [37, 80, "e"], [38, 80, "e"], [39, 80, "e"], [40, 80, "e"], [41, 80, "e"], [42, 80, "e"], [43, 80, "e"], [44, 80, "e"], [45, 80, "e"], [46, 80, "e"], [47, 80, "e"]], [[47, 78, "w"], [46, 78, "w"], [45, 78, "w"], [44, 78, "w"], [43, 78, "w"], [42, 78, "w"], [41, 78, "w"], [40, 78, "w"], [39, 78, "w"], [38, 78, "w"], [37, 78, "w"], [36, 78, "w"], [35, 78, "w"], [34, 78, "w"], [33, 78, "w"], [32, 78, "w"], [31, 78, "w"], [30, 78, "w"], [29, 78, "w"], [28, 78, "w"], [27, 78, "w"], [26, 78, "w"], [25, 78, "w"], [24, 78, "w"], [23, 78, "w"], [22, 78, "w"], [21, 78, "w"], [20, 78, "w"], [19, 78, "w"], [18, 78, "w"], [17, 78, "w"], [16, 78, "w"], [15, 78, "w"], [14, 78, "w"], [13, 78, "w"], [12, 78, "w"], [11, 78, "w"], [10, 78, "w"], [9, 78, "w"], [8, 78, "w"], [7, 78, "w"], [6, 78, "w"], [5, 78, "w"], [4, 78, "w"], [3, 78, "w"], [2, 78, "w"], [1, 78, "w"], [0, 78, "w"]], [[160, 112, "e"], [161, 112, "e"], [162, 112, "e"], [163, 112, "e"], [164, 112, "e"], [165, 112, "e"], [166, 112, "e"], [167, 112, "e"], [168, 112, "e"], [169, 112, "e"], [170, 112, "e"], [171, 112, "e"], [172, 112, "e"], [173, 112, "e"]]], "cars": [{"color": "d9534f", "route": 0, "pos": 0}, {"color": "4a86c8", "route": 0, "pos": 30}, {"color": "e2b53e", "route": 1, "pos": 5}, {"color": "5e9c76", "route": 2, "pos": 20}], "tiles": {"d9534fn": [4803, 4804, 4805, 4806], "d9534fs": [4807, 4808, 4809, 4810], "d9534fe": [4811, 4812, 4813, 4814], "d9534fw": [4815, 4816, 4817, 4818], "4a86c8n": [4819, 4820, 4821, 4822], "4a86c8s": [4823, 4824, 4825, 4826], "4a86c8e": [4827, 4828, 4829, 4830], "4a86c8w": [4831, 4832, 4833, 4834], "e2b53en": [4835, 4836, 4837, 4838], "e2b53es": [4839, 4840, 4841, 4842], "e2b53ee": [4843, 4844, 4845, 4846], "e2b53ew": [4847, 4848, 4849, 4850], "5e9c76n": [4851, 4852, 4853, 4854], "5e9c76s": [4855, 4856, 4857, 4858], "5e9c76e": [4859, 4860, 4861, 4862], "5e9c76w": [4863, 4864, 4865, 4866]}};

WA.onInit().then(() => {
    // Las puertas estan ocultas en el .tmj para que el mapa siga siendo recorrible sin script.
    for (const puerta of CFG.doors) {
        WA.room.showLayer(puerta);
        WA.room.area.onEnter(puerta).subscribe(() => WA.room.hideLayer(puerta));
        WA.room.area.onLeave(puerta).subscribe(() => WA.room.showLayer(puerta));
    }

    for (const a of CFG.actions) {
        let aviso;
        WA.room.area.onEnter(a.area).subscribe(() => {
            aviso = WA.ui.displayActionMessage({
                message: "Presiona ESPACIO " + a.label,
                callback: () => a.tab ? WA.nav.openTab(a.tab)
                    : WA.chat.sendChatMessage(a.reply[Math.floor(Math.random() * a.reply.length)], "Campus"),
            });
        });
        WA.room.area.onLeave(a.area).subscribe(() => aviso && aviso.remove());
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

const VEH = [{"nombre": "Spark celeste", "area": "veh_area0", "x": 382, "y": 2152, "salida": 2292}, {"nombre": "Elantra azul", "area": "veh_area1", "x": 478, "y": 2152, "salida": 2292}, {"nombre": "Accent blanco", "area": "veh_area2", "x": 574, "y": 2152, "salida": 2292}, {"nombre": "Elantra rojo", "area": "veh_area3", "x": 679, "y": 2152, "salida": 2292}, {"nombre": "Elantra gris", "area": "veh_area4", "x": 919, "y": 2152, "salida": 2292}, {"nombre": "Civic negro", "area": "veh_area5", "x": 1022, "y": 2152, "salida": 2292}, {"nombre": "FZ5 gris", "area": "veh_area6", "x": 1094, "y": 2164, "salida": 2292}, {"nombre": "Kawasaki EX650 roja", "area": "veh_area7", "x": 1138, "y": 2164, "salida": 2292}, {"nombre": "Freedom 150 negra", "area": "veh_area8", "x": 1214, "y": 2164, "salida": 2292}];

// ---------------------------------------------------------------- vehiculos manejables y choques
WA.onInit().then(async () => {
    WA.players.configureTracking().catch((e) => console.error("seguimiento", e));
    const LADO = 112, RADIO = 58, CADUCA = 45000;
    const yo = Math.random().toString(36).slice(2, 10);
    const base = new URL(".", WA.room.mapURL).href;
    const estado = VEH.map((_, k) => ({ dato: null, visto: Date.now(), oculto: false, web: null, m: null, dir: "up" }));
    let mio = null, latido = null, aviso = null, enfriado = 0, movido = 0, actual = null, historia = [];

    const leer = (v) => { try { const o = JSON.parse(v); return o && o.yo ? o : null; } catch { return null; } };
    const ocupante = (k) => {
        const e = estado[k];
        return e.dato && (e.dato.yo === yo || Date.now() - e.visto < CADUCA) ? e.dato : null;
    };
    const buscar = (d) => {
        let todos = [];
        try { todos = [...WA.players.list()]; } catch (e) { return undefined; }   // seguimiento aun no listo
        return todos.find((p) => p.playerId === d.pid) || todos.find((p) => p.name === d.nombre);
    };
    const decir = (t) => WA.chat.sendChatMessage(t, "Parqueo");

    VEH.forEach((v, k) => {
        const poner = (valor) => { estado[k].dato = leer(valor); estado[k].visto = Date.now(); };
        poner(WA.state.loadVariable("veh" + k));
        WA.state.onVariableChange("veh" + k).subscribe(poner);
        WA.room.area.onEnter(v.area).subscribe(() => {
            if (mio === null && !ocupante(k)) {
                aviso = WA.ui.displayActionMessage({ message: "Presiona ESPACIO para manejar: " + v.nombre, callback: () => subir(k) });
            } else if (mio === k) {
                aviso = WA.ui.displayActionMessage({ message: "Presiona ESPACIO para estacionar y bajar", callback: bajar });
            }
        });
        WA.room.area.onLeave(v.area).subscribe(() => aviso && aviso.remove());
    });

    // posicion suavizada: WorkAdventure solo avisa unas 5 veces por segundo
    function muestra(m, x, y, enMarcha, dir) {
        const ahora = Date.now();
        if (!m) return { x, y, vx: 0, vy: 0, t: ahora, sx: x, sy: y, dir: dir || "up" };
        const dt = ahora - m.t, dx = x - m.x, dy = y - m.y;
        m.vx = enMarcha && dt > 0 && dt < 600 ? dx / dt : 0;
        m.vy = enMarcha && dt > 0 && dt < 600 ? dy / dt : 0;
        if (dir) m.dir = dir;
        else if (Math.abs(dx) + Math.abs(dy) > 2) m.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
        m.x = x; m.y = y; m.t = ahora;
        return m;
    }
    function dibujar(k) {
        const e = estado[k], m = e.m, d = Math.min(Date.now() - m.t, 220);
        const px = m.x + m.vx * d, py = m.y + m.vy * d;
        if (Math.hypot(px - m.sx, py - m.sy) > 160) { m.sx = px; m.sy = py; } else { m.sx += (px - m.sx) * .5; m.sy += (py - m.sy) * .5; }
        const x = Math.round(m.sx - LADO / 2), y = Math.round(m.sy - LADO / 2 - 4), url = base + "vehiculo.html#" + k + "-" + m.dir;
        if (!e.web) {
            e.web = WA.room.website.create({ name: "vehiculo" + k, url, position: { x, y, width: LADO, height: LADO }, visible: true, origin: "map", scale: 1 });
            e.ultimo = { x, y, url, ver: true };
            return;
        }
        if (e.ultimo.x !== x) e.web.x = e.ultimo.x = x;
        if (e.ultimo.y !== y) e.web.y = e.ultimo.y = y;
        if (e.ultimo.url !== url) e.web.url = e.ultimo.url = url;
        if (!e.ultimo.ver) e.web.visible = e.ultimo.ver = true;
    }
    function esconder(k) { const e = estado[k]; if (e.web && e.ultimo.ver) e.web.visible = e.ultimo.ver = false; e.m = null; }
    function quitar(k) { const e = estado[k]; if (e.web) WA.room.website.delete("vehiculo" + k); e.web = null; e.m = null; }

    function guardar(k) {
        const valor = JSON.stringify({ yo, pid: WA.player.playerId, nombre: WA.player.name, n: Date.now() });
        estado[k].dato = leer(valor); estado[k].visto = Date.now();
        WA.state.saveVariable("veh" + k, valor).catch(console.error);
    }
    async function subir(k) {
        if (mio !== null || ocupante(k)) return;
        mio = k; historia = [];
        guardar(k);
        latido = setInterval(() => guardar(k), 15000);
        const p = await WA.player.getPosition();
        actual = { x: p.x, y: p.y };
        estado[k].m = muestra(null, p.x, p.y, false, "up");
        WA.ui.actionBar.addButton({ id: "bajar-vehiculo", label: "Bajar del vehículo", callback: bajar });
        decir("Estás manejando: " + VEH[k].nombre + ". Muévete con las flechas. Para bajar usa el botón «Bajar del vehículo».");
    }
    function soltar() {
        const k = mio;
        mio = null; clearInterval(latido); quitar(k);
        WA.ui.actionBar.removeButton("bajar-vehiculo");
        if (aviso) aviso.remove();
        return k;
    }
    async function bajar() {
        if (mio === null) return;
        const k = soltar(), v = VEH[k];
        estado[k].dato = null;
        const p = await WA.player.getPosition();               // no quedar atrapado dentro del carro estacionado
        if (Math.abs(p.x - v.x) < 56 && p.y > v.y - 24 && p.y < v.y + 130) await WA.player.teleport(v.x, v.salida);
        WA.state.saveVariable("veh" + k, "").catch(console.error);
        decir(v.nombre + " volvió a su parqueo.");
    }

    WA.player.onPlayerMove((p) => {
        actual = { x: p.x, y: p.y };
        if (p.moving) movido = Date.now();
        if (mio === null) return;
        estado[mio].m = muestra(estado[mio].m, p.x, p.y, p.moving, p.direction);
        historia.unshift({ x: p.x, y: p.y });
        historia.length = Math.min(historia.length, 30);
    });

    function chocar(otro, nombre) {
        const ahora = Date.now();
        if (ahora < enfriado) return;
        enfriado = ahora + 900;
        WA.player.setOutlineColor(255, 40, 40);
        setTimeout(() => WA.player.removeOutlineColor(), 900);
        if (ahora - movido > 450) { decir("¡" + nombre + " te chocó!"); return; }
        decir("¡CHOQUE con " + nombre + "!");
        const atras = historia.find((h) => Math.hypot(h.x - otro.x, h.y - otro.y) > RADIO + 12);   // posiciones ya recorridas
        WA.controls.disablePlayerControls();
        if (atras) {
            WA.player.teleport(atras.x, atras.y);
            actual = { x: atras.x, y: atras.y };
            estado[mio].m = muestra(estado[mio].m, atras.x, atras.y, false);
        }
        setTimeout(() => WA.controls.restorePlayerControls(), 700);
    }

    setInterval(() => {
        VEH.forEach((v, k) => {
            const e = estado[k], d = ocupante(k);
            if (mio === k && d && d.yo !== yo) { soltar(); decir("Alguien se subió antes que tú."); }
            if (!!d !== e.oculto) {                               // el carro estacionado desaparece mientras lo manejan
                e.oculto = !!d;
                if (d) WA.room.hideLayer("veh_" + k); else { WA.room.showLayer("veh_" + k); quitar(k); }
            }
            if (!d) return;
            if (mio === k) { if (e.m) dibujar(k); return; }
            const p = buscar(d);
            if (!p) { esconder(k); return; }                      // esta demasiado lejos para verlo
            const { x, y } = p.position;
            if (!e.m) e.m = muestra(null, x, y, false);
            else if (e.m.x !== x || e.m.y !== y) muestra(e.m, x, y, true);
            else if (Date.now() - e.m.t > 350) e.m.vx = e.m.vy = 0;
            dibujar(k);
            if (mio !== null && actual && Math.hypot(actual.x - x, actual.y - y) < RADIO) chocar({ x, y }, d.nombre);
        });
    }, 50);
}).catch((e) => console.error(e));
