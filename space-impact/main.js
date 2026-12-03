// passo 1: abrir o espaço 384x216
import kaplay from "kaplay";

kaplay({
  width: 384, height: 216, scale: 5,
  crisp: true, letterbox: true,
  background: [31, 35, 38],
});

// estrelas em duas camadas (parallax)
const estrelas = Array.from({ length: 48 },
  (_, i) => ({
    x: (i * 73) % 384,
    y: 24 + ((i * 53) % 188),
    v: i % 3 === 0 ? 44 : 18,
  }));

function desenharEspaco() {
  for (const e of estrelas) {
    e.x = (e.x - e.v * dt() + 384) % 384;
    const cor = e.v > 20
      ? rgb(94, 102, 107)
      : rgb(48, 54, 58);
    drawRect({
      pos: vec2(Math.floor(e.x), e.y),
      width: 1, height: 1, color: cor,
    });
  }
}

// paleta: cada letra vira um pixel
const COR = {
  g: "#1F2326", c: "#2A2F33", d: "#3A4045",
  p: "#EFEAE1", l: "#E2DBCF", t: "#3C5A5E",
  s: "#9DB0A0", e: "#6E8272", o: "#C8955A",
};

function criarSprite(nome, linhas) {
  const c = document.createElement("canvas");
  c.width = linhas[0].length;
  c.height = linhas.length;
  const ctx = c.getContext("2d");
  linhas.forEach((lin, y) => {
    [...lin].forEach((ch, x) => {
      if (!COR[ch]) return;
      ctx.fillStyle = COR[ch];
      ctx.fillRect(x, y, 1, 1);
    });
  });
  loadSprite(nome, c);
}

// nave fechada clássica (18x12)
const NAVE = [
  "..ggggg...........",
  ".glllllg..........",
  ".glpppppggg.......",
  "gglpppttttppgg....",
  "gllppptttplppggg..",
  "elppppppppppppppgg",
  "elppppppppppppppgg",
  "gllppplllllppggg..",
  "gglppplllllgg.....",
  ".glpppppggg.......",
  ".glllllg..........",
  "..ggggg...........",
];
criarSprite("nave", NAVE);
criarSprite("tiro", ["pppppp", "llllll"]);

// sprites dos inimigos e explosão
const DRONE = [
  "....gggg....",
  "..ggssssgg..",
  ".gssssssssg.",
  "ggsspgssseg.",
  "gsssssssseeg",
  "gsssssssseeg",
  "ggsspgssseg.",
  ".gssssssssg.",
  "..ggssssgg..",
  "....gggg....",
];
criarSprite("drone", DRONE);

const ONDA = [
  ".....ggggg....",
  "....gsssssg...",
  "..ggssseeeeg..",
  ".gsssssggssgg.",
  "ggspgssssssseg",
  "gsssssssssseeg",
  "gsssssssssseeg",
  "ggspgssssssseg",
  ".gsssssggssgg.",
  "..ggssseeeeg..",
  "....gsssssg...",
  ".....ggggg....",
];
criarSprite("onda", ONDA);

const ATIRADOR = [
  "......gggggg....",
  "....ggddddddgg..",
  "..ggdssssssssdg.",
  "ggddsssseeeessdg",
  "gddsspgsssseesdg",
  ".ggsssssssssssdg",
  "..gddssssssssddg",
  "..gddssssssssddg",
  ".ggsssssssssssdg",
  "gddsspgsssseesdg",
  "ggddsssseeeessdg",
  "..ggdssssssssdg.",
  "....ggddddddgg..",
  "......gggggg....",
];
criarSprite("atirador", ATIRADOR);

const BOOM = [
  "..p......p..",
  "...p.pp.p...",
  ".p..pllp..p.",
  "..plpppplp..",
  ".ppplsslpps.",
  "..plsssslp..",
  "..plsssslp..",
  ".ppplsslpps.",
  "..plpppplp..",
  ".p..pllp..p.",
  "...p.pp.p...",
  "..p......p..",
];
criarSprite("boom", BOOM);

