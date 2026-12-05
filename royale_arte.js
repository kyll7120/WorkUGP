// Arte 3D de UGP Royale: todo se genera por codigo (sin modelos ni texturas externas).
export function crearArte(T, r, escena) {
  const azar = (() => { let s = 12345; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const ruido3 = (x, y, z) => Math.sin(x * 3.1 + y * 1.7) * .5 + Math.sin(y * 4.3 + z * 2.9) * .3 + Math.sin(z * 5.7 + x * 3.7) * .2;
  const V = (x, y, z) => new T.Vector3(x, y, z);

  // ---------------------------------------------------------------- unir piezas en una sola malla (menos trabajo para la tarjeta)
  const m4 = new T.Matrix4(), cuat = new T.Quaternion(), eu = new T.Euler(), col = new T.Color();
  function pieza(lista, geo, color, p = [0, 0, 0], rot = [0, 0, 0], esc = [1, 1, 1], variar = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(m4.compose(V(...p), cuat.setFromEuler(eu.set(...rot)), V(...esc)));
    const n = g.attributes.position.count, c = new Float32Array(n * 3), q = g.attributes.position;
    col.set(color);
    for (let i = 0; i < n; i++) { const k = 1 + (variar ? ruido3(q.getX(i) * 2.3, q.getY(i) * 2.3, q.getZ(i) * 2.3) * variar : 0); c[i * 3] = col.r * k; c[i * 3 + 1] = col.g * k; c[i * 3 + 2] = col.b * k; }
    g.setAttribute("color", new T.BufferAttribute(c, 3));
    lista.push(g);
  }
  function fundir(lista) {
    const g = new T.BufferGeometry();
    for (const [nombre, tam] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) {
      const total = lista.reduce((a, x) => a + x.attributes.position.count, 0), d = new Float32Array(total * tam);
      let o = 0; for (const x of lista) { if (x.attributes[nombre]) d.set(x.attributes[nombre].array, o); o += x.attributes.position.count * tam; }
      g.setAttribute(nombre, new T.BufferAttribute(d, tam));
    }
    g.computeBoundingSphere(); return g;
  }
  const malla = (geo, m, padre, sombra = true) => { const o = new T.Mesh(geo, m); o.castShadow = sombra; o.receiveShadow = true; padre?.add(o); return o; };
  const liso = new T.MeshStandardMaterial({vertexColors: true, roughness: .74, metalness: .02});
  const hojas = new T.MeshStandardMaterial({vertexColors: true, roughness: .92, side: T.DoubleSide, envMapIntensity: .5});
  const roca = new T.MeshStandardMaterial({vertexColors: true, roughness: .95, flatShading: true});
  const pintura = new T.MeshPhysicalMaterial({vertexColors: true, roughness: .28, metalness: .35, clearcoat: 1, clearcoatRoughness: .12});

  // ---------------------------------------------------------------- formas redondeadas
  const cajas = new Map();
  function redondo(w, h, d) {
    const k = w + "," + h + "," + d; if (cajas.has(k)) return cajas.get(k);
    const b = Math.min(w, h, d) * .28, a = w / 2 - b, c = h / 2 - b, f = new T.Shape();
    f.moveTo(-a, -h / 2 + b); f.lineTo(a, -h / 2 + b); f.lineTo(a, c); f.lineTo(-a, c); f.closePath();
    const g = new T.ExtrudeGeometry(f, {depth: Math.max(.001, d - 2 * b), bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 4});
    g.translate(0, 0, -(d - 2 * b) / 2); cajas.set(k, g); return g;
  }
  const capsula = (rad, largo) => new T.CapsuleGeometry(rad, largo, 6, 14);
  const bola = (rad, a = 18, b = 14) => new T.SphereGeometry(rad, a, b);
  const tubo = (r1, r2, h, n = 12) => new T.CylinderGeometry(r1, r2, h, n);
  const torno = pts => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), 20);
  function deformado(radio, detalle, fuerza, semilla) {
    const g = new T.IcosahedronGeometry(radio, detalle), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + ruido3(x / radio * 1.6 + semilla, y / radio * 1.6, z / radio * 1.6 - semilla) * fuerza; p.setXYZ(i, x * k, y * k, z * k); }
    g.computeVertexNormals(); return g;
  }

  // ---------------------------------------------------------------- texturas pintadas
  function textura(tam, pintar, color = true) {
    const c = document.createElement("canvas"); c.width = c.height = tam; pintar(c.getContext("2d"), tam);
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; if (color) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  const gris = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
  const motas = (g, s, n, lo, hi, a, t = 2) => { for (let i = 0; i < n; i++) { g.fillStyle = gris(lo + azar() * (hi - lo) | 0, a); g.fillRect(azar() * s, azar() * s, 1 + azar() * t, 1 + azar() * t); } };
  const TEX = {
    estuco: textura(256, (g, s) => { g.fillStyle = gris(232); g.fillRect(0, 0, s, s); motas(g, s, 5000, 170, 255, .5); for (let i = 0; i < 18; i++) { const l = g.createRadialGradient(azar() * s, azar() * s, 2, azar() * s, azar() * s, 70); l.addColorStop(0, gris(190, .16)); l.addColorStop(1, gris(190, 0)); g.fillStyle = l; g.fillRect(0, 0, s, s); } }),
    ladrillo: textura(256, (g, s) => { g.fillStyle = gris(185); g.fillRect(0, 0, s, s); for (let f = 0; f < 8; f++) for (let c = -1; c < 4; c++) { const x = c * 64 + (f % 2) * 32; g.fillStyle = gris(200 + azar() * 55 | 0); g.fillRect(x + 2, f * 32 + 2, 60, 28); g.fillStyle = gris(120, .25); g.fillRect(x + 2, f * 32 + 26, 60, 4); } motas(g, s, 2600, 110, 255, .35); }),
    tablas: textura(256, (g, s) => { for (let f = 0; f < 8; f++) { g.fillStyle = gris(205 + azar() * 40 | 0); g.fillRect(0, f * 32, s, 32); g.fillStyle = gris(90); g.fillRect(0, f * 32, s, 2); g.fillRect((f * 97) % s, f * 32, 2, 32); for (let i = 0; i < 14; i++) { g.strokeStyle = gris(130, .35); g.beginPath(); const y = f * 32 + 3 + azar() * 27; g.moveTo(0, y); g.bezierCurveTo(80, y + azar() * 5 - 2, 170, y + azar() * 5 - 2, s, y); g.stroke(); } } }),
    teja: textura(256, (g, s) => { g.fillStyle = gris(150); g.fillRect(0, 0, s, s); for (let f = 0; f < 9; f++) for (let c = -1; c < 9; c++) { const x = c * 32 + (f % 2) * 16, y = f * 29 - 6, l = g.createLinearGradient(x, y, x, y + 36); l.addColorStop(0, gris(150)); l.addColorStop(1, gris(245 - azar() * 25 | 0)); g.fillStyle = l; g.beginPath(); g.moveTo(x + 1, y); g.lineTo(x + 31, y); g.lineTo(x + 31, y + 24); g.quadraticCurveTo(x + 16, y + 40, x + 1, y + 24); g.fill(); } }),
    piedra: textura(256, (g, s) => { g.fillStyle = gris(170); g.fillRect(0, 0, s, s); for (let f = 0; f < 4; f++) for (let c = -1; c < 3; c++) { g.fillStyle = gris(205 + azar() * 40 | 0); g.fillRect(c * 128 + (f % 2) * 64 + 3, f * 64 + 3, 122, 58); } motas(g, s, 4500, 110, 255, .4, 3); }),
    cesped: textura(512, (g, s) => { g.fillStyle = "#c9d6bd"; g.fillRect(0, 0, s, s); for (let i = 0; i < 60; i++) { const x = azar() * s, y = azar() * s, l = g.createRadialGradient(x, y, 2, x, y, 30 + azar() * 60); l.addColorStop(0, azar() < .5 ? "rgba(236,230,170,.45)" : "rgba(120,150,110,.45)"); l.addColorStop(1, "rgba(160,190,140,0)"); g.fillStyle = l; g.fillRect(0, 0, s, s); } for (let i = 0; i < 16000; i++) { g.strokeStyle = ["#f2ffe0", "#8fa87e", "#dcecc4", "#a5bd8c"][i % 4]; g.globalAlpha = .7; const x = azar() * s, y = azar() * s; g.beginPath(); g.moveTo(x, y); g.lineTo(x + azar() * 4 - 2, y - 3 - azar() * 5); g.stroke(); } g.globalAlpha = 1; }),
    asfalto: textura(256, (g, s) => { g.fillStyle = "#55575c"; g.fillRect(0, 0, s, s); motas(g, s, 7000, 40, 140, .55); }),
    olas: textura(256, (g, s) => { g.fillStyle = gris(128); g.fillRect(0, 0, s, s); for (let i = 0; i < 900; i++) { const x = azar() * s, y = azar() * s; g.strokeStyle = gris(azar() < .5 ? 190 : 75, .45); g.lineWidth = 2 + azar() * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 12, y - 7, x + 24 + azar() * 12, y); g.stroke(); } }, false)
  };
  const superficie = (t, rugoso, relieve = 1.2) => new T.MeshStandardMaterial({map: t, bumpMap: t, bumpScale: relieve, vertexColors: true, roughness: rugoso, envMapIntensity: .6});
  const SUP = {estuco: superficie(TEX.estuco, .93), ladrillo: superficie(TEX.ladrillo, .9, 2.5), tablas: superficie(TEX.tablas, .75, 1.6), teja: superficie(TEX.teja, .62, 3), piedra: superficie(TEX.piedra, .88, 2), asfalto: superficie(TEX.asfalto, .95)};
  for (const m of Object.values(SUP)) { m.emissive.set(0x0b0a09); }
  function bloque(grupo, tipo, x0, y0, z0, x1, y1, z1, color) {   // caja con la textura medida en metros
    const w = x1 - x0, h = y1 - y0, d = z1 - z0, g = new T.BoxGeometry(w, h, d).toNonIndexed(); g.translate(x0 + w / 2, y0 + h / 2, z0 + d / 2);
    const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)) > .5, ay = Math.abs(n.getY(i)) > .5; uv.setXY(i, (ax ? p.getZ(i) : p.getX(i)) / 2.4, (ay ? p.getZ(i) : p.getY(i)) / 2.4); }
    (grupo[tipo] ||= []); pieza(grupo[tipo], g, color); g.dispose();
  }
  const LADRILLO = [0xc9634a, 0xe0a070, 0xd98a66], TABLAS = [0xd9a8c0, 0xb9c98f, 0x8a6a48, 0x6b4a30, 0x7d5a3c], PIEDRA = [0xd8d2c2, 0xcfc8b6, 0xe8e4d8];
  let altura = () => 0;
  function construcciones(W, padre) {
    const grupo = {};
    for (const c of W.cajas) if (!c.oculta && !c.obra) {
      const tipo = c.techo ? "teja" : TABLAS.includes(c.color) ? "tablas" : LADRILLO.includes(c.color) || W.arena ? "ladrillo" : PIEDRA.includes(c.color) ? "piedra" : "estuco";
      bloque(grupo, tipo, c.x0, c.y0, c.z0, c.x1, c.y1, c.z1, c.color);
    }
    const marco = 0xf1ece0, madera = 0x8a5a34;
    for (const v of W.vanos || []) {                              // marcos de puertas y ventanas
      const t = (u0, u1, y0, y1, sale, color) => v.largoX ? bloque(grupo, "tablas", u0, y0, v.b - sale, u1, y1, v.e + sale, color) : bloque(grupo, "tablas", v.a - sale, y0, u0, v.c + sale, y1, u1, color);
      const color = v.puerta ? madera : marco;
      t(v.u0 - .14, v.u0 + .01, v.y0, v.y1, .06, color); t(v.u1 - .01, v.u1 + .14, v.y0, v.y1, .06, color); t(v.u0 - .14, v.u1 + .14, v.y1 - .01, v.y1 + .14, .08, color);
      if (!v.puerta) t(v.u0 - .22, v.u1 + .22, v.y0 - .12, v.y0 + .01, .17, color);
    }
    for (const q of W.tejados || []) tejado(grupo, q);
    for (const c of W.casas || []) {
      bloque(grupo, "tablas", c.x0 + .4, 0, c.z0 + .4, c.x1 - .4, .03, c.z1 - .4, 0xa87c50);                    // piso
      const alto = c.pisos * 3.6;
      for (const x of [c.x0 - .08, c.x1 - .16]) for (const z of [c.z0 - .08, c.z1 - .16]) bloque(grupo, "tablas", x, 0, z, x + .24, alto, z + .24, marco);   // esquinas
      for (let p = 0; p <= c.pisos; p++) { const y = p ? p * 3.6 - .08 : 0, h = p ? .16 : .22, m = p ? marco : 0x6f6a62; bloque(grupo, p ? "tablas" : "piedra", c.x0 - .1, y, c.z0 - .1, c.x1 + .1, y + h, c.z0 - .002, m); bloque(grupo, p ? "tablas" : "piedra", c.x0 - .1, y, c.z1 + .002, c.x1 + .1, y + h, c.z1 + .1, m); }
      if (c.forma === "plano") {                                  // azotea con pretil, aire acondicionado y tanque
        const y = alto + .4;
        for (const [x0, z0, x1, z1] of [[c.x0 - .42, c.z0 - .42, c.x1 + .42, c.z0 - .22], [c.x0 - .42, c.z1 + .22, c.x1 + .42, c.z1 + .42], [c.x0 - .42, c.z0 - .22, c.x0 - .22, c.z1 + .22], [c.x1 + .22, c.z0 - .22, c.x1 + .42, c.z1 + .22]]) { bloque(grupo, "piedra", x0, alto + .1, z0, x1, y + .28, z1, 0xd9d2c4); bloque(grupo, "tablas", x0 - .03, y + .28, z0 - .03, x1 + .03, y + .36, z1 + .03, 0x5a5048); }
        bloque(grupo, "estuco", c.x0 + .8, y, c.z0 + .8, c.x0 + 2.2, y + .7, c.z0 + 1.9, 0xc8ced4); bloque(grupo, "asfalto", c.x0 + 1, y + .7, c.z0 + .95, c.x0 + 2, y + .74, c.z0 + 1.75, 0x808890);
        bloque(grupo, "tablas", c.x0 + .9, y, c.z1 - 2, c.x0 + 2.1, y + .35, c.z1 - .8, 0x6b4a34); const tq = new T.CylinderGeometry(.68, .68, 1.2, 16).toNonIndexed(); tq.translate(c.x0 + 1.5, y + .95, c.z1 - 1.4); (grupo.estuco ||= []); pieza(grupo.estuco, tq, 0x3a6a9a); tq.dispose();
      }
    }
    for (const a of W.aeropuertos || []) {                          // pistas y plataformas
      const x0 = a.x - a.w / 2, x1 = a.x + a.w / 2, z0 = a.z - a.d / 2, z1 = a.z + a.d / 2;
      bloque(grupo, "asfalto", x0, 0, z0, x1, .045, z1, 0xd8dce2);
      for (const [p0, q0, p1, q1] of [[x0 + .4, z0 + .4, x1 - .4, z0 + .75], [x0 + .4, z1 - .75, x1 - .4, z1 - .4], [x0 + .4, z0 + .75, x0 + .75, z1 - .75], [x1 - .75, z0 + .75, x1 - .4, z1 - .75]]) bloque(grupo, "estuco", p0, .045, q0, p1, .055, q1, a.t === "avion" ? 0xf2f2f2 : 0xf4d24a);
      if (a.t === "avion") { for (let x = x0 + 12; x < x1 - 10; x += 9) bloque(grupo, "estuco", x, .045, a.z - .18, x + 4.5, .057, a.z + .18, 0xf4f4f4); for (let z = z0 + 2; z < z1 - 2; z += 2.4) for (const x of [x0 + 2.5, x1 - 7.5]) bloque(grupo, "estuco", x, .045, z, x + 5, .057, z + 1.1, 0xf4f4f4); }
      else if (a.t === "base") { for (const dx of [-7, 7]) for (const dz of [-8, 9]) bloque(grupo, "estuco", a.x + dx - 5, .045, a.z + dz - 3.2, a.x + dx + 5, .056, a.z + dz - 3, 0xf4d24a); }
      else { for (const dx of [-6, 6]) { const cx = a.x + dx, cz = a.z + (dx < 0 ? -4 : 6) * (a.t === "helicoptero" ? 1 : -1); const aro = new T.RingGeometry(3.6, 4.2, 36).toNonIndexed(); aro.rotateX(-Math.PI / 2); aro.translate(cx, .062, cz); (grupo.estuco ||= []); pieza(grupo.estuco, aro, 0xf4d24a); aro.dispose(); for (const [u, v2, w2, h2] of [[-1.5, -2, .6, 4], [.9, -2, .6, 4], [-.9, -.3, 1.8, .6]]) bloque(grupo, "estuco", cx + u, .045, cz + v2, cx + u + w2, .064, cz + v2 + h2, 0xffffff); } }
      for (let x = x0; x <= x1; x += a.t === "avion" ? 12 : 7.5) for (const z of [z0 - .5, z1 + .5]) bloque(grupo, "estuco", x - .12, 0, z - .12, x + .12, .45, z + .12, 0xffa020);
    }
    if (W.escuela) {                                               // patio, cancha y bandera del centro escolar
      const e = W.escuela;
      bloque(grupo, "asfalto", e.x - e.w / 2 + .4, 0, e.z - e.d / 2 + .4, e.x + e.w / 2 - .4, .034, e.z + e.d / 2 - .4, 0xe8e0d0);
      const cx = e.x + 3, z0 = e.z - 12, z1 = e.z + 3.4;
      bloque(grupo, "estuco", cx - 6, .035, z0 - .6, cx + 6, .046, z1 + .6, 0x3a78a8);
      for (const [a, b, c, d] of [[-6, z0 - .6, -5.82, z1 + .6], [5.82, z0 - .6, 6, z1 + .6], [-6, z0 - .6, 6, z0 - .42], [-6, z1 + .42, 6, z1 + .6], [-6, (z0 + z1) / 2 - .09, 6, (z0 + z1) / 2 + .09]]) bloque(grupo, "estuco", cx + a, .046, b, cx + c, .056, d, 0xffffff);
      for (const zz of [z0 + .45, z1 - .45]) { const aro = new T.TorusGeometry(.42, .05, 8, 22).toNonIndexed(); aro.rotateX(Math.PI / 2); aro.translate(e.x + 2.95, 3.05, zz); (grupo.estuco ||= []); pieza(grupo.estuco, aro, 0xe8601c); aro.dispose(); }
      for (const [y, color] of [[7.35, 0x1f58c0], [6.8, 0xf6f6f6], [6.25, 0x1f58c0]]) bloque(grupo, "estuco", e.x - 4.8, y, e.z - 1.83, e.x - 2.2, y + .55, e.z - 1.77, color);
    }
    if (!W.arena) for (const [x, z, w, d] of [[0, 0, 5, 630], [0, 0, 630, 5], [0, -64, 150, 4], [0, 70, 150, 4], [232, -35, 4, 70]]) {   // calles por tramos
      const largoX = w > d, n = Math.ceil((largoX ? w : d) / 2);
      for (let i = 0; i < n; i++) { const u = -(largoX ? w : d) / 2 + i * 2 + 1, cx = largoX ? x + u : x, cz = largoX ? z : z + u, a = largoX ? 1 : w / 2, b = largoX ? d / 2 : 1;
        if (W.casas.some(c => cx + a > c.x0 && cx - a < c.x1 && cz + b > c.z0 && cz - b < c.z1) || (W.aeropuertos || []).some(q => Math.abs(cx - q.x) < q.w / 2 + a && Math.abs(cz - q.z) < q.d / 2 + b)) continue;
        if (altura(cx, cz) > .05 || altura(cx + a, cz + b) > .05 || altura(cx - a, cz - b) > .05) continue;
        const alto = largoX ? .022 : .03;
        bloque(grupo, "asfalto", cx - a, 0, cz - b, cx + a, alto, cz + b, 0xffffff);
        if (i % 2 === 0) bloque(grupo, "estuco", cx - (largoX ? .6 : .08), alto, cz - (largoX ? .08 : .6), cx + (largoX ? .6 : .08), alto + .006, cz + (largoX ? .08 : .6), 0xf4d24a); }
    }
    for (const [tipo, l] of Object.entries(grupo)) { malla(fundir(l), SUP[tipo], padre, tipo !== "asfalto"); l.forEach(g => g.dispose()); }
  }

  // ---------------------------------------------------------------- tejados inclinados a 45 grados
  function tejado(grupo, q) {
    const {x0, x1, z0, z1, medio, eje, forma} = q, base = q.base + .17, alto = base + medio, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const cara = (tipo, pts, color, uvs) => {                      // poligono plano (3 o 4 vertices) con textura en metros
      const idx = pts.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2], pos = [], uv = [];
      for (const i of idx) { pos.push(...pts[i]); uv.push(uvs[i][0] / 2.4, uvs[i][1] / 2.4); }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); (grupo[tipo] ||= []); pieza(grupo[tipo], g, color); g.dispose();
    };
    const largoX = eje === "x", L0 = largoX ? x0 : z0, L1 = largoX ? x1 : z1, A0 = largoX ? z0 : x0, A1 = largoX ? z1 : x1, am = (A0 + A1) / 2;
    const P = (l, y, a) => largoX ? [l, y, a] : [a, y, l];
    const ordenar = (pts, uvs) => largoX ? [pts, uvs] : [[...pts].reverse(), [...uvs].reverse()];   // al girar el eje cambia el sentido de las caras
    const emitir = (tipo, pts, color, uvs) => cara(tipo, ...(([a, b]) => [a, color, b])(ordenar(pts, uvs)));
    const k = forma === "cuatro" ? medio : 0, r0 = L0 + k, r1 = L1 - k, s = medio * Math.SQRT2, largo = L1 - L0;
    emitir("teja", [P(L0, base, A0), P(r0, alto, am), P(r1, alto, am), P(L1, base, A0)], q.color, [[0, 0], [k, s], [largo - k, s], [largo, 0]]);
    emitir("teja", [P(L1, base, A1), P(r1, alto, am), P(r0, alto, am), P(L0, base, A1)], q.color, [[0, 0], [k, s], [largo - k, s], [largo, 0]]);
    const ancho = A1 - A0;
    if (forma === "cuatro") {
      emitir("teja", [P(L0, base, A1), P(r0, alto, am), P(L0, base, A0)], q.color, [[0, 0], [ancho / 2, s], [ancho, 0]]);
      emitir("teja", [P(L1, base, A0), P(r1, alto, am), P(L1, base, A1)], q.color, [[0, 0], [ancho / 2, s], [ancho, 0]]);
    } else for (const [l, sentido] of [[L0 + .5, 1], [L1 - .5, -1]]) {         // hastiales con ventana redonda
      const pts = [P(l, base - .17, A0 + .5), P(l, alto - .5, am), P(l, base - .17, A1 - .5)];
      if (sentido > 0) pts.reverse();
      emitir("estuco", pts, q.muro, sentido > 0 ? [[ancho, 0], [ancho / 2, medio], [0, 0]] : [[0, 0], [ancho / 2, medio], [ancho, 0]]);
      for (const [rad, g2, color] of [[.5, .06, 0xf1ece0], [.36, .09, 0x24415c]]) { const c = new T.CylinderGeometry(rad, rad, g2, 18).toNonIndexed(); if (largoX) c.rotateZ(Math.PI / 2); else c.rotateX(Math.PI / 2); c.translate(...P(l - sentido * .03, base + medio * .36, am)); (grupo.estuco ||= []); pieza(grupo.estuco, c, color); c.dispose(); }
    }
    cara("tablas", [[x0, base - .02, z0], [x1, base - .02, z0], [x1, base - .02, z1], [x0, base - .02, z1]], 0x8a6a4c, [[0, 0], [x1 - x0, 0], [x1 - x0, z1 - z0], [0, z1 - z0]]);       // alero visto desde abajo
    for (const [a, b, c, d] of [[x0 - .06, z0 - .06, x1 + .06, z0 + .06], [x0 - .06, z1 - .06, x1 + .06, z1 + .06], [x0 - .06, z0 + .06, x0 + .06, z1 - .06], [x1 - .06, z0 + .06, x1 + .06, z1 - .06]]) if (forma === "cuatro" || (largoX ? c - a > 1 : d - b > 1)) bloque(grupo, "tablas", a, base - .22, b, c, base + .04, d, 0xe8e0d0);   // canaleta
    const caballete = (a, b) => { const d = V(...b).sub(V(...a)), g = new T.CylinderGeometry(.13, .13, d.length() + .1, 8).toNonIndexed(); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); (grupo.teja ||= []); pieza(grupo.teja, g, new T.Color(q.color).multiplyScalar(.7).getHex()); g.dispose(); };
    if (r1 - r0 > .2) caballete(P(r0, alto, am), P(r1, alto, am));
    if (forma === "cuatro") for (const [r, l] of [[r0, L0], [r1, L1]]) for (const a of [A0, A1]) caballete(P(r, alto, am), P(l, base, a));
    const chx = largoX ? cx + (x1 - x0) * .22 : cx + medio * .42, chz = largoX ? cz + medio * .42 : cz + (z1 - z0) * .22;     // chimenea
    if (q.n % 2 === 0) { bloque(grupo, "ladrillo", chx - .35, base + medio * .35, chz - .35, chx + .35, alto + .55, chz + .35, 0xb86a50); bloque(grupo, "piedra", chx - .43, alto + .55, chz - .43, chx + .43, alto + .7, chz + .43, 0xb8b2a6); }
  }

  // ---------------------------------------------------------------- carros manejables
  const modelos = new Map(), cromo = new T.MeshStandardMaterial({vertexColors: true, roughness: .2, metalness: .8});
  function aeronave(tipo, color) {
    const g = new T.Group(), carroceria = new T.Group(); g.add(carroceria);
    const l = [], det = [], cr = [], helices = [], negro = 0x16181d;
    const barra = (lista, a, b, rad, col) => { const d = V(...b).sub(V(...a)), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())), m = V(...a).add(V(...b)).multiplyScalar(.5); pieza(lista, tubo(rad, rad, d.length(), 8), col, [m.x, m.y, m.z], [e.x, e.y, e.z]); };
    const helice = (x, y, z, eje, palas, largo, ancho, col) => { const h = new T.Group(); h.position.set(x, y, z); h.userData.eje = eje; const q = []; for (let i = 0; i < palas; i++) { const a = i * Math.PI * 2 / palas; if (eje === "y") pieza(q, redondo(largo, .035, ancho), col, [Math.cos(a) * largo / 2, 0, Math.sin(a) * largo / 2], [0, -a, 0]); else if (eje === "z") pieza(q, redondo(largo, ancho, .035), col, [Math.cos(a) * largo / 2, Math.sin(a) * largo / 2, 0], [0, 0, a]); else pieza(q, redondo(.035, largo, ancho), col, [0, Math.cos(a) * largo / 2, Math.sin(a) * largo / 2], [a, 0, 0]); } pieza(q, bola(ancho * .55), 0x3a3f48); malla(fundir(q), liso, h); carroceria.add(h); helices.push(h); };
    for (const x of [-.42, .42]) for (const z of [0, -.95]) { pieza(det, redondo(.5, .13, .46), 0x2a2420, [x, .5, z]); pieza(det, redondo(.5, .6, .12), 0x2a2420, [x, .82, z - .3], [-.12, 0, 0]); }
    if (tipo === "helicoptero") {
      pieza(l, redondo(1.7, .35, 2.6), color, [0, .36, -.4]); pieza(l, capsula(.62, .5), color, [0, .72, 1.25], [Math.PI / 2, 0, 0], [1.32, 1, .72]);
      pieza(det, new T.SphereGeometry(.78, 24, 14, 0, Math.PI * 2, 0, Math.PI * .5), 0x1c3a55, [0, .84, 1.55], [Math.PI * .43, 0, 0], [1.02, .82, .82]);
      pieza(l, redondo(1.66, .24, 2.5), color, [0, 2.12, -.35]); pieza(l, redondo(1.2, .42, 1.5), color, [0, 2.4, -.6]); pieza(l, redondo(1.7, 1.75, .45), color, [0, 1.25, -1.72]);
      for (const x of [-.8, .8]) { barra(cr, [x, .5, .85], [x, 2.05, .75], .05, 0x3a3f48); barra(cr, [x, .5, -.55], [x, 2.05, -.55], .04, 0x3a3f48); }
      pieza(l, tubo(.13, .42, 3.4, 12), color, [0, 1.55, -3.55], [Math.PI / 2, 0, 0]); pieza(l, redondo(.1, 1.25, .62), color, [0, 2.1, -5.05], [-.35, 0, 0]); pieza(l, redondo(1.7, .08, .45), color, [0, 1.55, -4.7]); pieza(det, redondo(.11, .22, .6), 0xf2f2f2, [0, 2.65, -5.24], [-.35, 0, 0]);
      for (const x of [-.95, .95]) { barra(cr, [x, .06, 1.9], [x, .06, -1.7], .065, 0x2a2d33); barra(cr, [x, .06, 1.9], [x, .3, 2.2], .065, 0x2a2d33); for (const z of [1.1, -1]) barra(cr, [x, .08, z], [x * .65, .42, z], .05, 0x2a2d33); }
      for (const x of [-.98, .98]) { pieza(l, redondo(.42, .12, .55), color, [x, .62, -1.45]); barra(det, [x * 1.1, .62, -1.5], [x * 1.1, .62, .1], .09, 0x3a3f48); }
      barra(cr, [0, 2.55, -.5], [0, 2.95, -.5], .09, 0x3a3f48); helice(0, 2.98, -.5, "y", 4, 4.1, .3, negro); helice(.2, 2.05, -5.12, "x", 4, .72, .13, negro);
      pieza(det, bola(.12), 0xff3020, [0, 2.82, -5.4]); pieza(det, tubo(.08, .08, .9, 10), 0x2a2d33, [0, .42, 2.25], [Math.PI / 2, 0, 0]);
    } else {
      const perfil = torno([[.001, -3.7], [.16, -3.45], [.38, -2.6], [.62, -1.4], [.72, 0], [.72, 1.4], [.62, 2.35], [.45, 2.8], [.001, 2.82]]);
      pieza(l, perfil, color, [0, .78, 0], [Math.PI / 2, 0, 0], [1.2, 1, .62]);
      pieza(det, redondo(1.15, .07, 1.9), 0x2a2d33, [0, 1.2, -.45]);
      for (const x of [-.82, .82]) pieza(l, redondo(.14, .24, 2.1), color, [x, 1.24, -.45]);
      pieza(det, new T.SphereGeometry(.6, 20, 10, 0, Math.PI * 2, 0, Math.PI * .45), 0x3a6a90, [0, 1.05, .75], [.75, 0, 0], [1.2, .85, .5]);
      for (const x of [-1, 1]) { pieza(l, redondo(3.7, .13, 1.35), color, [x * 2.6, .7, .35 - .12], [0, x * .09, x * .035]); pieza(det, redondo(.7, .15, 1.24), 0xd8261f, [x * 4.15, .76, .12], [0, x * .09, x * .035]); pieza(l, redondo(1.7, .1, .75), color, [x * 1.05, .9, -3.15], [0, x * .16, 0]); barra(det, [x * 1.7, .58, .55], [x * 1.7, .58, 1.35], .1, 0x2a2d33); pieza(det, capsula(.13, .8), 0x9aa2ac, [x * 2.6, .45, .3], [Math.PI / 2, 0, 0]); }
      pieza(l, redondo(.12, 1.5, .95), color, [0, 1.65, -3.15], [-.5, 0, 0]); pieza(det, redondo(.13, .3, .7), 0xd8261f, [0, 2.3, -3.5], [-.5, 0, 0]);
      pieza(l, tubo(.52, .62, .5, 22), 0x2a2d33, [0, .78, 2.98], [Math.PI / 2, 0, 0], [1.1, 1, .72]); pieza(det, new T.ConeGeometry(.22, .5, 16), 0xd8261f, [0, .78, 3.5], [Math.PI / 2, 0, 0]);
      helice(0, .78, 3.34, "z", 3, 1.45, .22, negro);
      for (const [x, z] of [[-.85, .9], [.85, .9], [0, -2.9]]) { barra(cr, [x * .6, .55, z], [x, .2, z], .05, 0x9aa2ac); pieza(det, new T.TorusGeometry(.17, .09, 8, 16), negro, [x, .24, z], [0, Math.PI / 2, 0]); }
    }
    for (const [lista, m] of [[l, pintura], [det, liso], [cr, cromo]]) if (lista.length) malla(fundir(lista), m, carroceria);
    return {g, carroceria, ruedas: [], fuego: new T.Group(), helices};
  }
  function volador(color) {                                       // carro deportivo con turbinas
    const v = vehiculo("deportivo", color), helices = [], q = [], brillo = [];
    for (const x of [-1.5, 1.5]) for (const z of [1.15, -1.2]) {
      pieza(q, new T.TorusGeometry(.55, .13, 10, 26), 0x2a2d33, [x, .72, z], [Math.PI / 2, 0, 0]); pieza(q, redondo(.55, .1, .24), color, [x * .72, .72, z]);
      pieza(brillo, new T.TorusGeometry(.5, .035, 8, 26), 0x6ee8ff, [x, .59, z], [Math.PI / 2, 0, 0]);
      const h = new T.Group(); h.position.set(x, .72, z); h.userData.eje = "y"; const w = []; for (let i = 0; i < 5; i++) { const a = i * 1.257; pieza(w, redondo(.46, .03, .13), 0xc8ced6, [Math.cos(a) * .24, 0, Math.sin(a) * .24], [.25, -a, 0]); } pieza(w, bola(.1), 0x16181d); malla(fundir(w), cromo, h); v.carroceria.add(h); helices.push(h);
    }
    malla(fundir(q), pintura, v.carroceria); malla(fundir(brillo), new T.MeshBasicMaterial({vertexColors: true}), v.carroceria, false);
    return {...v, helices};
  }
  function paracaidas(color) {
    const g = new T.Group(), l = [];
    for (let i = 0; i < 12; i++) { const x = new T.SphereGeometry(2.3, 4, 9, i * Math.PI / 6, Math.PI / 6, 0, 1.05); pieza(l, x, i % 2 ? 0xf2efe6 : color, [0, 3.1, 0], [0, 0, 0], [1.05, .74, 1]); x.dispose(); }
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2, arriba = V(Math.cos(a) * 2.08, 3.95, Math.sin(a) * 1.98), abajo = V(Math.cos(a) > 0 ? .24 : -.24, 1.45, -.12), d = abajo.clone().sub(arriba), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())), m = arriba.add(abajo).multiplyScalar(.5); pieza(l, tubo(.011, .011, d.length(), 4), 0x2a2a2a, [m.x, m.y, m.z], [e.x, e.y, e.z]); }
    malla(fundir(l), hojas, g); return g;
  }

  function militar(tipo, color) {                                 // caza, carro blindado y tanque
    const g = new T.Group(), carroceria = new T.Group(); g.add(carroceria);
    const l = [], det = [], cr = [], negro = 0x16181d, oscuro = 0x30343a;
    const caja = (lista, w, h, d, col, pos, rot) => pieza(lista, redondo(w, h, d), col, pos, rot);
    const armar = (grupo) => { for (const [lista, m] of [[l, pintura], [det, liso], [cr, cromo]]) { if (lista.length) malla(fundir(lista), m, grupo); lista.length = 0; } };
    const fuego = new T.Group(), llama = (x, y, z, r, largo, col) => { const f = new T.Mesh(new T.ConeGeometry(r, largo, 12), new T.MeshBasicMaterial({color: col, transparent: true, opacity: .85, depthWrite: false})); f.rotation.x = -Math.PI / 2; f.position.set(x, y, z - largo / 2); fuego.add(f); }; fuego.visible = false;
    const ruedas = [];
    if (tipo === "caza") {
      const ala = (pts, y, grueso, col, lista = l) => { const f = new T.Shape(); f.moveTo(pts[0][0], -pts[0][1]); for (const q of pts.slice(1)) f.lineTo(q[0], -q[1]); f.closePath(); const geo = new T.ExtrudeGeometry(f, {depth: grueso, bevelThickness: .03, bevelSize: .03, bevelSegments: 2}); geo.rotateX(-Math.PI / 2); pieza(lista, geo, col, [0, y, 0]); geo.dispose(); };
      pieza(l, torno([[.001, -3.4], [.34, -3.3], [.55, -2.2], [.62, -.2], [.55, 1.3], [.4, 2.5], [.22, 3.6], [.001, 4.5]]), color, [0, .92, 0], [Math.PI / 2, 0, 0], [1.15, 1, .8]);
      pieza(det, new T.ConeGeometry(.16, .8, 16), oscuro, [0, .92, 4.55], [Math.PI / 2, 0, 0]);
      for (const s of [1, -1]) { ala([[.45 * s, 1.5], [3.9 * s, -1.5], [3.9 * s, -2.1], [.5 * s, -2.2]], .82, .09, color); ala([[.5 * s, -2.4], [2 * s, -3.45], [2 * s, -3.85], [.45 * s, -3.4]], .86, .07, color);
        pieza(l, redondo(.09, 1.35, .95), color, [.62 * s, 1.75, -2.85], [-.55, 0, -.24 * s]); pieza(det, redondo(.1, .28, .55), 0xd8261f, [.75 * s, 2.26, -3.18], [-.55, 0, -.24 * s]);
        caja(l, .42, .55, 2.5, color, [.62 * s, .82, -.35]); caja(det, .34, .42, .12, negro, [.62 * s, .82, .92]);
        pieza(det, capsula(.09, 1.25), 0xe8e8ea, [2.5 * s, .6, -1.2], [Math.PI / 2, 0, 0]); pieza(det, new T.ConeGeometry(.09, .3, 10), 0xd8261f, [2.5 * s, .6, -.35], [Math.PI / 2, 0, 0]);
        pieza(det, capsula(.09, 1.25), 0xe8e8ea, [3.93 * s, .86, -1.8], [Math.PI / 2, 0, 0]);
        pieza(cr, tubo(.3, .36, .55, 18), 0x6a707a, [.31 * s, .9, -3.55], [Math.PI / 2, 0, 0]); pieza(det, tubo(.23, .23, .1, 16), 0x201008, [.31 * s, .9, -3.82], [Math.PI / 2, 0, 0]);
        llama(.31 * s, .9, -3.85, .24, 2.2, 0xff8a28); llama(.31 * s, .9, -3.85, .13, 1.5, 0x9fe0ff);
        pieza(cr, tubo(.05, .05, .6, 8), 0x9aa2ac, [.7 * s, .42, -1.1]); pieza(det, new T.TorusGeometry(.15, .08, 8, 16), negro, [.7 * s, .22, -1.1], [0, Math.PI / 2, 0]); }
      pieza(det, bola(.42, 22, 14), 0x2a5a86, [0, 1.32, 1.45], [0, 0, 0], [.85, .72, 2.2]);
      pieza(cr, tubo(.045, .045, .7, 8), 0x9aa2ac, [0, .38, 2.3]); pieza(det, new T.TorusGeometry(.12, .07, 8, 16), negro, [0, .19, 2.3], [0, Math.PI / 2, 0]);
      armar(carroceria); carroceria.add(fuego); return {g, carroceria, ruedas, fuego, helices: []};
    }
    const rueda = (x, y, z, radio, ancho) => { const eje = new T.Group(); eje.position.set(x, y, z); g.add(eje); const giro = new T.Group(); eje.add(giro); const q = [], aro = []; pieza(q, tubo(radio, radio, ancho, 18), negro, [0, 0, 0], [0, 0, Math.PI / 2]); pieza(aro, tubo(radio * .55, radio * .55, ancho + .05, 14), color, [0, 0, 0], [0, 0, Math.PI / 2]); for (let i = 0; i < 4; i++) pieza(aro, redondo(ancho + .08, .09, radio * 1.1), oscuro, [0, 0, 0], [i * Math.PI / 4, 0, 0]); malla(fundir(q), liso, giro); malla(fundir(aro), pintura, giro); ruedas.push(giro); };
    const torreta = new T.Group(), canon = new T.Group(); let metra = null;
    const metralleta = (y) => { const m = new T.Group(); m.position.set(0, y, 0); const q = []; pieza(q, tubo(.09, .12, .35, 10), oscuro, [0, .12, 0]); pieza(q, redondo(.24, .22, .6), negro, [0, .36, .05]); pieza(q, tubo(.045, .045, 1.2, 10), negro, [0, .38, .85], [Math.PI / 2, 0, 0]); pieza(q, redondo(.18, .22, .26), 0x6a6030, [.22, .32, 0]); pieza(q, redondo(.8, .5, .07), color, [0, .42, .28]); malla(fundir(q), liso, m); return m; };
    if (tipo === "blindado") {
      caja(l, 2.05, .75, 4.1, color, [0, .95, 0]); caja(l, 1.9, .72, 2.5, color, [0, 1.62, -.65]); caja(l, 1.9, .12, .95, color, [0, 1.5, .85], [.62, 0, 0]);
      caja(l, 1.95, .4, .55, color, [0, .85, 2.12], [-.5, 0, 0]);
      caja(det, 1.5, .26, .06, 0x1c3a55, [0, 1.62, .9], [-.9, 0, 0]); for (const x of [-.96, .96]) for (const z of [-.05, -1.05]) caja(det, .05, .26, .62, 0x1c3a55, [x, 1.74, z]);
      for (const x of [-1.08, 1.08]) { caja(det, .16, .14, 3.9, oscuro, [x, .62, 0]); for (const z of [1.35, -.1, -1.45]) pieza(l, new T.TorusGeometry(.56, .1, 8, 18, Math.PI), color, [x, .56, z], [0, Math.PI / 2, 0], [1, 1, 1.8]); }
      for (const x of [-.68, .68]) { pieza(det, bola(.13), 0xfff3c4, [x, 1.05, 2.12], [0, 0, 0], [1.2, .8, .5]); caja(det, .3, .14, .08, 0xe0302a, [x, 1.15, -2.07]); }
      caja(det, 2.1, .2, .2, negro, [0, .6, 2.28]); caja(det, .7, .6, .14, oscuro, [0, 1.15, -2.12]); pieza(cr, tubo(.02, .02, 1.5, 6), 0x20242a, [.75, 2.7, -1.75]);
      armar(carroceria);
      torreta.position.set(0, 2, -.55); carroceria.add(torreta); const q = []; pieza(q, tubo(.62, .74, .34, 18), color, [0, .15, 0]); pieza(q, new T.TorusGeometry(.62, .05, 8, 24), oscuro, [0, .32, 0], [Math.PI / 2, 0, 0]); malla(fundir(q), pintura, torreta);
      canon.position.set(0, .3, 0); torreta.add(canon); canon.add(metralleta(0));
      for (const x of [1.1, -1.1]) for (const z of [1.35, -.1, -1.45]) rueda(x, .48, z, .48, .36);
    } else {
      caja(l, 2.1, .62, 4.5, color, [0, .92, 0]); caja(l, 2.1, .16, 1.15, color, [0, 1.02, 2.35], [.55, 0, 0]); caja(l, 2.1, .3, .7, color, [0, .78, -2.4], [.35, 0, 0]);
      for (const x of [-1.32, 1.32]) { caja(det, .66, .3, 4.7, negro, [x, .16, 0]); caja(det, .66, .18, 4.3, negro, [x, .98, 0]); for (const z of [2.32, -2.32]) pieza(det, tubo(.46, .46, .66, 16), negro, [x, .55, z], [0, 0, Math.PI / 2]);
        for (let z = -2.4; z <= 2.4; z += .3) { caja(det, .72, .06, .1, 0x2a2d33, [x, 0.02, z]); caja(det, .72, .05, .1, 0x2a2d33, [x, 1.08, z * .92]); }
        caja(l, .74, .13, 4.9, color, [x, 1.18, 0]); caja(l, .1, .38, 3.9, color, [x * 1.28, .96, -.1]); }
      for (let x = -.7; x <= .7; x += .35) caja(det, .2, .05, .8, oscuro, [x, 1.25, -1.75]); caja(det, .55, .5, 1.4, 0x6a5a34, [1.32, 1.46, -1.5]);
      for (const x of [-.75, .75]) pieza(det, bola(.12), 0xfff3c4, [x, 1.18, 2.52], [0, 0, 0], [1.2, .8, .6]);
      armar(carroceria);
      torreta.position.set(0, 1.25, -.25); carroceria.add(torreta); const q = [];
      pieza(q, tubo(.88, 1.12, .68, 8), color, [0, .36, -.05], [0, Math.PI / 8, 0], [1, 1, 1.18]); pieza(q, redondo(1.45, .5, .8), color, [0, .36, -1.1]); pieza(q, tubo(.34, .38, .16, 14), color, [-.4, .77, -.35]); pieza(q, redondo(.3, .2, .24), oscuro, [.45, .78, .35]);
      malla(fundir(q), pintura, torreta);
      canon.position.set(0, .45, .75); torreta.add(canon); const c = []; pieza(c, redondo(.75, .45, .45), color, [0, 0, .15]); pieza(c, tubo(.13, .15, 3.3, 14), color, [0, 0, 1.95], [Math.PI / 2, 0, 0]); pieza(c, tubo(.19, .19, .5, 14), color, [0, 0, 2.2], [Math.PI / 2, 0, 0]); pieza(c, tubo(.2, .2, .34, 14), oscuro, [0, 0, 3.7], [Math.PI / 2, 0, 0]); malla(fundir(c), pintura, canon);
      metra = metralleta(.82); metra.position.set(-.4, .82, -.35); torreta.add(metra);
    }
    carroceria.add(fuego); return {g, carroceria, ruedas: tipo === "blindado" ? [ruedas[0], ruedas[3], ruedas[1], ruedas[4], ruedas[2], ruedas[5]] : ruedas, fuego, torreta, canon, metra};
  }

  function calcomania(w, h, dibujo) {                            // etiqueta pintada en un lienzo
    const c = document.createElement("canvas"); c.width = Math.round(w * 640); c.height = Math.round(h * 640); const g = c.getContext("2d"); dibujo(g, c.width, c.height);
    const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
    return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({map: tx, transparent: true, alphaTest: .3, roughness: .45, side: T.FrontSide}));
  }
  const pulpo = (g, x, y, r) => {                                 // pulpito lila de las calcomanias
    g.strokeStyle = g.fillStyle = "#9b86ff"; g.lineCap = "round"; g.lineWidth = r * .34;
    for (const [a, b, c, d] of [[-.7, .6, -1.25, 1.35], [-.28, .7, -.5, 1.55], [.28, .7, .5, 1.55], [.7, .6, 1.25, 1.35]]) { g.beginPath(); g.moveTo(x + a * r * .7, y + b * r * .6); g.quadraticCurveTo(x + a * r * .75, y + d * r * .95, x + c * r, y + d * r * .86); g.stroke(); }
    g.beginPath(); g.ellipse(x, y, r, r * .95, 0, 0, 7); g.fill();
    for (const s of [-1, 1]) { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x + s * r * .27, y - r * .05, r * .22, r * .28, 0, 0, 7); g.fill(); g.fillStyle = "#17102c"; g.beginPath(); g.arc(x + s * r * .27, y + r * .01, r * .11, 0, 7); g.fill(); }
    g.strokeStyle = "#3a2a78"; g.lineWidth = r * .07; g.beginPath(); g.arc(x, y + r * .24, r * .2, .25, 2.9); g.stroke();
  };
  function motorista(tinte = null) {                              // moto deportiva; sin tinte es la morada del NPC con su piloto
    const persona = tinte === null, g = new T.Group(), cuerpo = new T.Group(); g.add(cuerpo);
    const morado = persona ? 0x5a14b8 : tinte, claro = persona ? 0x7a2ae0 : new T.Color(tinte).offsetHSL(0, 0, .1).getHex(), negro = 0x121216, gris = 0x2c2e35, piel = 0xc8906c, pelo = 0x14100e, camisa = 0x18181c, pantalon = 0x101014;
    const l = [], det = [], cr = [], ropa = [];
    const perfil = (lista, pts, ancho, bisel, col, x = 0) => { const f = new T.Shape(); f.moveTo(...pts[0]); for (const q of pts.slice(1)) f.quadraticCurveTo(q[0], q[1], q[2] ?? q[0], q[3] ?? q[1]); f.closePath(); const geo = new T.ExtrudeGeometry(f, {depth: ancho, bevelThickness: bisel, bevelSize: bisel, bevelSegments: 3, curveSegments: 12}); geo.translate(0, 0, -ancho / 2); geo.rotateY(-Math.PI / 2); pieza(lista, geo, col, [x, 0, 0]); geo.dispose(); };
    const barra = (lista, a, b, rad, col, rad2 = rad) => { const d = V(...b).sub(V(...a)), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())), m = V(...a).add(V(...b)).multiplyScalar(.5); pieza(lista, tubo(rad2, rad, d.length(), 12), col, [m.x, m.y, m.z], [e.x, e.y, e.z]); pieza(lista, bola(rad, 12, 10), col, a); pieza(lista, bola(rad2, 12, 10), col, b); };
    // carenado
    perfil(l, [[.98, .78], [.96, .96, .7, 1.0], [.5, 1.03, .38, .94], [.42, .76], [.62, .7], [.88, .68, .98, .78]], .3, .055, morado);                      // frente
    perfil(l, [[.62, .76], [.4, .86, .2, .84], [-.05, .66], [-.12, .34], [.1, .26, .34, .38], [.56, .56, .62, .76]], .34, .05, morado);                   // costados
    perfil(l, [[.42, .92], [.3, 1.07, .08, 1.04], [-.14, .96, -.2, .84], [.1, .76], [.42, .92]], .24, .06, claro);                                        // tanque
    perfil(l, [[-.5, .82], [-.8, .9, -1.04, 1.04], [-1.02, .94], [-.84, .76, -.5, .68], [-.5, .82]], .16, .045, morado);                                  // cola
    perfil(det, [[-.08, .87], [-.28, .8, -.5, .86], [-.78, .95], [-.74, .87], [-.5, .76, -.14, .76], [-.08, .87]], .2, .03, negro);                       // asiento
    perfil(det, [[.34, .38], [.16, .2, -.05, .19], [-.32, .24], [-.18, .36], [.34, .38]], .26, .035, negro);                                              // quilla
    perfil(det, [[.25, .72], [-.3, .7], [-.34, .4], [-.1, .28], [.2, .36], [.25, .72]], .24, .03, gris);                                                  // motor
    for (const x of [-.17, .17]) { pieza(cr, tubo(.11, .11, .05, 18), 0x3c4048, [x, .43, -.08], [0, 0, Math.PI / 2]); for (let i = 0; i < 5; i++) pieza(det, redondo(.04, .018, .3), 0x1c1e24, [x * .95, .55 + i * .035, .04]); barra(det, [x * .75, .62, -.2], [x * .7, .4, -.72], .035, negro); barra(det, [x * .5, .84, -.1], [x * .7, .45, -.28], .03, negro); }
    barra(cr, [.12, .3, .32], [.16, .24, -.1], .038, 0xb8a88c); barra(cr, [.16, .24, -.1], [.2, .36, -.56], .05, 0xb8a88c, .062); barra(cr, [.2, .36, -.56], [.2, .46, -.9], .075, 0x8c8f96, .068);
    // suspension, manubrio, luces y espejos
    for (const x of [-.1, .1]) { barra(det, [x, .4, .74], [x, .62, .67], .033, gris); barra(cr, [x, .62, .67], [x, 1.0, .47], .027, 0x30343c); }
    perfil(l, [[1.0, .6], [.9, .87, .66, .86], [.48, .76], [.56, .74], [.72, .8, .86, .74], [.94, .68, 1.0, .6]], .13, .02, claro);                      // guardafango delantero
    barra(det, [-.34, 1.06, .42], [.34, 1.06, .42], .018, negro); for (const x of [-.34, .34]) { barra(det, [x * .82, 1.06, .42], [x * 1.12, 1.055, .41], .029, negro); barra(cr, [x * .8, 1.085, .5], [x * 1.14, 1.07, .47], .009, 0xd0d4da); }
    for (const s of [-1, 1]) { pieza(det, bola(.1, 18, 12), 0xdfeaf2, [s * .082, .835, .978], [.2, s * .45, s * .28], [.9, .42, .42]); barra(det, [s * .2, .98, .72], [s * .37, 1.08, .68], .016, negro); pieza(det, redondo(.17, .09, .045), negro, [s * .42, 1.09, .68], [0, s * .25, s * .12]); pieza(det, bola(.035), 0xff9a20, [s * .13, .86, -.98], [0, 0, 0], [1.4, .7, 1]); }
    pieza(det, redondo(.13, .07, .05), 0xe0242c, [0, .97, -1.06]); barra(det, [0, .84, -.96], [0, .66, -1.12], .016, negro); pieza(det, redondo(.19, .11, .015), 0xcfd2d8, [0, .62, -1.13], [-.4, 0, 0]);
    // ---- persona: camisa y pantalon negros
    for (const s of [-1, 1]) { barra(ropa, [s * .13, .95, -.28], [s * .235, .83, .14], .095, pantalon, .072); barra(ropa, [s * .235, .83, .14], [s * .23, .42, -.06], .072, pantalon, .052);
      pieza(ropa, redondo(.115, .085, .24), 0x1b1b20, [s * .235, .37, -.01], [-.12, 0, 0]); barra(det, [s * .15, .35, -.01], [s * .29, .35, -.01], .014, 0x8a8e96); }
    barra(ropa, [0, .95, -.28], [0, 1.15, -.2], .15, pantalon, .14); barra(ropa, [0, 1.12, -.21], [0, 1.43, -.07], .152, camisa, .165);
    barra(ropa, [-.17, 1.43, -.08], [.17, 1.43, -.08], .082, camisa);
    pieza(ropa, tubo(.062, .078, .07, 14), camisa, [0, 1.52, -.04], [.3, 0, 0]); for (const s of [-1, 1]) pieza(ropa, redondo(.075, .016, .075), 0xdfe2ea, [s * .052, 1.515, .035], [.55, s * .55, s * .3]);
    for (let i = 0; i < 4; i++) pieza(ropa, bola(.011), 0x50525c, [0, 1.43 - i * .075, .088 - i * .035]);
    // cabeza: pelo corto negro peinado de lado y lentes
    barra(ropa, [0, 1.5, -.05], [0, 1.58, -.025], .045, piel);
    pieza(ropa, bola(.128, 28, 20), piel, [0, 1.69, 0], [0, 0, 0], [.98, 1.08, .98]);
    pieza(ropa, new T.SphereGeometry(.14, 28, 16, 0, Math.PI * 2, 0, Math.PI * .52), pelo, [0, 1.71, -.012], [-.5, 0, 0], [1.02, 1.06, 1.04]);
    pieza(ropa, bola(.1, 20, 14), pelo, [-.025, 1.805, .05], [.3, .2, .28], [1.2, .46, .95]); pieza(ropa, bola(.07, 16, 12), pelo, [.065, 1.795, .055], [.25, -.2, -.5], [1.05, .4, .9]);
    for (const s of [-1, 1]) { pieza(ropa, bola(.03), piel, [s * .125, 1.675, -.005], [0, 0, 0], [.55, 1, .8]); pieza(ropa, bola(.052, 14, 10), pelo, [s * .103, 1.74, -.035], [0, 0, 0], [.55, 1.1, 1.25]);
      pieza(ropa, bola(.017, 12, 8), 0xf6f2ee, [s * .045, 1.695, .113], [0, 0, 0], [1.15, .75, .5]); pieza(ropa, bola(.0095, 10, 8), 0x2a170e, [s * .045, 1.695, .123]);
      pieza(ropa, redondo(.05, .009, .012), pelo, [s * .046, 1.728, .116], [0, s * .18, -s * .05]);
      const marco = 0x241a1c; for (const [w, h, x, y] of [[.074, .0085, 0, .0235], [.074, .007, 0, -.0235], [.0085, .052, -.0355, 0], [.0085, .052, .0355, 0]]) pieza(ropa, redondo(w, h, .008), marco, [s * .047 + x, 1.695 + y, .136 - Math.abs(s * .047 + x) * .09], [0, s * .1, 0]);
      barra(ropa, [s * .082, 1.713, .128], [s * .126, 1.7, .01], .0042, marco); }
    pieza(ropa, redondo(.022, .008, .008), 0x241a1c, [0, 1.705, .137]); pieza(ropa, bola(.018, 12, 10), piel, [0, 1.662, .124], [0, 0, 0], [.85, 1, .9]);
    pieza(ropa, new T.TorusGeometry(.029, .0055, 6, 16, Math.PI * .72), 0x9a4a46, [0, 1.65, .108], [0, 0, Math.PI * 1.14]);
    const brazoDe = (lista, s) => { barra(lista, [s * .21, 1.42, -.08], [s * .31, 1.22, .1], .066, camisa, .052); barra(lista, [s * .31, 1.22, .1], [s * .315, 1.14, .24], .052, camisa, .043); barra(lista, [s * .315, 1.14, .24], [s * .325, 1.075, .39], .037, piel, .029); pieza(lista, bola(.045, 12, 10), piel, [s * .33, 1.072, .42], [0, 0, 0], [1, .8, 1.15]); };
    brazoDe(ropa, -1);
    if (!persona) ropa.length = 0;
    for (const [lista, m] of [[l, pintura], [det, liso], [cr, cromo], [ropa, liso]]) if (lista.length) malla(fundir(lista), m, cuerpo);
    const brazo = new T.Group(); if (persona) { const q = []; brazoDe(q, 1); malla(fundir(q), liso, brazo); } cuerpo.add(brazo);
    const saludo = new T.Group(); saludo.position.set(.21, 1.42, -.08); { const q = []; barra(q, [0, 0, 0], [.2, .02, .03], .066, camisa, .052); barra(q, [.2, .02, .03], [.3, .22, .06], .05, camisa, .038); barra(q, [.3, .22, .06], [.32, .3, .07], .03, piel, .027); pieza(q, bola(.05, 12, 10), piel, [.325, .35, .075], [0, 0, 0], [1, 1.15, .6]); malla(fundir(q), liso, saludo); } saludo.visible = false; cuerpo.add(saludo);
    const parabrisas = new T.Mesh(new T.SphereGeometry(.3, 24, 12, Math.PI * .28, Math.PI * .44, Math.PI * .16, Math.PI * .34), new T.MeshStandardMaterial({color: 0x20242c, transparent: true, opacity: .66, roughness: .08, metalness: .5, side: T.DoubleSide}));
    parabrisas.position.set(0, .9, .5); parabrisas.rotation.x = -.55; parabrisas.scale.set(.85, 1.25, 1.05); cuerpo.add(parabrisas);
    // llantas con aro morado y discos
    const ruedas = [];
    for (const [z, ancho] of [[.74, .095], [-.74, .13]]) { const r = new T.Group(); r.position.set(0, .36, z); cuerpo.add(r); const goma = [], aro = [], plata = [];
      pieza(goma, new T.TorusGeometry(.265, .095, 16, 36), negro, [0, 0, 0], [0, Math.PI / 2, 0], [1, 1, ancho / .095]);
      for (const s of [-1, 1]) pieza(aro, new T.TorusGeometry(.2, .011, 8, 36), persona ? 0x8a2cf0 : claro, [s * ancho * .62, 0, 0], [0, Math.PI / 2, 0]);
      pieza(goma, new T.TorusGeometry(.19, .022, 8, 32), gris, [0, 0, 0], [0, Math.PI / 2, 0]); for (let i = 0; i < 6; i++) for (const d of [-.09, .09]) pieza(goma, redondo(.03, .2, .018), gris, [0, Math.cos(i * 1.047 + d) * .1, Math.sin(i * 1.047 + d) * .1], [i * 1.047 + d, 0, 0]);
      for (const s of z > 0 ? [-1, 1] : [1]) { pieza(plata, new T.TorusGeometry(.13, .022, 4, 30), 0xb4b8c0, [s * .075, 0, 0], [0, Math.PI / 2, 0], [1, 1, .35]); for (let i = 0; i < 6; i++) pieza(plata, redondo(.008, .12, .022), 0x70747c, [s * .075, Math.cos(i * 1.047) * .07, Math.sin(i * 1.047) * .07], [i * 1.047, 0, 0]); }
      pieza(plata, tubo(.045, .045, ancho * 2.2, 14), 0x50545c, [0, 0, 0], [0, 0, Math.PI / 2]);
      malla(fundir(goma), liso, r); malla(fundir(aro), new T.MeshStandardMaterial({vertexColors: true, roughness: .35, metalness: .4, emissive: persona ? 0x2a0860 : 0}), r); malla(fundir(plata), cromo, r); ruedas.push(r); }
    // calcomanias a los dos lados y al frente
    const letra = (g2, txt, x, y, tam, estilo = "800", ancho) => { g2.font = `${estilo} ${tam}px system-ui, Arial`; g2.fillStyle = "#fff"; g2.textAlign = "center"; g2.fillText(txt, x, y, ancho); };
    for (const s of persona ? [-1, 1] : []) {
      const poner = (m, x, y, z) => { m.position.set(s * x, y, z); m.rotation.y = s * Math.PI / 2; cuerpo.add(m); };
      poner(calcomania(.42, .46, (c, w, h) => { c.fillStyle = "#2a0a56"; c.beginPath(); c.moveTo(w * .08, 0); c.lineTo(w, h * .04); c.lineTo(w * .68, h); c.lineTo(w * .2, h * .86); c.closePath(); c.fill(); letra(c, "kira.", w * .52, h * .23, h * .22, "900", w * .8); letra(c, "Learning", w * .53, h * .39, h * .145, "800", w * .78); pulpo(c, w * .5, h * .62, h * .15); }), .228, .53, .24);
      poner(calcomania(.3, .12, (c, w, h) => { c.fillStyle = "#0e0a18"; c.beginPath(); c.moveTo(0, h * .1); c.lineTo(w, h * .25); c.lineTo(w * .82, h); c.lineTo(w * .1, h * .85); c.closePath(); c.fill(); letra(c, "Ninja", w * .46, h * .58, h * .52, "italic 700", w * .7); c.font = `italic 900 ${h * .28}px system-ui`; c.fillStyle = "#b47cff"; c.fillText("650", w * .66, h * .86); }), .212, .88, .6);
      poner(calcomania(.38, .085, (c, w, h) => letra(c, "Kawasaki", w / 2, h * .76, h * .82, "900", w * .96)), .216, .275, .02);
      poner(calcomania(.11, .11, (c, w, h) => pulpo(c, w / 2, h * .36, h * .26)), .09, .76, .74);
    }
    if (persona) { const nariz = calcomania(.14, .14, (c, w, h) => pulpo(c, w / 2, h * .36, h * .27)); nariz.position.set(0, .745, 1.05); nariz.rotation.x = .12; cuerpo.add(nariz); }
    g.scale.setScalar(1.12);
    return {g, cuerpo, ruedas, brazo, saludo};
  }

  const LIBREAS = [
    {nombre: "Teresita", lema: "La Reyna de Rampa", techo: "PALACIOS DYNASTY", base: "#f4f3fa", a: "#2438d8", b: "#8a3ae0", c: "#38b8ff", rutas: "San José · San Jacinto · Soyapango", num: "12", neon: 0x7a4aff, asiento: 0x4a2a9a, estilo: "olas"},
    {nombre: "Santos Carlos", lema: "El Consentido", techo: "SANTOS CARLOS 44", base: "#f7f9fc", a: "#0a4ac8", b: "#0a2a78", c: "#35a8ee", rutas: "San Rafael · El Carmen · Cojutepeque", num: "44", neon: 0x20a8ff, asiento: 0x14428a, estilo: "llamas"},
    {nombre: "La Bendecida", lema: "Dios guía mi camino", techo: "EL REY DEL CAMINO", base: "#fbf6ee", a: "#d8141c", b: "#8a0a2a", c: "#ffa818", rutas: "Centro · Redondel · Villa Sur", num: "7", neon: 0xff3a20, asiento: 0x8a1420, estilo: "llamas"}];
  function adornos(L, espejo) {                                  // los dibujos del costado
    return (g, w, h) => {
      g.fillStyle = L.base; g.fillRect(0, 0, w, h); g.save(); if (espejo) { g.translate(w, 0); g.scale(-1, 1); }
      const franja = (color, y, alto, fase, largo) => { g.fillStyle = color; g.beginPath(); if (L.estilo === "olas") { g.moveTo(0, h * (y + alto)); for (let i = 0; i <= 40; i++) { const x = i / 40; g.lineTo(x * w * largo, h * (y + Math.sin(x * 11 + fase) * .17 * (1 - x * .3))); } for (let i = 40; i >= 0; i--) { const x = i / 40; g.lineTo(x * w * largo, h * (y + alto * (1 - x) + Math.sin(x * 11 + fase) * .17 * (1 - x * .3) + .02)); } } else { g.moveTo(w * largo, h); g.lineTo(w * largo, h * (y + alto)); for (let i = 0; i < 6; i++) { const x = largo - i * largo / 6; g.quadraticCurveTo(w * (x - .02), h * (y + .3), w * (x - .13), h * (y - .22 + (i % 2) * .2 + fase * .04)); g.quadraticCurveTo(w * (x - .08), h * (y + .35), w * (x - largo / 6), h * (y + alto)); } g.lineTo(0, h); } g.closePath(); g.fill(); };
      franja(L.c, .3, .5, 0, 1); franja(L.a, .48, .42, 1.4, .94); franja(L.b, .7, .3, 3.1, .86);
      g.strokeStyle = "#fff"; g.lineWidth = h * .018; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, h * (.9 - k * .13)); g.bezierCurveTo(w * .3, h * (.2 + k * .1), w * .55, h * (1.05 - k * .12), w * (.8 + k * .05), h * (.35 + k * .1)); g.stroke(); }
      g.fillStyle = L.a; g.fillRect(0, 0, w, h * .045); g.fillStyle = L.c; g.fillRect(0, h * .06, w, h * .03); g.restore();
      g.textAlign = "center"; g.lineJoin = "round"; g.font = `italic 900 ${h * .3}px Georgia, serif`; g.lineWidth = h * .05; g.strokeStyle = L.b; g.strokeText(L.num, w * (espejo ? .83 : .17), h * .4); g.fillStyle = "#fff"; g.fillText(L.num, w * (espejo ? .83 : .17), h * .4);
    };
  }
  function rotulo(texto, L, fondo, estilo, tam = .72) { return (g, w, h) => { if (fondo) { const d = g.createLinearGradient(0, 0, w, 0); d.addColorStop(0, L.b); d.addColorStop(.5, L.a); d.addColorStop(1, L.b); g.fillStyle = d; g.fillRect(0, 0, w, h); g.strokeStyle = L.c; g.lineWidth = h * .07; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(w * k / 8 - h, h); g.quadraticCurveTo(w * k / 8, h * .1, w * k / 8 + h * 1.4, 0); g.stroke(); } } g.font = `${estilo} ${h * tam}px "Brush Script MT", "Segoe Script", Georgia, cursive`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = h * .16; g.strokeStyle = fondo ? "#0a0a2a" : "#fff"; g.strokeText(texto, w / 2, h * .54, w * .94); g.fillStyle = fondo ? "#fff" : L.a; g.fillText(texto, w / 2, h * .54, w * .94); }; }
  function coaster(variante) {                                   // microbus tipo coaster, tuneado y con interior
    const L = LIBREAS[variante % LIBREAS.length], g = new T.Group(), carroceria = new T.Group(); g.add(carroceria);
    const base = new T.Color(L.base).getHex(), ca = new T.Color(L.a).getHex(), cb = new T.Color(L.b).getHex(), cc = new T.Color(L.c).getHex(), negro = 0x14151a, l = [], det = [], cr = [], dentro = [];
    const caja = (lista, x0, y0, z0, x1, y1, z1, color) => { const q = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); pieza(lista, q, color, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]); q.dispose(); };
    const barra = (lista, p, q, rad, color) => { const d = V(...q).sub(V(...p)), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())), m = V(...p).add(V(...q)).multiplyScalar(.5); pieza(lista, tubo(rad, rad, d.length(), 8), color, [m.x, m.y, m.z], [e.x, e.y, e.z]); };
    // carroceria abierta por las ventanas para ver desde dentro
    caja(dentro, -1.2, .64, -3.4, 1.2, .74, 3.34, 0x3a3d45); caja(det, -1.15, .45, -3.25, 1.15, .66, 3.2, negro);
    for (const s of [-1, 1]) { caja(l, s * 1.16 - .045, .6, -3.4, s * 1.16 + .045, 1.52, 3.36, base); caja(l, s * 1.16 - .045, 2.62, -3.4, s * 1.16 + .045, 2.9, 3.36, base);
      for (const z of [3.3, 1.45, .22, -1.02, -2.27, -3.34]) caja(l, s * 1.16 - .05, 1.5, z - .055, s * 1.16 + .05, 2.64, z + .055, z === 3.3 || z === -3.34 ? base : 0x23262e);
      caja(l, s * 1.2 - .02, 1.5, -3.4, s * 1.2 + .02, 1.56, 3.36, ca); caja(l, s * 1.2 - .02, 2.58, -3.4, s * 1.2 + .02, 2.64, 3.36, cb);
      barra(cr, [s * 1.27, .52, -1.3], [s * 1.27, .52, 1.45], .045, 0xe8ecf2); for (const z of [-1.3, .1, 1.45]) barra(cr, [s * 1.27, .52, z], [s * 1.1, .62, z], .028, 0xc8ccd4);
      for (const z of [2.15, -1.95]) pieza(cr, new T.TorusGeometry(.64, .045, 8, 24, Math.PI), 0xe8ecf2, [s * 1.215, .52, z], [0, Math.PI / 2, 0]);
      barra(cr, [s * 1.18, 2.35, 3.3], [s * 1.55, 2.42, 3.6], .028, 0xd8dce4); barra(cr, [s * 1.18, 1.7, 3.34], [s * 1.55, 1.85, 3.6], .022, 0xd8dce4); caja(det, s * 1.55 - .09, 1.82, 3.54, s * 1.55 + .09, 2.46, 3.66, negro); caja(l, s * 1.55 - .1, 2.43, 3.53, s * 1.55 + .1, 2.52, 3.67, ca); }
    caja(l, -1.2, .6, 3.32, 1.2, 1.52, 3.42, base); caja(l, -1.2, 2.4, 3.3, 1.2, 2.9, 3.42, base); caja(det, -.025, 1.52, 3.36, .025, 2.4, 3.4, negro);
    for (const s of [-1, 1]) caja(l, s * 1.13 - .07, 1.5, 3.3, s * 1.13 + .07, 2.42, 3.42, base);
    caja(l, -1.2, .6, -3.46, 1.2, 1.62, -3.38, base); caja(l, -1.2, 2.5, -3.46, 1.2, 2.9, -3.38, base); for (const x of [-1.13, 0, 1.13]) caja(l, x - .06, 1.6, -3.45, x + .06, 2.52, -3.39, 0x23262e);
    caja(l, -1.22, 2.88, -3.46, 1.22, 3.0, 3.42, base); pieza(l, redondo(2.2, .2, 6.5), base, [0, 3.03, -.05]); pieza(l, redondo(1.5, .22, 1.2), ca, [0, 3.08, 2.55]); caja(dentro, -1.14, 2.85, -3.36, 1.14, 2.885, 3.28, 0xd8d6e4);
    // frente: parrilla, luces y tumbaburros cromado
    caja(det, -.72, .76, 3.4, .72, 1.02, 3.445, negro); for (let i = 0; i < 4; i++) barra(cr, [-.7, .8 + i * .065, 3.455], [.7, .8 + i * .065, 3.455], .012, 0xe8ecf2);
    for (const s of [-1, 1]) { caja(cr, s * .93 - .2, .78, 3.39, s * .93 + .2, 1.02, 3.455, 0xd8dce4); pieza(det, bola(.08, 14, 10), 0xfff6d0, [s * .86, .9, 3.46], [0, 0, 0], [1.2, 1, .5]); pieza(det, bola(.065, 12, 8), 0xffa820, [s * 1.04, .9, 3.455], [0, 0, 0], [.9, 1.1, .5]); }
    for (const y of [.46, .66]) barra(cr, [-1.2, y, 3.66], [1.2, y, 3.66], .055, 0xeef1f6); for (const x of [-1.2, -.46, .46, 1.2]) barra(cr, [x, .38, 3.66], [x, .96, 3.66], .045, 0xeef1f6);
    barra(cr, [-1.2, .96, 3.66], [-.46, .96, 3.66], .04, 0xeef1f6); barra(cr, [.46, .96, 3.66], [1.2, .96, 3.66], .04, 0xeef1f6); pieza(cr, new T.TorusGeometry(.46, .045, 8, 24, Math.PI), 0xeef1f6, [0, .96, 3.66]);
    for (const x of [-.92, -.68, .68, .92]) { pieza(cr, tubo(.1, .1, .07, 16), 0xd8dce4, [x, .56, 3.7], [Math.PI / 2, 0, 0]); pieza(det, bola(.07, 12, 8), 0xe8f4ff, [x, .56, 3.735], [0, 0, 0], [1, 1, .4]); }
    caja(det, -.3, .42, 3.7, .3, .6, 3.73, 0x1a2a6a); for (const x of [-.62, .62]) barra(det, [x * .15, 1.53, 3.45], [x, 1.63, 3.45], .01, negro);
    for (let i = -4; i <= 4; i++) pieza(det, bola(.04, 10, 8), i % 2 ? 0xffb020 : 0xff4028, [i * .25, 2.84, 3.43]);
    // trasera
    for (const s of [-1, 1]) { caja(det, s * .96 - .13, .9, -3.49, s * .96 + .13, 1.3, -3.455, 0xe0201a); caja(det, s * .96 - .13, .72, -3.49, s * .96 + .13, .86, -3.455, 0xffa820); pieza(cr, tubo(.07, .07, .4, 10), 0xc8ccd4, [s * .75, .46, -3.45], [Math.PI / 2, 0, 0]); }
    barra(cr, [-1.2, .55, -3.55], [1.2, .55, -3.55], .06, 0xe8ecf2);
    // techo: parrilla cromada, aletas, cornetas y aleron
    for (const s of [-1, 1]) { barra(cr, [s * .95, 3.3, -3.0], [s * .95, 3.3, 1.3], .035, 0xd8dce4); for (const z of [-3, -2, -1, 0, 1.3]) barra(cr, [s * .95, 3.08, z], [s * .95, 3.3, z], .025, 0xd8dce4); }
    for (const z of [-3, -1.6, -.2, 1.3]) barra(cr, [-.95, 3.3, z], [.95, 3.3, z], .025, 0xd8dce4);
    const aleta = (x, z, alto, color) => { const f = new T.Shape(); f.moveTo(.34, 0); f.quadraticCurveTo(.05, alto * .5, -.5, alto); f.quadraticCurveTo(-.26, alto * .38, -.34, 0); f.closePath(); const q = new T.ExtrudeGeometry(f, {depth: .07, bevelEnabled: false}); q.translate(0, 0, -.035); q.rotateY(-Math.PI / 2); pieza(l, q, color, [x, 3.28, z]); q.dispose(); };
    for (const s of [-1, 1]) { aleta(s * .95, .8, .46, ca); aleta(s * .95, -.5, .36, cb); aleta(s * .95, -2.6, .62, ca); aleta(s * .55, -2.85, .42, cc);
      pieza(cr, tubo(.14, .045, .62, 14), 0xeef1f6, [s * .38, 3.26, 1.75], [Math.PI / 2, 0, 0]); pieza(det, bola(.05), ca, [s * .38, 3.26, 2.07]); }
    barra(cr, [-1.05, 3.62, -3.2], [1.05, 3.62, -3.2], .02, 0xd8dce4); pieza(l, redondo(2.35, .08, .42), ca, [0, 3.56, -3.2], [-.12, 0, 0]); for (const s of [-1, 1]) caja(l, s * .8 - .04, 3.1, -3.24, s * .8 + .04, 3.55, -3.14, cb);
    // interior: tablero, asientos y adornos
    caja(dentro, -1.12, .74, 3.0, 1.12, 1.44, 3.31, 0x1c1e26); pieza(dentro, redondo(2.22, .09, .42), cb, [0, 1.45, 3.12]);
    for (const [x, c] of [[.42, 0x40d0ff], [.64, 0xffd040], [.86, 0x40ff90]]) pieza(dentro, new T.TorusGeometry(.07, .012, 6, 18), c, [x, 1.5, 2.96], [-.5, 0, 0]);
    caja(dentro, -.62, 1.49, 2.98, -.14, 1.64, 3.1, negro); for (const x of [-.52, -.24]) pieza(dentro, tubo(.055, .055, .02, 14), cc, [x, 1.565, 2.97], [Math.PI / 2, 0, 0]);
    pieza(dentro, redondo(.34, .08, .05), negro, [.05, 2.3, 3.2]); barra(dentro, [.05, 2.34, 3.22], [.05, 2.42, 3.31], .012, negro); barra(dentro, [.65, 1.0, 2.95], [.65, 1.5, 2.72], .04, negro);
    for (const [x, z] of [[.65, 2.05], [-.65, 2.05], [.65, .85], [-.65, .85], [.65, -.4], [-.65, -.4], [.65, -1.65], [-.65, -1.65], [0, -2.9]]) { const w = x ? .72 : 2.1; pieza(dentro, redondo(w, .16, .52), L.asiento, [x, 1.0, z]); pieza(dentro, redondo(w, .72, .14), L.asiento, [x, 1.38, z - .33], [-.08, 0, 0]); pieza(dentro, redondo(w * .8, .1, .16), cc, [x, 1.74, z - .36]); caja(dentro, x - w * .35, .74, z - .2, x + w * .35, .94, z + .2, negro); }
    for (const s of [-1, 1]) barra(cr, [s * .12, 2.74, -3.2], [s * .12, 2.74, 1.5], .02, 0xd8dce4); for (const z of [1.5, -.4, -2.3]) barra(cr, [.12, .74, z], [.12, 2.85, z], .022, 0xd8dce4);
    for (const s of [-1, 1]) pieza(dentro, tubo(.14, .14, .08, 18), negro, [s * .7, 2.72, -3.3], [Math.PI / 2, 0, 0]);
    for (const [lista, m] of [[l, pintura], [det, liso], [cr, cromo], [dentro, liso]]) malla(fundir(lista), m, carroceria);
    const luces = new T.MeshBasicMaterial({color: L.neon, fog: false}); for (const s of [-1, 1]) { malla(new T.BoxGeometry(.05, .035, 6.3), luces, carroceria, false).position.set(s * 1.1, 2.83, -.05); malla(new T.BoxGeometry(.06, .05, 4.2), luces, carroceria, false).position.set(s * 1.12, .43, -.1); }
    // vidrios
    const vidrio = new T.MeshStandardMaterial({color: 0x9fd0f0, transparent: true, opacity: .13, roughness: .05, metalness: .5, side: T.DoubleSide, depthWrite: false});
    const cristal = (w, h, x, y, z, ry) => { const m = malla(new T.PlaneGeometry(w, h), vidrio, carroceria, false); m.position.set(x, y, z); m.rotation.y = ry; };
    for (const s of [-1, 1]) cristal(6.6, 1.1, s * 1.15, 2.08, -.03, Math.PI / 2); cristal(2.2, .9, 0, 1.97, 3.36, 0); cristal(2.2, .9, 0, 2.06, -3.42, 0);
    // pintura y rotulos
    const pon = (m, x, y, z, ry) => { m.position.set(x, y, z); m.rotation.y = ry; carroceria.add(m); return m; };
    for (const s of [-1, 1]) { pon(calcomania(6.74, .9, adornos(L, s < 0)), s * 1.212, 1.05, -.02, s * Math.PI / 2); pon(calcomania(4.6, .23, rotulo(L.techo, L, true, "italic 900", .8)), s * 1.215, 2.76, -.2, s * Math.PI / 2); pon(calcomania(1.5, .2, rotulo(L.nombre, L, false, "italic 700", .86)), s * 1.23, 1.35, -1.1, s * Math.PI / 2); }
    pon(calcomania(2.3, .46, rotulo(L.nombre, L, true, "italic 700", .82)), 0, 2.64, 3.432, 0);
    pon(calcomania(1.9, .17, rotulo(L.lema, L, true, "italic 700", .86)), 0, 1.44, 3.432, 0);
    pon(calcomania(2.3, .2, rotulo(L.rutas, L, false, "italic 800", .62)), 0, 1.22, 3.428, 0);
    for (const s of [-1, 1]) pon(calcomania(.36, .26, rotulo(L.num, L, false, "italic 900", .9)), s * .55, 1.09, 3.432, 0);
    pon(calcomania(2.2, .46, rotulo(L.nombre, L, true, "italic 700", .8)), 0, 1.3, -3.472, Math.PI);
    pon(calcomania(2.0, .22, rotulo(L.lema, L, false, "italic 700", .8)), 0, .86, -3.472, Math.PI);
    // timon, palanca de cambios, dados y manos del conductor
    const timon = new T.Group(); timon.position.set(.65, 1.64, 2.62); timon.rotation.x = -.72; carroceria.add(timon); const aro = new T.Group(); timon.add(aro);
    { const q = [], q2 = []; pieza(q, new T.TorusGeometry(.27, .033, 10, 32), negro); pieza(q2, new T.TorusGeometry(.232, .013, 8, 32), 0xeef1f6); pieza(q2, new T.TorusGeometry(.305, .011, 8, 32), cc); for (const g2 of [0, 2.09, 4.19]) barra(q2, [0, 0, 0], [Math.sin(g2) * .26, Math.cos(g2) * .26, 0], .017, 0xd8dce4); pieza(q2, tubo(.065, .065, .05, 16), ca, [0, 0, 0], [Math.PI / 2, 0, 0]); malla(fundir(q), liso, aro); malla(fundir(q2), cromo, aro); }
    const palanca = new T.Group(); palanca.position.set(.08, .84, 2.78); carroceria.add(palanca);
    { const q = [], q2 = [], q3 = []; barra(q, [0, 0, 0], [0, .76, 0], .022, 0xe8ecf2); pieza(q2, bola(.075, 18, 14), cc, [0, .82, 0]); pieza(q2, tubo(.032, .045, .08, 12), negro, [0, .73, 0]); pieza(q3, tubo(.05, .13, .14, 10), negro, [0, .07, 0]); malla(fundir(q), cromo, palanca); malla(fundir(q2), pintura, palanca); malla(fundir(q3), liso, palanca); }
    const dados = new T.Group(); dados.position.set(.05, 2.26, 3.18); carroceria.add(dados);
    { const q = []; for (const [x, y, color] of [[-.06, -.2, 0xf4f4f6], [.07, -.27, L.neon]]) { barra(q, [0, 0, 0], [x, y, 0], .005, 0xe8e8ea); pieza(q, redondo(.055, .055, .055), color, [x, y - .04, 0], [.4, .5, .3]); } malla(fundir(q), liso, dados); }
    const piel = new T.MeshStandardMaterial({color: 0xc8906c, roughness: .8}), manga = new T.MeshStandardMaterial({color: new T.Color(L.a).multiplyScalar(.8), roughness: .85});
    const manos = new T.Group(); carroceria.add(manos); manos.visible = false;
    const brazo = hombro => { const b = new T.Group(); manos.add(b); const alto = malla(tubo(1, 1, 1, 10), manga, b, false), bajo = malla(tubo(1, 1, 1, 10), piel, b, false), mano = malla(bola(.058, 12, 10), piel, b, false); const poner = (m, p, q, r) => { const d = q.clone().sub(p); m.position.copy(p).add(q).multiplyScalar(.5); m.scale.set(r, d.length(), r); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
      return {b, ir(h) { const codo = hombro.clone().add(h).multiplyScalar(.5).add(V(0, -.16, -.04)); poner(alto, hombro, codo, .062); poner(bajo, codo, h, .042); mano.position.copy(h); }, mano: null}; };
    const izq = brazo(V(1.0, 1.66, 1.92)), der = brazo(V(.32, 1.66, 1.92)), actual = V(.42, 1.62, 2.66), meta = V(0, 0, 0);
    // llantas
    const ruedas = [], goma = [], rin = []; pieza(goma, new T.TorusGeometry(.38, .16, 12, 28), 0x101013, [0, 0, 0], [0, Math.PI / 2, 0], [1, 1, 1.15]); pieza(rin, tubo(.3, .3, .24, 22), 0xe4e8ee, [0, 0, 0], [0, 0, Math.PI / 2]); for (let i = 0; i < 8; i++) pieza(rin, redondo(.28, .065, .065), 0x8a929c, [0, Math.cos(i * .785) * .18, Math.sin(i * .785) * .18]); pieza(rin, tubo(.05, .11, .4, 14), 0xf4f6fa, [0, 0, 0], [0, 0, Math.PI / 2]);
    const gm = fundir(goma), rm = fundir(rin);
    for (const [x, z] of [[1.14, 2.15], [-1.14, 2.15], [1.14, -1.95], [-1.14, -1.95]]) { const eje = new T.Group(); eje.position.set(x, .52, z); g.add(eje); const giro = new T.Group(); eje.add(giro); malla(gm, liso, giro); malla(rm, cromo, giro); ruedas.push(giro); }
    const fuego = new T.Group(); carroceria.add(fuego); fuego.visible = false; for (const x of [-.75, .75]) { const f = new T.Mesh(new T.ConeGeometry(.11, .8, 10), new T.MeshBasicMaterial({color: L.neon, transparent: true, opacity: .8, depthWrite: false})); f.rotation.x = -Math.PI / 2; f.position.set(x, .46, -4.1); fuego.add(f); }
    const PUESTOS = {N: [0, 0], 1: [-.42, .36], 2: [-.42, -.34], 3: [0, .38], 4: [0, -.36], 5: [.42, .36], R: [.42, -.34]};
    function anima(dt, c, q) {
      const k = Math.min(1, dt * 11), [lado, frente] = PUESTOS[c.marcha || "N"]; palanca.rotation.z += (lado - palanca.rotation.z) * k; palanca.rotation.x += (frente - palanca.rotation.x) * k;
      aro.rotation.z += ((c.giro || 0) * -1.5 - aro.rotation.z) * Math.min(1, dt * 8); dados.rotation.z = (c.giro || 0) * -.5 * Math.min(1, Math.abs(c.vel || 0) / 12) + Math.sin(q.reloj * 5) * .08; dados.rotation.x = Math.sin(q.reloj * 3.7) * .06;
      manos.visible = q.manos; if (!q.manos) return;
      const volante = (x, y) => { const s = aro.rotation.z; return meta.set(x * Math.cos(s) - y * Math.sin(s), x * Math.sin(s) + y * Math.cos(s), 0).applyEuler(timon.rotation).add(timon.position).clone(); };
      izq.ir(volante(.25, .06)); der.b.visible = !q.fumando;
      const destino = c.cambio > 0 ? V(0, .83, 0).applyEuler(palanca.rotation).add(palanca.position) : volante(-.25, .06); actual.lerp(destino, Math.min(1, dt * 14)); der.ir(actual);
    }
    return {g, carroceria, ruedas, fuego, anima};
  }

  function vehiculo(tipo, color) {
    if (tipo === "coaster") return coaster(color);
    if (tipo === "moto") { const m = motorista(color); return {g: m.g, carroceria: m.cuerpo, ruedas: m.ruedas, fuego: new T.Group(), moto: true}; }
    if (tipo === "caza" || tipo === "blindado" || tipo === "tanque") return militar(tipo, color);
    if (tipo === "helicoptero" || tipo === "avion") return aeronave(tipo, color);
    if (tipo === "volador") return volador(color);
    const clave = tipo + color;
    if (!modelos.has(clave)) {
      const l = [], det = [], cr = [];
      const perfil = (pts, ancho, bisel) => { const f = new T.Shape(); f.moveTo(...pts[0]); for (const p of pts.slice(1)) f.quadraticCurveTo(p[0], p[1], p[2] ?? p[0], p[3] ?? p[1]); f.closePath(); const g = new T.ExtrudeGeometry(f, {depth: ancho, bevelThickness: bisel, bevelSize: bisel, bevelSegments: 4, curveSegments: 10}); g.translate(0, 0, -ancho / 2); g.rotateY(-Math.PI / 2); return g; };   // perfil: x = hacia adelante
      const caja = (lista, w, h, d, col, pos, rot) => pieza(lista, redondo(w, h, d), col, pos, rot);
      const alto = tipo === "camioneta" ? .2 : tipo === "buggy" ? .14 : 0, negro = 0x16181d;
      if (tipo === "deportivo") {
        pieza(l, perfil([[.55, .3], [1.5, .32], [1.82, .36, 1.8, .55], [1.7, .7, 1.2, .73], [.75, .8, .5, .82], [.4, .6, .5, .3]], 1.5, .1), color);
        pieza(l, perfil([[-1.72, .34], [-.95, .3], [-.7, .8, -.95, .86], [-1.4, .93, -1.75, .84], [-1.82, .6, -1.72, .34]], 1.5, .1), color);
        for (const x of [-.78, .78]) caja(l, .2, .42, 1.6, color, [x, .52, -.2]);
        caja(l, 1.6, .06, .36, color, [0, 1.14, -1.6]); for (const x of [-.55, .55]) caja(det, .08, .26, .12, negro, [x, 1.0, -1.58]);
        caja(det, .5, .02, .85, 0xf4f4f6, [0, .88, 1.0], [.09, 0, 0]);
      } else if (tipo === "camioneta") {
        pieza(l, perfil([[.7, .55], [1.75, .55], [1.88, .6, 1.86, .86], [1.8, 1.05, 1.45, 1.07], [.8, 1.1, .6, 1.1], [.55, .8, .7, .55]], 1.56, .09), color);
        for (const x of [-.8, .8]) { caja(l, .18, .55, 1.5, color, [x, .8, -.05]); caja(l, .16, .5, 1.15, color, [x, .85, -1.33]); }
        caja(l, 1.7, .5, .16, color, [0, .85, -1.86]); caja(det, 1.5, .06, 1.1, 0x3a3e46, [0, .64, -1.33]);
        for (const x of [-.78, .78]) for (const z of [.5, -.8]) pieza(cr, tubo(.045, .045, .95, 8), 0x2a2d33, [x, 1.5, z]);
        caja(l, 1.7, .1, 1.45, color, [0, 2.0, -.15]); for (const x of [-.45, -.15, .15, .45]) caja(det, .2, .13, .1, 0xfff4b8, [x, 2.08, .55]);
      } else {
        pieza(l, perfil([[.6, .48], [1.55, .55], [1.72, .62, 1.6, .74], [1.1, .86, .6, .88], [.5, .65, .6, .48]], 1.05, .08), color);
        caja(l, 1.35, .35, .85, color, [0, .72, -1.38]); for (const x of [-.68, .68]) caja(l, .1, .26, 1.6, color, [x, .62, -.15]);
        const barra = (a, b) => { const d = V(...b).sub(V(...a)), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())), m = V(...a).add(V(...b)).multiplyScalar(.5); pieza(cr, tubo(.05, .05, d.length(), 8), 0xd8dce2, [m.x, m.y, m.z], [e.x, e.y, e.z]); };
        for (const x of [-.68, .68]) { barra([x, .8, .62], [x * .86, 1.88, .22]); barra([x * .86, 1.88, .22], [x * .86, 1.9, -.9]); barra([x * .86, 1.9, -.9], [x, .85, -1.7]); }
        for (const z of [.22, -.9]) barra([-.59, 1.89, z], [.59, 1.89, z]);
        pieza(det, tubo(.16, .16, .8, 12), 0x9aa2ac, [0, 1.0, -1.5], [0, 0, Math.PI / 2]);
      }
      caja(det, 1.5, .12, 2.9, negro, [0, .33 + alto, -.05]);                                  // chasis
      if (tipo !== "buggy") { for (const x of [-.72, .72]) pieza(cr, tubo(.04, .04, .72, 8), 0x23262c, [x, 1.1 + alto * 1.6, .56], [-.6, 0, 0]); pieza(cr, tubo(.035, .035, 1.46, 8), 0x23262c, [0, 1.4 + alto * 1.6, .37], [0, 0, Math.PI / 2]); }
      for (const x of [-.42, .42]) { caja(det, .52, .14, .5, 0x2a2420, [x, .52 + alto, -.2]); caja(det, .52, .62, .13, 0x2a2420, [x, .86 + alto, -.52], [-.12, 0, 0]); }
      pieza(det, new T.TorusGeometry(.19, .035, 8, 22), negro, [.42, .99 + alto, .42], [-.45, 0, 0]);
      for (const x of [-.56, .56]) { pieza(det, bola(.14, 14, 10), 0xfff3c4, [x, .66 + alto * 1.6, 1.82], [0, 0, 0], [1.3, .7, .45]); caja(det, .34, .13, .08, 0xe0302a, [x, .68 + alto * 1.4, -1.9]); pieza(cr, tubo(.085, .085, .3, 12), 0xc0c6ce, [x * .8, .4 + alto, -1.86], [Math.PI / 2, 0, 0]); }
      caja(det, 1.7, .2, .22, negro, [0, .42 + alto, 1.82]); caja(det, 1.7, .2, .22, negro, [0, .42 + alto, -1.84]); caja(det, .6, .13, .06, 0x34383f, [0, .6 + alto * 1.4, 1.9]);
      for (const x of [-.98, .98]) caja(cr, .22, .13, .14, color, [x, 1.1 + alto * 1.5, .55]);
      for (const x of [-.9, .9]) for (const z of [1.15, -1.18]) pieza(l, new T.TorusGeometry(.5 + alto * .5, .075, 8, 18, Math.PI), color, [x * .98, .44 + alto, z], [0, Math.PI / 2, 0], [1, 1, 2.2]);   // guardafangos
      const radio = .44 + alto * .5, rueda = [], aro = [];
      pieza(rueda, new T.TorusGeometry(radio - .15, .16, 12, 24), 0x121215, [0, 0, 0], [0, Math.PI / 2, 0], [1, 1, 1.15]);
      pieza(aro, tubo(radio - .2, radio - .2, .22, 18), 0xc8ced6, [0, 0, 0], [0, 0, Math.PI / 2]); for (let i = 0; i < 5; i++) pieza(aro, redondo(.26, radio * .95, .06), 0x6a727c, [0, 0, 0], [i * Math.PI * .4, 0, 0]); pieza(aro, tubo(.07, .07, .3, 10), color, [0, 0, 0], [0, 0, Math.PI / 2]);
      modelos.set(clave, {l: fundir(l), det: fundir(det), cr: fundir(cr), rueda: fundir(rueda), aro: fundir(aro), radio});
    }
    const m = modelos.get(clave), g = new T.Group(), carroceria = new T.Group(); g.add(carroceria);
    malla(m.l, pintura, carroceria); malla(m.det, liso, carroceria); malla(m.cr, cromo, carroceria);
    const ruedas = [];
    for (const [x, z] of [[.9, 1.15], [-.9, 1.15], [.9, -1.18], [-.9, -1.18]]) { const eje = new T.Group(); eje.position.set(x, m.radio, z); g.add(eje); const giro = new T.Group(); eje.add(giro); malla(m.rueda, liso, giro); malla(m.aro, cromo, giro); ruedas.push(giro); }
    const fuego = new T.Group(); for (const x of [-.45, .45]) { const f = new T.Mesh(new T.ConeGeometry(.13, .9, 10), new T.MeshBasicMaterial({color: 0x59c8ff, transparent: true, opacity: .8, depthWrite: false})); f.rotation.x = -Math.PI / 2; f.position.set(x, .5, -2.4); fuego.add(f); } fuego.visible = false; carroceria.add(fuego);
    return {g, carroceria, ruedas, fuego};
  }

  // ---------------------------------------------------------------- arboles, rocas y autos
  function pino(s) {
    const l = [], hoja = [];
    pieza(l, tubo(.17, .4, 4.2, 9), 0x6b4526, [0, 2.1, 0], [0, 0, 0], [1, 1, 1], .25);
    for (let i = 0; i < 6; i++) { const rad = 2.25 - i * .32, g = new T.ConeGeometry(rad, 1.9 - i * .12, 22, 4, true), p = g.attributes.position;
      for (let k = 0; k < p.count; k++) { const a = Math.atan2(p.getZ(k), p.getX(k)), borde = p.getY(k) < -.4 ? 1 : .35, m = 1 + (Math.sin(a * 11 + i + s) * .16 + Math.sin(a * 5 - i) * .08) * borde; p.setXYZ(k, p.getX(k) * m, p.getY(k) - (borde === 1 ? Math.abs(Math.sin(a * 11 + i)) * .22 : 0), p.getZ(k) * m); }
      g.computeVertexNormals(); pieza(hoja, g, [0x2c6b37, 0x37803f, 0x2f7339][(i + s) % 3], [0, 2.5 + i * .78, 0], [0, i * 1.3 + s, 0], [1, 1, 1], .22); g.dispose(); }
    return [fundir(l), fundir(hoja)];
  }
  function roble(s) {
    const l = [], hoja = [];
    pieza(l, tubo(.2, .42, 3.2, 10), 0x75502e, [0, 1.6, 0], [0, 0, .03], [1, 1, 1], .25);
    for (let i = 0; i < 4; i++) { const a = i * 1.7 + s; pieza(l, tubo(.07, .15, 1.9, 7), 0x75502e, [Math.cos(a) * .55, 3.3, Math.sin(a) * .55], [Math.sin(a) * .75, 0, -Math.cos(a) * .75]); }
    for (let i = 0; i < 9; i++) { const a = i * 2.4 + s, d = i ? .6 + (i % 3) * .42 : 0, g = deformado(1.05 - (i % 4) * .08, 3, .2, i + s * 3);
      pieza(hoja, g, [0x4d8f33, 0x5fa33c, 0x3f7d2d, 0x6dab42][(i + s) % 4], [Math.cos(a) * d, i ? 4.1 + (i % 4) * .42 : 5.5, Math.sin(a) * d], [0, a, 0], [1, .82, 1], .3); g.dispose(); }
    return [fundir(l), fundir(hoja)];
  }
  const ARBOLES = [pino(1), roble(2), pino(5), roble(7)];
  const ROCAS = [0, 1, 2].map(s => { const l = []; const a = deformado(1.35, 2, .24, s * 4 + 1), b = deformado(.62, 2, .3, s * 7 + 2); pieza(l, a, 0x8d8f8c, [0, .68, 0], [0, s, 0], [1.05, .82, .95], .28); pieza(l, b, 0x7c7f7b, [.95, .3, .6], [s, 1, 0], [1, .8, 1], .28); pieza(l, b, 0x969890, [-.9, .16, .7], [1, s, 2], [.5, .45, .5], .25); pieza(l, deformado(.8, 2, .25, s + 9), 0x66784a, [-.1, 1.38, -.1], [0, 0, 0], [1, .24, .9], .3); return fundir(l); });
  const autos = new Map();
  function auto(color) {
    if (autos.has(color)) return autos.get(color);
    const l = [], resto = [];
    const perfil = (pts, ancho, bisel) => { const f = new T.Shape(); f.moveTo(...pts[0]); for (const p of pts.slice(1)) f.quadraticCurveTo(p[0], p[1], p[2] ?? p[0], p[3] ?? p[1]); f.closePath(); const g = new T.ExtrudeGeometry(f, {depth: ancho, bevelThickness: bisel, bevelSize: bisel, bevelSegments: 4, curveSegments: 8}); g.translate(0, 0, -ancho / 2); return g; };
    pieza(l, perfil([[-1.5, .45], [1.45, .45], [1.62, .5, 1.58, .74], [1.45, .92, .9, .96], [-1.35, 1], [-1.62, .98, -1.58, .72], [-1.58, .46, -1.5, .45]], 1.44, .13), color);
    pieza(resto, perfil([[-1.12, .98], [.82, .96], [.42, 1.48, .2, 1.52], [-.45, 1.62, -.82, 1.48], [-1.12, .98]], 1.3, .08), 0x1b2a38);
    pieza(l, redondo(.95, .1, 1.42), color, [-.3, 1.6, 0]);
    for (const x of [-.28]) for (const z of [-.74, .74]) pieza(l, redondo(.09, .58, .06), color, [x, 1.28, z]);
    for (const x of [-1.02, 1.02]) for (const z of [-.8, .8]) { pieza(resto, new T.TorusGeometry(.29, .13, 10, 22), 0x151518, [x, .42, z]); pieza(resto, tubo(.21, .21, .16, 18), 0xb9c0c8, [x, .42, z], [Math.PI / 2, 0, 0]); pieza(resto, tubo(.06, .06, .2, 8), 0x555b63, [x, .42, z], [Math.PI / 2, 0, 0]); }
    for (const z of [-.52, .52]) { pieza(resto, bola(.12), 0xfff2bd, [1.66, .72, z], [0, 0, 0], [.5, .8, 1.2]); pieza(resto, bola(.11), 0xd62f2a, [-1.68, .8, z], [0, 0, 0], [.4, .7, 1.3]); }
    for (const x of [-1.72, 1.72]) pieza(resto, redondo(.16, .2, 1.55), 0x2c2f35, [x, .5, 0]);
    const g = [fundir(l), fundir(resto)]; autos.set(color, g); return g;
  }
  function prop(p, i) {
    const g = new T.Group();
    if (p.t === "arbol") { const [tronco, copa] = ARBOLES[i % ARBOLES.length]; malla(tronco, liso, g); malla(copa, hojas, g); g.rotation.y = i * 2.1; g.scale.setScalar(.9 + (i % 5) * .06); }
    else if (p.t === "roca") { malla(ROCAS[i % 3], roca, g); g.rotation.y = i * 1.7; }
    else { const [a, b] = auto([0x2a8fe0, 0x1d479e, 0xe8e8ea, 0xb8261f, 0x8b949e, 0x202226][i % 6]); malla(a, pintura, g); malla(b, pintura, g); g.rotation.y = i % 2 * Math.PI / 2; }
    return g;
  }
  function cofre() {
    const g = new T.Group(), cuerpo = [], tapaL = [], tapa = new T.Group();
    pieza(cuerpo, redondo(1, .52, .66), 0x8a4f1c, [0, .27, 0], [0, 0, 0], [1, 1, 1], .2);
    for (const x of [-.36, .36]) pieza(cuerpo, redondo(.09, .56, .7), 0xe0a826, [x, .28, 0]);
    pieza(cuerpo, redondo(.2, .24, .08), 0xffd23f, [0, .44, .34]);
    const medio = (rad, largo) => { const x = new T.CylinderGeometry(rad, rad, largo, 20, 1, false, 0, Math.PI); x.rotateZ(Math.PI / 2); return x; };
    pieza(tapaL, medio(.33, 1), 0xa9662a, [0, 0, .32], [0, 0, 0], [1, .75, 1], .18);
    for (const x of [-.36, .36]) pieza(tapaL, medio(.345, .1), 0xe0a826, [x, 0, .32], [0, 0, 0], [1, .77, 1]);
    tapa.position.set(0, .55, -.32); g.add(tapa); malla(fundir(cuerpo), pintura, g); malla(fundir(tapaL), pintura, tapa);
    return {g, tapa};
  }

  // ---------------------------------------------------------------- personajes con rodillas y codos
  function cuerpo(colorRopa) {
    const raiz = new T.Group(), parte = (padre, armar) => { const l = []; armar(l); malla(fundir(l), liso, padre); l.forEach(g => g.dispose()); };
    const ropa = colorRopa, piel = 0xe2ab85, pelo = 0x3b2417, pant = 0x333a52, bota = 0x2a2018, chaleco = 0x3f4636, oro = 0xe5b93a;
    parte(raiz, l => {
      pieza(l, torno([[.001, .71], [.14, .73], [.2, .82], [.19, .93], [.17, .96]]), pant, [0, 0, 0], [0, 0, 0], [1, 1, .74]);
      pieza(l, torno([[.17, .9], [.18, 1.03], [.225, 1.18], [.265, 1.33], [.25, 1.42], [.17, 1.49], [.07, 1.52], [.001, 1.52]]), ropa, [0, 0, 0], [0, 0, 0], [1, 1, .7], .1);
      pieza(l, torno([[.19, 1.02], [.24, 1.17], [.282, 1.32], [.262, 1.4], [.2, 1.43]]), chaleco, [0, 0, 0], [0, 0, 0], [1, 1, .75], .15);
      pieza(l, new T.TorusGeometry(.18, .028, 8, 28), 0x20170f, [0, .93, 0], [Math.PI / 2, 0, 0], [1, .74, 1]);
      pieza(l, redondo(.09, .07, .04), oro, [0, .93, .14]);
      for (const x of [-.12, .12]) { pieza(l, redondo(.11, .12, .06), chaleco, [x, 1.12, .17]); pieza(l, capsula(.022, .34), 0x25211c, [x * 1.1, 1.34, .17], [-.12, 0, x * .6]); }
      pieza(l, capsula(.15, .22), 0x2f3a2c, [0, 1.19, -.24], [0, 0, 0], [1.2, 1, .72]);
      pieza(l, redondo(.22, .16, .09), 0x45503a, [0, 1.08, -.34]); pieza(l, capsula(.07, .3), 0x8a7a52, [0, 1.44, -.24], [0, 0, Math.PI / 2]);
      pieza(l, tubo(.065, .075, .1), piel, [0, 1.54, 0]);
    });
    const cabeza = new T.Group(); cabeza.position.y = 1.7; raiz.add(cabeza);
    parte(cabeza, l => {
      pieza(l, bola(.155, 24, 18), piel, [0, 0, 0], [0, 0, 0], [.98, 1.15, 1.02]);
      pieza(l, bola(.1), piel, [0, -.085, .045], [0, 0, 0], [1.1, .8, 1]);
      pieza(l, new T.SphereGeometry(.168, 24, 14, 0, Math.PI * 2, 0, Math.PI * .52), pelo, [0, .035, -.012], [-.42, 0, 0], [1.02, 1.13, 1.1], .3);
      pieza(l, deformado(.07, 2, .3, 3), pelo, [.03, .17, .07], [0, 0, 0], [1.5, .6, 1], .3);
      for (const x of [-.058, .058]) { pieza(l, bola(.027, 10, 8), 0xffffff, [x, .022, .137], [0, 0, 0], [1.15, .8, .6]); pieza(l, bola(.014, 8, 6), 0x24415c, [x, .022, .154]); pieza(l, capsula(.008, .05), pelo, [x, .066, .15], [0, 0, Math.PI / 2 + x * 1.4]); }
      pieza(l, capsula(.019, .035), 0xd99c76, [0, -.018, .157], [-.25, 0, 0]);
      pieza(l, capsula(.008, .05), 0xa35a52, [0, -.075, .143], [0, 0, Math.PI / 2]);
      for (const x of [-.152, .152]) pieza(l, bola(.034, 10, 8), 0xd99c76, [x, 0, 0], [0, 0, 0], [.55, 1.1, .8]);
    });
    const piernas = [], rodillas = [], brazos = [], codos = [];
    for (const x of [-.115, .115]) {
      const a = new T.Group(); a.position.set(x, .82, 0); raiz.add(a);
      parte(a, l => { pieza(l, capsula(.098, .24), pant, [0, -.18, 0], [0, 0, 0], [1, 1, 1], .12); pieza(l, redondo(.08, .13, .1), 0x3f4636, [x < 0 ? -.09 : .09, -.2, 0]); });
      const k = new T.Group(); k.position.y = -.39; a.add(k);
      parte(k, l => { pieza(l, capsula(.078, .22), pant, [0, -.15, 0], [0, 0, 0], [1, 1, 1], .12); pieza(l, bola(.082), 0x23262e, [0, -.01, .035], [0, 0, 0], [.9, 1, .7]); pieza(l, tubo(.092, .1, .16), bota, [0, -.32, 0]); pieza(l, capsula(.087, .11), bota, [0, -.37, .06], [Math.PI / 2, 0, 0], [1.05, 1, .8]); pieza(l, redondo(.2, .045, .3), 0x111111, [0, -.42, .055]); });
      piernas.push(a); rodillas.push(k);
    }
    for (const x of [-.325, .325]) {
      const a = new T.Group(); a.position.set(x, 1.39, 0); raiz.add(a);
      parte(a, l => { pieza(l, bola(.078), ropa, [x < 0 ? .03 : -.03, -.01, 0]); pieza(l, capsula(.07, .18), ropa, [0, -.14, 0], [0, 0, 0], [1, 1, 1], .1); });
      const c = new T.Group(); c.position.y = -.29; a.add(c);
      parte(c, l => { pieza(l, capsula(.06, .15), ropa, [0, -.08, 0], [0, 0, 0], [1, 1, 1], .1); pieza(l, tubo(.06, .066, .08), 0x25211c, [0, -.19, 0]); pieza(l, bola(.066), 0x3a332b, [0, -.27, .01], [0, 0, 0], [.85, 1.1, 1]); pieza(l, capsula(.022, .04), piel, [x < 0 ? .05 : -.05, -.26, .04]); });
      brazos.push(a); codos.push(c);
    }
    return {raiz, cabeza, piernas, rodillas, brazos, codos};
  }
  function planeador(color) {
    const g = new T.Group(), l = [];
    for (let i = 0; i < 8; i++) { const x = new T.SphereGeometry(2.1, 5, 8, i * Math.PI / 4, Math.PI / 4, 0, .74); pieza(l, x, i % 2 ? 0xf4f4f6 : color, [0, -1.45, 0], [0, 0, 0], [1.05, .86, .68]); x.dispose(); }
    for (const x of [-1.25, 1.25]) for (const z of [-.5, .5]) { const a = V(x, -.1, z), b = V(x * .22, -1.55, 0), d = b.clone().sub(a), q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), e = new T.Euler().setFromQuaternion(q), m = a.add(b).multiplyScalar(.5); pieza(l, tubo(.012, .012, d.length(), 5), 0x2a2a2a, [m.x, m.y, m.z], [e.x, e.y, e.z]); }
    malla(fundir(l), hojas, g); return g;
  }

  // ---------------------------------------------------------------- cielo, montanas, suelo y mar
  const cieloMat = new T.ShaderMaterial({side: T.BackSide, depthWrite: false, fog: false, uniforms: {t: {value: 0}},
    vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `varying vec3 d; uniform float t;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float nubes(vec2 p){ float s = 0.0, a = 0.55; for (int i = 0; i < 5; i++) { s += a * n(p); p *= 2.13; a *= 0.5; } return s; }
      void main(){ vec3 v = normalize(d); float y = max(v.y, 0.0);
        vec3 c = mix(vec3(0.60, 0.76, 0.88), vec3(0.07, 0.27, 0.66), pow(y, 0.55));
        float sol = max(dot(v, normalize(vec3(0.42, 0.62, 0.30))), 0.0);
        c += vec3(1.0, 0.86, 0.55) * (pow(sol, 900.0) * 3.0 + pow(sol, 14.0) * 0.22);
        float k = smoothstep(0.47, 0.82, nubes(v.xz / (v.y + 0.16) * 1.25 + vec2(t * 0.006, 0.0))) * smoothstep(0.015, 0.17, v.y);
        c = mix(c, mix(vec3(0.74, 0.79, 0.87), vec3(1.0, 0.98, 0.95), nubes(v.xz / (v.y + 0.16) * 3.0)), k);
        gl_FragColor = vec4(c, 1.0); }`});
  const cielo = new T.Mesh(new T.SphereGeometry(700, 32, 20), cieloMat); cielo.renderOrder = -1; cielo.frustumCulled = false; escena.add(cielo);
  { const otra = new T.Scene(); otra.add(new T.Mesh(new T.SphereGeometry(50, 24, 16), cieloMat)); const bajo = new T.Mesh(new T.CircleGeometry(49, 24), new T.MeshBasicMaterial({color: 0x59703f})); bajo.rotation.x = -Math.PI / 2; bajo.position.y = -3; otra.add(bajo); const pm = new T.PMREMGenerator(r); escena.environment = pm.fromScene(otra, .03).texture; pm.dispose(); }
  { const l = []; for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283 + azar() * .15, d = 640 + azar() * 130, alto = 70 + azar() * 120, g = new T.ConeGeometry(90 + azar() * 80, alto, 18, 8), p = g.attributes.position;
      for (let k = 0; k < p.count; k++) { const m = 1 + ruido3(p.getX(k) * .05 + i, p.getY(k) * .07, p.getZ(k) * .05) * .28; p.setXYZ(k, p.getX(k) * m, p.getY(k) * (1 + (m - 1) * .4), p.getZ(k) * m); }
      g.computeVertexNormals(); const ng = g.toNonIndexed(); pieza(l, ng, 0x5d7560, [Math.cos(a) * d, alto / 2 - 6, Math.sin(a) * d], [0, i, 0], [1, 1, 1], .18);
      const u = l[l.length - 1], q = u.attributes.position, c = u.attributes.color; for (let k = 0; k < q.count; k++) if (q.getY(k) > alto * .62 - 6 && alto > 70) c.setXYZ(k, .82, .86, .92); else if (q.getY(k) > alto * .32) c.setXYZ(k, c.getX(k) * 1.35, c.getY(k) * 1.05, c.getZ(k) * 1.1); }
    malla(fundir(l), roca, escena, false).receiveShadow = false; }
  const pastoSuelo = new T.PlaneGeometry(652, 652, 220, 220);
  { const p = pastoSuelo.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), a = ruido3(x * .021, y * .026, 1.3), b = ruido3(x * .07, 2.2, y * .063); col.setRGB(.36, .56, .23, T.SRGBColorSpace); if (a > .25) col.setRGB(.55, .6, .27, T.SRGBColorSpace); else if (a < -.3) col.setRGB(.27, .47, .22, T.SRGBColorSpace); const k = 1.2 + b * .2; c[i * 3] = col.r * k; c[i * 3 + 1] = col.g * k; c[i * 3 + 2] = col.b * k; } pastoSuelo.setAttribute("color", new T.BufferAttribute(c, 3)); }
  const colorLlano = pastoSuelo.attributes.color.array.slice();
  const tc = TEX.cesped.clone(); tc.repeat.set(134, 134); tc.needsUpdate = true;
  const isla = malla(pastoSuelo, new T.MeshStandardMaterial({map: tc, bumpMap: tc, bumpScale: 1.5, vertexColors: true, roughness: .96, envMapIntensity: .35}), escena, false); isla.rotation.x = -Math.PI / 2;
  { const l = []; pieza(l, new T.BoxGeometry(662, 2.2, 662), 0xdcc690, [0, -1.17, 0], [0, 0, 0], [1, 1, 1], .06); malla(fundir(l), liso, escena, false); }
  const olas = TEX.olas; olas.repeat.set(260, 260);
  const mar = malla(new T.PlaneGeometry(5600, 5600), new T.MeshStandardMaterial({color: 0x15618c, roughness: .16, metalness: .25, bumpMap: olas, bumpScale: 3}), escena, false); mar.rotation.x = -Math.PI / 2; mar.position.y = -1.6;

  function relieve(f) {                                           // levanta las montañas y las pinta: pasto, tierra, roca y nieve
    altura = f; const p = pastoSuelo.attributes.position, c = pastoSuelo.attributes.color, tierra = new T.Color().setRGB(.5, .42, .27, T.SRGBColorSpace), piedra = new T.Color().setRGB(.5, .49, .47, T.SRGBColorSpace), nieve = new T.Color().setRGB(.96, .97, 1, T.SRGBColorSpace), q = new T.Color();
    const paso = (a, b, v) => Math.max(0, Math.min(1, (v - a) / (b - a)));
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = -p.getY(i), h = f(x, z), r = ruido3(x * .09, h * .1, z * .09) * 3.5; p.setZ(i, h); q.fromArray(colorLlano, i * 3); if (h > 0) { q.lerp(tierra, paso(5, 17, h + r) * .85); q.lerp(piedra, paso(19, 29, h + r)); q.lerp(nieve.clone().multiplyScalar(1.15), paso(36, 41, h + r * 1.4)); } c.setXYZ(i, q.r, q.g, q.b); }
    p.needsUpdate = c.needsUpdate = true; pastoSuelo.computeVertexNormals(); pastoSuelo.computeBoundingSphere(); claveMatas = "";
  }

  // matas de pasto alrededor de la camara
  const briznas = []; for (let i = 0; i < 7; i++) { const g = new T.PlaneGeometry(.05, .34, 1, 2), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const h = (p.getY(k) + .17) / .34; p.setXYZ(k, p.getX(k) * (1 - h * .85), p.getY(k) + .17, h * h * .09); } const n = g.attributes.normal; for (let k = 0; k < n.count; k++) n.setXYZ(k, 0, 1, 0); g.setIndex([...g.index.array, ...Array.from(g.index.array).reverse()]); const a = i * 2.4; pieza(briznas, g, 0xffffff, [Math.cos(a) * .14 * (i % 3), 0, Math.sin(a) * .14 * (i % 3)], [Math.sin(a) * .16, a, Math.cos(a) * .16], [1.1, .48 + (i % 4) * .13, 1.1]); const u = briznas[briznas.length - 1], q = u.attributes.position, c = u.attributes.color; for (let k = 0; k < q.count; k++) { const h = Math.min(1, q.getY(k) / .34); c.setXYZ(k, .14 + h * .25, .31 + h * .34, .07 + h * .08); } }
  const MATAS = 3600, matas = new T.InstancedMesh(fundir(briznas), new T.MeshStandardMaterial({vertexColors: true, roughness: 1, envMapIntensity: .3}), MATAS);
  matas.frustumCulled = false; matas.receiveShadow = true; escena.add(matas);
  let claveMatas = "";
  const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  function sembrar(W, x, z) {
    const PASO = 1.15, LADO = 30, cx = Math.round(x / 4), cz = Math.round(z / 4), clave = cx + "," + cz + "," + (W.casas?.length || 0) + (W.arena ? "a" : "") + (W.cajas[0]?.x0 || 0);
    if (clave === claveMatas) return; claveMatas = clave;
    let n = 0; const i0 = Math.round(cx * 4 / PASO), j0 = Math.round(cz * 4 / PASO), o = new T.Object3D();
    for (let i = -LADO; i < LADO && n < MATAS; i++) for (let j = -LADO; j < LADO && n < MATAS; j++) {
      const gi = i0 + i, gj = j0 + j, px = (gi + hash(gi, gj) - .5) * PASO, pz = (gj + hash(gj, gi) - .5) * PASO, d = Math.hypot(i, j) / LADO;
      if (d > 1 || Math.abs(px) > 318 || Math.abs(pz) > 318 || altura(px, pz) > 15) continue;
      if (W.arena ? Math.abs(px) < 3 && Math.abs(pz) < 3 : Math.abs(px) < 3 || Math.abs(pz) < 3 || Math.abs(px) < 76 && (Math.abs(pz + 64) < 2.4 || Math.abs(pz - 70) < 2.4) || (W.aeropuertos || []).some(q => Math.abs(px - q.x) < q.w / 2 + .3 && Math.abs(pz - q.z) < q.d / 2 + .3) || W.casas.some(c => px > c.x0 - .2 && px < c.x1 + .2 && pz > c.z0 - .2 && pz < c.z1 + .2)) continue;
      o.position.set(px, altura(px, pz), pz); o.rotation.y = hash(gi + 7, gj) * 6.28; o.scale.setScalar((.55 + hash(gi, gj + 3) * .75) * Math.min(1, (1 - d) * 3.5)); o.updateMatrix(); matas.setMatrixAt(n++, o.matrix);
    }
    matas.count = n; matas.instanceMatrix.needsUpdate = true;
  }
  return {redondo, capsula, bola, coaster, prop, cofre, cuerpo, planeador, relieve, construcciones, vehiculo, motorista, paracaidas, matas,
    actualizar(dt, cam, W, conPasto) { cieloMat.uniforms.t.value += dt; cielo.position.copy(cam.position); olas.offset.x += dt * .012; olas.offset.y += dt * .007; matas.visible = conPasto && !!W && cam.position.y - altura(cam.position.x, cam.position.z) < 30; if (matas.visible) sembrar(W, cam.position.x, cam.position.z); }};
}
