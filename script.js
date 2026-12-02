/// Generado por salida.py: puertas automaticas, acciones y trafico.
const CFG = {"doors": ["puerta_principal", "puerta_a", "puerta_b", "puerta_1", "puerta_2", "puerta_3", "puerta_4", "puerta_5", "puerta_6", "puerta_7", "puerta_8", "puerta_9", "puerta_10", "puerta_11", "puerta_12", "puerta_13", "puerta_14"], "actions": [{"area": "cafe_casa", "label": "para servirte un café", "reply": ["Café recién hecho. ¡A trabajar!", "La cafetera necesita agua...", "Un cortadito para el equipo."]}, {"area": "regalo", "label": "para abrir un regalo", "reply": ["Te salió un día libre (de mentiritas).", "¡Un pan con chumpe virtual!", "Carbón... revisa tus tickets pendientes.", "Un tamal y chocolate caliente."]}, {"area": "monumento", "label": "para saber sobre el monumento", "reply": ["Monumento al Divino Salvador del Mundo, símbolo de San Salvador y de El Salvador."]}, {"area": "lapida", "label": "para dejar una flor", "reply": ["Dejaste una flor en la lapida.", "Un minuto de silencio...", "Descanse en paz (el pendiente de HW)."]}, {"area": "colchon", "label": "para echar una siesta", "reply": ["Zzz... cinco minutos mas.", "Siesta activada en el cuarto 2.", "Este colchon ha visto muchos turnos largos."]}, {"area": "basurero", "label": "para revisar el basurero", "reply": ["Mejor no... huele terrible.", "Alguien tiene que sacar la basura.", "Las moscas te miran feo."]}], "routes": [[[98, 83, "n"], [98, 82, "n"], [98, 81, "n"], [98, 80, "n"], [97, 80, "n"], [97, 79, "n"], [97, 78, "n"], [96, 77, "n"], [96, 76, "n"], [95, 76, "n"], [95, 75, "n"], [94, 75, "w"], [94, 74, "w"], [93, 74, "w"], [92, 73, "w"], [91, 73, "w"], [90, 73, "w"], [90, 72, "w"], [89, 72, "w"], [88, 72, "w"], [87, 72, "w"], [86, 72, "w"], [85, 72, "w"], [84, 72, "w"], [84, 73, "w"], [83, 73, "w"], [82, 73, "w"], [81, 74, "w"], [80, 74, "w"], [80, 75, "w"], [79, 75, "w"], [79, 76, "s"], [78, 76, "s"], [78, 77, "s"], [77, 78, "s"], [77, 79, "s"], [77, 80, "s"], [76, 80, "s"], [76, 81, "s"], [76, 82, "s"], [76, 83, "s"], [76, 84, "s"], [76, 85, "s"], [76, 86, "s"], [77, 86, "s"], [77, 87, "s"], [77, 88, "s"], [78, 89, "s"], [78, 90, "s"], [79, 90, "s"], [79, 91, "s"], [80, 91, "e"], [80, 92, "e"], [81, 92, "e"], [82, 93, "e"], [83, 93, "e"], [84, 93, "e"], [84, 94, "e"], [85, 94, "e"], [86, 94, "e"], [87, 94, "e"], [88, 94, "e"], [89, 94, "e"], [90, 94, "e"], [90, 93, "e"], [91, 93, "e"], [92, 93, "e"], [93, 92, "e"], [94, 92, "e"], [94, 91, "e"], [95, 91, "e"], [95, 90, "n"], [96, 90, "n"], [96, 89, "n"], [97, 88, "n"], [97, 87, "n"], [97, 86, "n"], [98, 86, "n"], [98, 85, "n"], [98, 84, "n"], [98, 83, "n"]], [[0, 80, "e"], [1, 80, "e"], [2, 80, "e"], [3, 80, "e"], [4, 80, "e"], [5, 80, "e"], [6, 80, "e"], [7, 80, "e"], [8, 80, "e"], [9, 80, "e"], [10, 80, "e"], [11, 80, "e"], [12, 80, "e"], [13, 80, "e"], [14, 80, "e"], [15, 80, "e"], [16, 80, "e"], [17, 80, "e"], [18, 80, "e"], [19, 80, "e"], [20, 80, "e"], [21, 80, "e"], [22, 80, "e"], [23, 80, "e"], [24, 80, "e"], [25, 80, "e"], [26, 80, "e"], [27, 80, "e"], [28, 80, "e"], [29, 80, "e"], [30, 80, "e"], [31, 80, "e"], [32, 80, "e"], [33, 80, "e"], [34, 80, "e"], [35, 80, "e"], [36, 80, "e"], [37, 80, "e"], [38, 80, "e"], [39, 80, "e"], [40, 80, "e"], [41, 80, "e"], [42, 80, "e"], [43, 80, "e"], [44, 80, "e"], [45, 80, "e"], [46, 80, "e"], [47, 80, "e"]], [[47, 78, "w"], [46, 78, "w"], [45, 78, "w"], [44, 78, "w"], [43, 78, "w"], [42, 78, "w"], [41, 78, "w"], [40, 78, "w"], [39, 78, "w"], [38, 78, "w"], [37, 78, "w"], [36, 78, "w"], [35, 78, "w"], [34, 78, "w"], [33, 78, "w"], [32, 78, "w"], [31, 78, "w"], [30, 78, "w"], [29, 78, "w"], [28, 78, "w"], [27, 78, "w"], [26, 78, "w"], [25, 78, "w"], [24, 78, "w"], [23, 78, "w"], [22, 78, "w"], [21, 78, "w"], [20, 78, "w"], [19, 78, "w"], [18, 78, "w"], [17, 78, "w"], [16, 78, "w"], [15, 78, "w"], [14, 78, "w"], [13, 78, "w"], [12, 78, "w"], [11, 78, "w"], [10, 78, "w"], [9, 78, "w"], [8, 78, "w"], [7, 78, "w"], [6, 78, "w"], [5, 78, "w"], [4, 78, "w"], [3, 78, "w"], [2, 78, "w"], [1, 78, "w"], [0, 78, "w"]], [[160, 112, "e"], [161, 112, "e"], [162, 112, "e"], [163, 112, "e"], [164, 112, "e"], [165, 112, "e"], [166, 112, "e"], [167, 112, "e"], [168, 112, "e"], [169, 112, "e"], [170, 112, "e"], [171, 112, "e"], [172, 112, "e"], [173, 112, "e"]]], "cars": [{"color": "d9534f", "route": 0, "pos": 0}, {"color": "4a86c8", "route": 0, "pos": 30}, {"color": "e2b53e", "route": 1, "pos": 5}, {"color": "5e9c76", "route": 2, "pos": 20}], "tiles": {"d9534fn": [4860, 4861, 4862, 4863], "d9534fs": [4864, 4865, 4866, 4867], "d9534fe": [4868, 4869, 4870, 4871], "d9534fw": [4872, 4873, 4874, 4875], "4a86c8n": [4876, 4877, 4878, 4879], "4a86c8s": [4880, 4881, 4882, 4883], "4a86c8e": [4884, 4885, 4886, 4887], "4a86c8w": [4888, 4889, 4890, 4891], "e2b53en": [4892, 4893, 4894, 4895], "e2b53es": [4896, 4897, 4898, 4899], "e2b53ee": [4900, 4901, 4902, 4903], "e2b53ew": [4904, 4905, 4906, 4907], "5e9c76n": [4908, 4909, 4910, 4911], "5e9c76s": [4912, 4913, 4914, 4915], "5e9c76e": [4916, 4917, 4918, 4919], "5e9c76w": [4920, 4921, 4922, 4923]}};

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