// coração do HUD e tiro inimigo
const CORACAO = [
  ".gg...gg.",
  "gppg.gppg",
  "gpppgpppg",
  "gpppppppg",
  ".gpppppg.",
  "..gpppg..",
  "...gpg...",
  "....g....",
];
criarSprite("coracao", CORACAO);
criarSprite("tiroIni", [".sss.", "sppps", ".sss."]);

// cápsula, caixa coletável e míssil
const CAPSULA = [
  "...gggggggg...",
  "..gllllllllg..",
  ".glttttttttlg.",
  "glttppppppttlg",
  "gltppggggpptlg",
  "gltppggggpptlg",
  "glttppppppttlg",
  ".glttttttttlg.",
  "..gllllllllg..",
  "...gggggggg...",
];
criarSprite("capsula", CAPSULA);

const CAIXA = [
  "gggggggggg",
  "gllllllllg",
  "glttttttlg",
  "glttppttlg",
  "gltpppptlg",
  "gltpppptlg",
  "glttppttlg",
  "glttttttlg",
  "gllllllllg",
  "gggggggggg",
];
criarSprite("caixa", CAIXA);

const MISSIL = [
  "..gg........",
  ".gllgggggg..",
  "elppppppppgg",
  "elppppppppgg",
  ".gllgggggg..",
  "..gg........",
];
criarSprite("missil", MISSIL);

// Boss "Mega-Bug" (32x26) — único ocre do jogo
const BOSS = [
  "............gggggggg............",
  ".........gggddddddddggg.........",
  ".......ggddssssssssssddgg.......",
  ".....ggddsssseeeeeessssddgg.....",
  "..gggddssssssssssssssssssddg....",
  ".gdddssssssssddddsssssssssddg...",
  "ggddssspgsssddccccddssssssddgg..",
  ".gggsssssssddccccccddssssssddg..",
  "....gggsssddccggggccddssssssdg..",
  "......ggdddcggooooggcddsssssdgg.",
  ".......gdddcgoooooogcddssssssdg.",
  ".....ggdddcgooppppoogcddsssssdgg",
  "....gdddddcgooppppoogcddssssssdg",
  "....gdddddcgooppppoogcddssssssdg",
  ".....ggdddcgooppppoogcddsssssdgg",
  ".......gdddcgoooooogcddssssssdg.",
  "......ggdddcggooooggcddsssssdgg.",
  "....gggsssddccggggccddssssssdg..",
  ".gggsssssssddccccccddssssssddg..",
  "ggddssspgsssddccccddssssssddgg..",
  ".gdddssssssssddddsssssssssddg...",
  "..gggddssssssssssssssssssddg....",
  ".....ggddsssseeeeeessssddgg.....",
  ".......ggddssssssssssddgg.......",
  ".........gggddddddddggg.........",
  "............gggggggg............",
];
criarSprite("boss", BOSS);

// carrega os sons sintetizados
for (const s of [
  "tiro", "missil", "acerto", "explosao",
  "dano", "coleta", "alerta-boss",
  "explosao-boss", "vitoria", "gameover",
  "tema-espaco", "tema-boss",
]) {
  loadSound(s, `./sons/${s}.wav`);
}

let musica = null;
function tocarTema(nome) {
  if (musica) musica.stop();
  musica = nome
    ? play(nome, { loop: true, volume: 0.5 })
    : null;
}

// tabela de ondas da fase 1
const ONDAS = [
  { t: 0.8, tipo: "drone", y: 110, qtd: 4, e: 24 },
  { t: 4.5, tipo: "drone", y: 54, qtd: 4, e: 22 },
  { t: 6.2, tipo: "drone", y: 162, qtd: 4, e: 22 },
  { t: 9.2, tipo: "onda", y: 74, qtd: 5, e: 26 },
  { t: 13.0, tipo: "onda", y: 146, qtd: 5, e: 26 },
  { t: 17.2, tipo: "atirador", y: 66, qtd: 1 },
  { t: 18.2, tipo: "capsula", y: 114, qtd: 1 },
  { t: 19.2, tipo: "atirador", y: 158, qtd: 1 },
  { t: 21.0, tipo: "drone", y: 112, qtd: 3, e: 22 },
  { t: 24.8, tipo: "drone", y: 60, qtd: 3, e: 22 },
  { t: 25.4, tipo: "atirador", y: 112, qtd: 1 },
  { t: 26.2, tipo: "drone", y: 164, qtd: 3, e: 22 },
  { t: 28.8, tipo: "onda", y: 92, qtd: 4, e: 26 },
  { t: 30.8, tipo: "atirador", y: 152, qtd: 1 },
  { t: 34.0, tipo: "atirador", y: 62, qtd: 1 },
  { t: 35.0, tipo: "onda", y: 120, qtd: 5, e: 24 },
  { t: 37.5, tipo: "capsula", y: 76, qtd: 1 },
  { t: 38.8, tipo: "atirador", y: 154, qtd: 1 },
];

const VEL = 115, VEL_TIRO = 320, VEL_MIS = 220;
const TEMPO_BOSS = 44;
const PTS = { drone: 50, onda: 80, atirador: 150 };
const EXPL = [
  [0, 0], [18, 4], [4, 16], [20, 16], [10, 8],
];

// cena principal para reiniciar limpo
scene("jogo", () => {
  tocarTema("tema-espaco");
  onDraw(desenharEspaco);

  let boss = null, bossChamado = false;

  // faixa superior do HUD clássico
  add([
    pos(0, 0), z(50),
    {
      draw() {
        drawRect({
          pos: vec2(0, 0), width: 384, height: 20,
          color: rgb(31, 35, 38),
        });
        drawLine({
          p1: vec2(0, 20), p2: vec2(384, 20),
          width: 1, color: rgb(58, 64, 69),
        });
        if (boss && boss.exists() && !boss.morto) {
          drawText({
            text: "BOSS", size: 8,
            pos: vec2(128, 6),
            color: rgb(239, 234, 225),
          });
          drawRect({
            pos: vec2(160, 7), width: 96, height: 6,
            color: rgb(58, 64, 69),
          });
          drawRect({
            pos: vec2(161, 8), width: 94, height: 4,
            color: rgb(42, 47, 51),
          });
          const w = Math.round(94 * boss.hp() / 74);
          if (w > 0) {
            drawRect({
              pos: vec2(161, 8), width: w,
              height: 4, color: rgb(157, 176, 160),
            });
          }
        }
      },
    },
  ]);

  let vidas = 3, pontos = 0, invuln = 0;
  let misseis = 1, recMis = 0;
  const coracoes = [0, 1, 2].map((i) =>
    add([
      sprite("coracao"), pos(8 + i * 12, 6),
      z(51),
    ]));
  add([sprite("missil"), pos(58, 7), z(51)]);
  const hudMis = add([
    text("x1", { size: 10 }), pos(74, 5),
    color(239, 234, 225), z(51),
  ]);
  const hudPts = add([
    text("00000", { size: 10 }),
    pos(376, 5), anchor("topright"),
    color(239, 234, 225), z(51),
  ]);
  function somar(v) {
    pontos += v;
    hudPts.text = String(pontos).padStart(5, "0");
  }

  const nave = add([
    sprite("nave"), pos(36, 110),
    area(), opacity(),
  ]);

  onKeyDown("left", () => nave.move(-VEL, 0));
  onKeyDown("right", () => nave.move(VEL, 0));
  onKeyDown("up", () => nave.move(0, -VEL));
  onKeyDown("down", () => nave.move(0, VEL));

  let recarga = 0;
  function atirar() {
    if (recarga > 0) return;
    recarga = 0.18;
    play("tiro");
    add([
      sprite("tiro"),
      pos(nave.pos.x + 17, nave.pos.y + 5),
      area(), move(RIGHT, VEL_TIRO),
      offscreen({ destroy: true, distance: 4 }),
      "tiro",
    ]);
  }
  onKeyDown("space", atirar);

  function dispararMissil() {
    if (misseis <= 0 || recMis > 0) return;
    recMis = 0.35;
    misseis--;
    hudMis.text = `x${misseis}`;
    play("missil");
    add([
      sprite("missil"),
      pos(nave.pos.x + 17, nave.pos.y + 3),
      area(), move(RIGHT, VEL_MIS),
      offscreen({ destroy: true, distance: 4 }),
      "missil",
    ]);
  }
  onKeyPress("x", dispararMissil);

  function explodir(p, som = "explosao") {
    play(som);
    add([
      sprite("boom"), pos(p),
      opacity(), lifespan(0.18),
    ]);
  }

  let tempo = 0, prox = 0;
  function nascerOnda(o) {
    const hp = o.tipo === "atirador" ? 3
      : o.tipo === "capsula" ? 2 : 1;
    const tags = o.tipo === "capsula"
      ? ["inimigo", "capsula"]
      : ["inimigo", o.tipo, "perigo"];
    for (let i = 0; i < o.qtd; i++) {
      const ini = add([
        sprite(o.tipo),
        pos(396 + i * (o.e || 0), o.y),
        area(), opacity(), health(hp),
        offscreen({ destroy: true, distance: 180 }),
        { tipo: o.tipo, y0: o.y, t: i * 0.45,
          cd: 0.9 },
        ...tags,
      ]);
      ini.onDeath(() => {
        if (!ini.exists()) return;
        somar(PTS[o.tipo] || 50);
        explodir(ini.pos);
        if (o.tipo === "capsula") {
          add([
            sprite("caixa"), pos(ini.pos),
            area(), move(LEFT, 55),
            offscreen({ destroy: true,
              distance: 32 }),
            "caixa",
          ]);
        }
        destroy(ini);
      });
    }
  }

  onUpdate("inimigo", (ini) => {
    if (ini.tipo === "drone") ini.move(-95, 0);
    if (ini.tipo === "capsula") ini.move(-60, 0);
    if (ini.tipo === "atirador") {
      ini.move(-42, 0);
      ini.cd -= dt();
      if (ini.cd <= 0 && ini.pos.x < 368
        && ini.pos.x > 40) {
        ini.cd = 1.5;
        add([
          sprite("tiroIni"),
          pos(ini.pos.x - 4, ini.pos.y + 6),
          area(), move(LEFT, 150),
          offscreen({
            destroy: true, distance: 32,
          }),
          "tiroIni", "perigo",
        ]);
      }
    }
    if (ini.tipo === "onda") {
      ini.t += dt();
      ini.move(-75, 0);
      ini.pos.y = ini.y0
        + Math.sin(ini.t * 4.2) * 26;
    }
  });

  // entrada do Boss no fim das ondas
  function invocarBoss() {
    bossChamado = true;
    play("alerta-boss");
    tocarTema("tema-boss");
    add([
      text("PERIGO · BOSS", { size: 14 }),
      pos(center()), anchor("center"),
      color(239, 234, 225), opacity(),
      lifespan(1.5), z(40),
    ]);
    boss = add([
      sprite("boss"), pos(408, 95),
      area(), opacity(), health(74, 74),
      { vy: 1, cd: 1.4, alt: 0, morto: false },
      "boss", "inimigo", "perigo",
    ]);
    boss.onDeath(() => {
      if (boss.morto) return;
      boss.morto = true;
      boss.untag("inimigo");
      boss.untag("perigo");
      destroyAll("tiroIni");
      tocarTema(null);
      somar(1000);
      EXPL.forEach(([dx, dy], i) => {
        wait(i * 0.28, () => {
          shake(5);
          explodir(
            boss.pos.add(dx, dy),
            "explosao-boss",
          );
        });
      });
      wait(1.55, () => {
        if (boss.exists()) destroy(boss);
        play("vitoria");
        go("vitoria", pontos);
      });
    });
  }

  // freia em x = 306 e ataca em 2 fases
  onUpdate("boss", (b) => {
    if (b.morto) return;
    if (b.pos.x > 306) {
      b.move(-70, 0);
      return;
    }
    const f2 = b.hp() <= 37;
    const velY = f2 ? 64 : 42;
    b.move(0, Math.sign(b.vy) * velY);
    if (b.pos.y < 32) b.vy = 1;
    if (b.pos.y > 166) b.vy = -1;
    b.cd -= dt();
    if (b.cd <= 0) {
      b.cd = f2 ? 0.95 : 1.25;
      b.alt++;
      if (f2 && b.alt % 2 === 0) {
        for (const dy of [4, 20]) {
          const p = b.pos.add(-4, dy);
          const dir = nave.pos.add(9, 6)
            .sub(p).unit();
          add([
            sprite("tiroIni"), pos(p),
            area(), move(dir, 148),
            offscreen({ destroy: true,
              distance: 32 }),
            "tiroIni", "perigo",
          ]);
        }
      } else {
        for (const ang of [164, 180, 196]) {
          add([
            sprite("tiroIni"),
            pos(b.pos.x - 4, b.pos.y + 12),
            area(), move(ang, 135),
            offscreen({ destroy: true,
              distance: 32 }),
            "tiroIni", "perigo",
          ]);
        }
      }
    }
  });

  function acertar(proj, ini, dano) {
    if (!proj.exists() || !ini.exists()) return;
    destroy(proj);
    ini.hurt(dano);
    if (ini.exists()) {
      if (ini.hp() > 0) play("acerto");
      ini.opacity = 0.4;
      wait(0.06, () => {
        if (ini.exists()) ini.opacity = 1;
      });
    }
  }

  onCollide("tiro", "inimigo", (t, ini) => {
    acertar(t, ini, 1);
  });
  onCollide("missil", "inimigo", (m, ini) => {
    shake(4);
    acertar(m, ini, 8);
  });

  nave.onCollide("caixa", (c) => {
    destroy(c);
    misseis++;
    hudMis.text = `x${misseis}`;
    somar(100);
    play("coleta");
  });

  function levarDano() {
    if (invuln > 0) return;
    vidas--;
    invuln = 1.4;
    shake(3);
    play("dano");
    coracoes.forEach((c, i) => {
      c.hidden = i >= vidas;
    });
    if (vidas <= 0) {
      tocarTema(null);
      play("gameover");
      go("gameover", pontos);
    }
  }

  nave.onCollide("perigo", (p) => {
    if (p.is("tiroIni")) destroy(p);
    levarDano();
  });

  onUpdate(() => {
    tempo += dt();
    while (prox < ONDAS.length
      && tempo >= ONDAS[prox].t) {
      nascerOnda(ONDAS[prox++]);
    }
    if (!bossChamado && tempo >= TEMPO_BOSS) {
      invocarBoss();
    }
    recarga = Math.max(0, recarga - dt());
    recMis = Math.max(0, recMis - dt());
    if (invuln > 0) {
      invuln -= dt();
      nave.opacity =
        Math.sin(invuln * 30) > 0 ? 1 : 0.25;
    } else nave.opacity = 1;
    nave.pos.x = clamp(nave.pos.x, 8, 358);
    nave.pos.y = clamp(nave.pos.y, 24, 198);
  });
});

scene("gameover", (pts) => {
  const s = String(pts).padStart(5, "0");
  add([
    text(`GAME OVER\nSCORE ${s}`, {
      size: 16, align: "center",
    }),
    pos(center()), anchor("center"),
    color(239, 234, 225),
  ]);
});

scene("vitoria", (pts) => {
  const s = String(pts).padStart(5, "0");
  add([
    text(`FASE 1 COMPLETA\nSCORE ${s}`, {
      size: 16, align: "center",
    }),
    pos(center()), anchor("center"),
    color(239, 234, 225),
  ]);
});

go("jogo");
