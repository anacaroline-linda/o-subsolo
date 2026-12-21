#version 300 es
// Cena de O Subsolo: fachada, porta, escada e biblioteca, descritas por fórmulas.
// Medidas em metros. A rua fica em z < 0; a descida segue na direção +z.
precision highp float;
precision highp int;
out vec4 saida;

uniform vec2 uRes;
uniform float uSemente;
uniform vec3 uCam;
uniform vec2 uGiro;     // x: para os lados, y: para cima e para baixo
uniform float uZoom;
uniform float uDesvio;  // deslocamento vertical da lente
uniform float uFoco;
uniform float uPorta;   // abertura da porta, em radianos
uniform float uLua;
uniform float uChama;   // variação das velas

const float PI = 3.14159265;
const float FY = -3.74;
const float Z0 = 1.6, RUN = .28636, RISE = .17;
const float NS = 22.;

uint estado;
float rnd() {
  estado = estado * 747796405u + 2891336453u;
  uint w = ((estado >> ((estado >> 28u) + 4u)) ^ estado) * 277803737u;
  return float((w >> 22u) ^ w) / 4294967295.;
}
float h1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float h3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float ruido(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { return .5 * ruido(p) + .25 * ruido(p * 2.1 + 3.) + .125 * ruido(p * 4.3 + 7.) + .0625 * ruido(p * 8.7); }

float caixa(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
float cil(vec3 p, float r, float h) { vec2 q = vec2(length(p.xz) - r, abs(p.y) - h); return length(max(q, 0.)) + min(max(q.x, q.y), 0.); }
float arco(vec2 p, float w, float hs) {
  return p.y > hs ? length(vec2(p.x, p.y - hs)) - w : max(abs(p.x) - w, -p.y);
}
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float rampa(float z) { return -clamp(z - Z0, 0., NS * RUN) * RISE / RUN; }

// Velas: posição da chama e intensidade
const int NV = 6;
vec4 vela(int i) {
  float f = uChama;
  if (i == 0) return vec4(-1.2, rampa(4.6) + 1.62, 4.6, 3.2 * (1. - .12 * f));
  if (i == 1) return vec4(1.2, rampa(7.3) + 1.62, 7.3, 2.4 * (1. + .10 * f));
  if (i == 2) return vec4(-.46, FY + 1.17, 12.5, 2.3 * (1. - .22 * f));
  if (i == 3) return vec4(-.31, FY + 1.06, 12.28, 1.7 * (1. + .18 * f));
  if (i == 4) return vec4(.43, FY + 1.12, 12.6, 2.1 * (1. - .10 * f));
  return vec4(0., FY + 1.42, 19.6, 1.3 * (1. + .1 * f));
}

int M; // material do ponto mais próximo
void une(inout float d, float n, int m) { if (n < d) { d = n; M = m; } }

float livros(vec3 q, float lado, float id) {
  // q.x: profundidade a partir da face da estante; q.y: altura; q.z: ao longo da parede
  float an = floor(q.y / .42);
  float y = q.y - an * .42;
  float larg = .052;
  float c = floor(q.z / larg);
  float z = q.z - (c + .5) * larg;
  float s = h2(vec2(c + id * 57., an + lado * 13.));
  float s2 = h2(vec2(c * 1.7 + 3., an * 5. + id + lado));
  float grupo = h2(vec2(floor(c / 7.) + id * 9., an + lado * 3.));
  float alt = s2 > .955 ? .001 : mix(.21, .33, s * .5 + grupo * .5);
  vec3 b = vec3(.11, alt * .5, larg * mix(.36, .49, s2));
  float d = caixa(vec3(q.x - .16 - .035 * s, y - .025 - alt * .5, z), b) - .003;
  return min(d, larg * .5 - abs(z) + .014);
}

float mapa(vec3 p) {
  float d = 1e5; M = 0;
  float ax = abs(p.x);

  // --- Vazios escavados na construção
  float vPorta = max(arco(p.xy, .95, 2.75), abs(p.z - .1) - .5);
  vec2 qe = vec2(p.x, p.y - rampa(p.z));
  float vEsc = max(max(arco(qe + vec2(0, .4), 1.1, 3.05), .35 - p.z), p.z - 8.4) * .84;
  // nichos das velas na escada
  vec3 n0 = p - vec3(-1.2, rampa(4.6) + 1.38, 4.6), n1 = p - vec3(1.2, rampa(7.3) + 1.38, 7.3);
  float vN = min(max(arco(n0.zy, .16, .34), abs(n0.x) - .2), max(arco(n1.zy, .16, .34), abs(n1.x) - .2));
  float vSala = max(max(arco(vec2(p.x, p.y - FY), 2.6, 1.5), 8.2 - p.z), p.z - 21.);
  float vazio = min(min(vPorta, vEsc), min(vSala, vN));

  if (p.z < 1.2) {
    // --- Fachada
    float parede = -p.z;
    // rusticação: sulcos horizontais e juntas alternadas
    float fila = floor(p.y / .5);
    float gy = abs(fract(p.y / .5) - .5) * .5;
    float gx = abs(fract(p.x / 1.1 + .5 * mod(fila, 2.)) - .5) * 1.1;
    float sulco = max(smoothstep(.225, .245, gy), smoothstep(.525, .545, gx));
    if (p.y < 5.2) parede += .028 * sulco;
    // janelas laterais
    vec3 j = vec3(ax - 4.1, p.y - 2.5, p.z);
    float jan = caixa(j, vec3(.62, 1.15, .3));
    parede = max(parede, -jan);
    parede = max(parede, -vazio);
    une(d, parede * .7, p.z > .36 ? 5 : 1);
    float cx = min(abs(j.x), abs(abs(j.x) - .6)), cy = min(abs(j.y - .35), abs(abs(j.y) - 1.12));
    une(d, max(max(min(cx, cy) - .035, abs(p.z - .16) - .03), max(abs(j.x) - .63, abs(j.y) - 1.16)), 3);
    une(d, caixa(j - vec3(0, 0, .22), vec3(.62, 1.15, .02)), 11);
    une(d, caixa(j - vec3(0, -1.24, -.08), vec3(.8, .06, .16)), 1);
    une(d, caixa(j - vec3(0, 1.45, -.08), vec3(.85, .08, .2)), 1);

    // moldura da porta, pilastras e cornija
    float a = arco(p.xy, .95, 2.75);
    float mold = max(max(a - .2, -a), abs(p.z) - .07);
    mold = min(mold, max(max(a - .27, -(a - .17)), abs(p.z) - .11));
    une(d, max(mold, -p.y), 1);
    une(d, caixa(vec3(p.x, p.y - 3.84, p.z + .04), vec3(.11, .2, .14)) - .01, 1);
    float pil = caixa(vec3(ax - 1.55, p.y - 2.0, p.z), vec3(.2, 2., .14));
    pil = max(pil, -caixa(vec3(ax - 1.55, p.y - 2.1, p.z + .14), vec3(.11, 1.55, .025)));
    une(d, pil, 1);
    une(d, caixa(vec3(ax - 1.55, p.y - .13, p.z), vec3(.25, .15, .2)), 1);
    une(d, caixa(vec3(ax - 1.55, p.y - 3.98, p.z), vec3(.25, .08, .2)), 1);
    une(d, caixa(vec3(p.x, p.y - 4.24, p.z), vec3(1.86, .18, .18)), 1);
    une(d, caixa(vec3(p.x, p.y - 4.47, p.z), vec3(2.0, .05, .36)), 1);
    une(d, caixa(vec3(p.x, p.y - 4.56, p.z), vec3(2.08, .04, .44)), 1);
    une(d, caixa(vec3(p.x, p.y - 5.3, p.z), vec3(30., .09, .22)), 1);

    // degraus da rua e chão nevado
    une(d, caixa(p - vec3(0, -.2, -.35), vec3(1.95, .2, .5)) - .012, 4);
    une(d, caixa(p - vec3(0, -.4, -.65), vec3(2.25, .23, .62)) - .012, 4);
    float chao = p.y + .36;
    if (chao < .4) {
      chao -= .05 * ruido(p * vec3(1.1, 0., 1.1)) + .02 * ruido(p * vec3(5., 0., 5.)) + .1 * smoothstep(1.2, 3.4, ax) * smoothstep(-2.5, -.2, p.z);
      // pegadas até a porta
      float ps = .36, k = floor(p.z / ps), l = mod(k, 2.) * 2. - 1.;
      vec2 f = vec2(p.x - l * .11 - .05 * sin(k * 1.3), p.z - (k + .5) * ps);
      if (p.z < -1.35) chao += .045 * smoothstep(1.15, .7, length(f / vec2(.055, .14)));
    }
    une(d, chao * .8, 2);

    // folhas da porta
    vec3 q = vec3(ax - .95, p.y, p.z - .16);
    q.xz = rot(-uPorta) * q.xz;
    q.x += .475;
    float folha = caixa(q - vec3(0, 1.375, 0), vec3(.468, 1.365, .035));
    vec3 r = q;
    float almofada = 1e5;
    almofada = min(almofada, caixa(r - vec3(0, .42, 0), vec3(.33, .27, 1.)));
    almofada = min(almofada, caixa(r - vec3(0, 1.3, 0), vec3(.33, .42, 1.)));
    almofada = min(almofada, caixa(r - vec3(0, 2.26, 0), vec3(.33, .36, 1.)));
    float rel = almofada < 0. ? .02 * smoothstep(0., -.025, almofada) - .016 * smoothstep(-.06, -.11, almofada) : 0.;
    une(d, (folha + rel) * .8, 3);
    // puxadores
    vec3 pq = q - vec3(-.39, 1.12, -.075);
    une(d, length(vec2(length(pq.xy) - .055, pq.z)) - .01, 9);
    une(d, length(pq - vec3(0, .06, .03)) - .026, 9);
    // bandeira em leque sobre a porta
    vec2 b = p.xy - vec2(0, 2.79);
    float ang = atan(b.y, b.x), rb = length(b);
    float passo = PI / 6.;
    float raio = abs(sin(mod(ang + passo * .5, passo) - passo * .5)) * rb - .018;
    float leque = min(min(raio, abs(rb - .33) - .02), abs(rb - .93) - .035);
    leque = max(leque, max(rb - .96, -b.y));
    leque = min(leque, max(abs(b.y) - .05, abs(p.x) - .95));
    une(d, max(leque, abs(p.z - .16) - .035), 3);
  }

  if (p.z > -.1) {
    float s = max(.36 - p.z, -vazio);
    une(d, s, 5);
    if (p.z < 9.) {
      float k = floor((p.z - Z0) / RUN), e = 1e5;
      float gasto = .022 * exp(-p.x * p.x * 3.);
      for (int i = -1; i <= 1; i++) {
        float n = clamp(k + float(i), 0., NS - 1.);
        vec2 v = vec2(p.z - (Z0 + RUN * n), p.y + RISE * n + (n > 0. ? gasto : 0.));
        // o degrau n termina onde o seguinte começa
        e = min(e, length(max(v + .012, 0.)) + min(max(v.x, v.y) + .012, 0.) - .012);
      }
      une(d, max(e * .9, .02 - p.z), 4);
    }
  }

  if (p.z > 6.5) {
    vec3 q = vec3(p.x, p.y - FY, p.z);
    // arcos estruturais
    float per = 2.6;
    float zr = mod(q.z - 8.4 + per * .5, per) - per * .5;
    float dentro = max(8.3 - q.z, q.z - 21.);
    une(d, max(max(-arco(q.xy, 2.12, 1.5), abs(zr) - .19), dentro), 5);
    // estantes
    float id = floor((q.z - 8.4) / per);
    float ze = q.z - 8.4 - (id + .5) * per;
    vec3 e = vec3(2.56 - abs(q.x), q.y - .12, ze);
    float env = max(caixa(e - vec3(.17, 1.1, 0.), vec3(.2, 1.14, 1.1)), dentro);
    if (env < .12) {
      float pr = abs(mod(e.y + .21, .42) - .21) - .014;
      float mad = max(pr, abs(e.x - .17) - .18);
      mad = min(mad, max(abs(abs(e.z) - 1.08) - .025, abs(e.x - .17) - .19));
      mad = min(mad, max(abs(e.z) - .02, abs(e.x - .17) - .18));
      mad = max(mad, max(max(e.y - 2.14, -e.y - .02), abs(e.z) - 1.105));
      une(d, max(mad, dentro), 6);
      float lv = livros(vec3(e.x, e.y, e.z), sign(q.x), id);
      lv = max(lv, max(max(e.y - 2.08, -e.y), abs(e.z) - 1.05));
      if (lv > .0 || max(max(e.y - 2.08, -e.y), abs(e.z) - 1.05) < 0.) une(d, max(lv, dentro), 7);
    } else une(d, env, 6);

    // mesa
    vec3 t = q - vec3(0, 0, 12.5);
    float cm = caixa(t - vec3(0, .6, 0), vec3(1.05, .75, .6));
    if (cm < .15) {
      une(d, caixa(t - vec3(0, .75, 0), vec3(.95, .025, .45)) - .006, 6);
      une(d, caixa(t - vec3(0, .67, 0), vec3(.86, .055, .37)), 6);
      vec3 pe = vec3(abs(t.x) - .82, t.y - .33, abs(t.z) - .34);
      une(d, (cil(pe, .032 + .012 * sin(t.y * 22.), .33)) * .8, 6);
      // pilha de livros
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        vec3 l = t - vec3(.04 + .02 * sin(fi * 5.), .807 + fi * .05, .12);
        l.xz = rot(.25 + .33 * sin(fi * 2.7 + .4)) * l.xz;
        float cp = caixa(l, vec3(.15 - .012 * fi, .023, .105 - .008 * fi));
        float mi = max(cp + .004, -(caixa(l + vec3(0, 0, .03), vec3(.3, .0165, .12 - .008 * fi))));
        une(d, min(mi, cp + .008), abs(l.y) < .016 && (l.z < -.0) ? 10 : 7);
      }
      // livro aberto
      vec3 o = t - vec3(.02, .79, -.2);
      o.xz = rot(-.12) * o.xz;
      float ox = abs(o.x);
      float curva = .034 * sin(clamp(ox / .19, 0., 1.) * 2.6) + .004;
      une(d, max(max(abs(o.y) - curva, ox - .185), abs(o.z) - .13) * .6, 10);
      une(d, caixa(o + vec3(0, .004, 0), vec3(.2, .006, .142)), 7);
      // folhas soltas
      vec3 fo = t - vec3(.62, .784, -.12); fo.xz = rot(.5) * fo.xz;
      une(d, caixa(fo, vec3(.105, .0025, .15)), 10);
      fo = t - vec3(-.68, .784, -.16); fo.xz = rot(-.35) * fo.xz;
      une(d, caixa(fo, vec3(.105, .0025, .15)), 10);
    } else une(d, cm, 6);

    // pedestal ao fundo
    une(d, caixa(q - vec3(0, .6, 19.6), vec3(.2, .6, .2)) - .01, 4);
  }

  // --- Velas e castiçais
  if (p.z > .3) for (int i = 0; i < NV; i++) {
    vec3 v = vela(i).xyz;
    if (abs(p.z - v.z) > .5) { une(d, abs(p.z - v.z) - .3, 8); continue; }
    float base = i == 0 ? rampa(4.6) + 1.38 : i == 1 ? rampa(7.3) + 1.38 : i == 5 ? FY + 1.21 : FY + .781;
    vec3 q = p - v;
    float topo = v.y - .045, meio = (topo + base) * .5;
    float cera = cil(p - vec3(v.x, meio, v.z), .021 + .003 * ruido(p * vec3(60., 12., 60.)), (topo - base) * .5) - .003;
    une(d, cera * .8, 8);
    une(d, cil(p - vec3(v.x, topo + .012, v.z), .0018, .012), 12);
    if (i > 1) {
      une(d, cil(p - vec3(v.x, base + .008, v.z), .062, .006) - .003, 9);
      une(d, cil(p - vec3(v.x, base + .035, v.z), .028, .03) - .003, 9);
    }
  }
  return d;
}

vec2 tijolo(vec3 p, out float id) {
  vec2 u = vec2(p.z, p.y * 1.0);
  if (abs(p.z - 21.) < .05 || abs(p.z - 8.2) < .05 || p.z < .5) u.x = p.x;
  // na abóbada, os tijolos acompanham a curva
  float hs = p.z < 8.3 ? rampa(p.z) + 2.65 : FY + 1.5, R = p.z < 8.3 ? 1.1 : 2.4;
  if (p.z > .5 && p.z < 20.9 && p.y > hs) u.y = hs + R * atan(p.y - hs, abs(p.x));
  vec2 g = u / vec2(.25, .075);
  float f = floor(g.y); g.x += .5 * mod(f, 2.);
  id = h2(vec2(floor(g.x), f));
  vec2 c = abs(fract(g) - .5);
  return vec2(smoothstep(.5, .455, c.x), smoothstep(.5, .37, c.y));
}
float reboco(vec3 p) { return smoothstep(.36, .47, fbm(p * 1.15 + 4.) + .06 * ruido(p * 9.)); }

float relevo(vec3 p, int m) {
  if (m == 1) return .006 * fbm(p * 7.) + .003 * ruido(p * 40.);
  if (m == 2) return .012 * ruido(p * 22.) + .004 * ruido(p * 80.);
  if (m == 3 || m == 6) return .0025 * ruido(p * vec3(70., 4., 70.));
  if (m == 4) return .008 * fbm(p * 9.) + .003 * ruido(p * 50.);
  if (m == 5) {
    float id; vec2 b = tijolo(p, id);
    float r = reboco(p);
    return mix(.012 * b.x * b.y + .006 * ruido(p * 30.) + .005 * id, .02 + .007 * fbm(p * 5.), r);
  }
  if (m == 10) return .0006 * ruido(p * 90.);
  return 0.;
}
vec3 normal(vec3 p, int m) {
  vec2 e = vec2(1, -1) * .0012;
  return normalize(
    e.xyy * (mapa(p + e.xyy) - relevo(p + e.xyy, m)) + e.yyx * (mapa(p + e.yyx) - relevo(p + e.yyx, m)) +
    e.yxy * (mapa(p + e.yxy) - relevo(p + e.yxy, m)) + e.xxx * (mapa(p + e.xxx) - relevo(p + e.xxx, m)));
}

vec4 cor(vec3 p, vec3 n, int m) { // rgb e brilho
  float f = fbm(p * 3.);
  if (p.z < .05 && n.y > .55 && m != 3 && m != 9) {
    float acum = smoothstep(.55, .85, n.y + .35 * (ruido(p * 6.) - .5));
    if (m != 2) return vec4(mix(vec3(.2, .19, .18), vec3(.8, .84, .9), acum), 0.);
  }
  if (m == 1) {
    float esc = fbm(vec3(p.x * 2.5, p.y * .45, 1.));
    return vec4(vec3(.34, .31, .265) * (.45 + .95 * esc) * (.65 + .6 * f) * mix(.55, 1., smoothstep(-.4, 1.3, p.y)), 0.);
  }
  if (m == 2) return vec4(vec3(.78, .82, .88) * mix(.22, 1., smoothstep(-5.8, -1.1, p.z)), 0.);
  if (m == 3) return vec4(vec3(.085, .05, .032) * (.6 + 1.1 * ruido(p * vec3(50., 2.5, 50.))), .25);
  if (m == 4) return vec4(vec3(.26, .235, .205) * (.5 + 1.1 * f) * mix(1., .7, exp(-p.x * p.x * 4.)), .12);
  if (m == 5) {
    if (p.y < FY + .03 && p.z > 8.) {
      vec2 g = p.xz / .5; float t = h2(floor(g)); vec2 c = abs(fract(g) - .5);
      return vec4(vec3(.17, .145, .12) * (.6 + .5 * t + .5 * f) * mix(.4, 1., smoothstep(.5, .475, max(c.x, c.y))), .3);
    }
    float id; vec2 b = tijolo(p, id);
    vec3 tj = mix(vec3(.13, .115, .1), mix(vec3(.15, .078, .05), vec3(.21, .12, .08), id) * (.7 + .5 * f), b.x * b.y);
    vec3 rb = vec3(.25, .21, .165) * (.5 + .9 * f);
    return vec4(mix(tj, rb, reboco(p)) * mix(.5, 1., smoothstep(0., .8, p.y - max(rampa(p.z), FY))), 0.);
  }
  if (m == 6) return vec4(vec3(.105, .058, .032) * (.6 + .9 * ruido(p * vec3(30., 30., 3.))), .3);
  if (m == 7) {
    float c = floor((p.z - 8.4) / .052 - .0);
    float an = floor((p.y - FY - .12) / .42);
    float s = h2(vec2(floor(c / 1.) + 3., an + sign(p.x) * 7.)), g = h2(vec2(floor(c / 6.), an * 3. + sign(p.x)));
    if (abs(p.x) < 1.) { s = h1(floor((p.y - FY - .78) / .05) + 2.); g = s; }
    vec3 a = g < .3 ? vec3(.17, .06, .038) : g < .55 ? vec3(.075, .07, .045) : g < .8 ? vec3(.2, .125, .065) : vec3(.05, .052, .06);
    a = mix(vec3(dot(a, vec3(.3, .59, .11))), a, .62) * (.45 + .85 * s); if (s > .93) a = vec3(.27, .215, .145);
    float y = mod(p.y - FY - .12, .42);
    if (abs(p.x) > 1. && s > .35) {
      float filete = max(smoothstep(.004, .002, abs(y - .07)), smoothstep(.004, .002, abs(y - .19)));
      a = mix(a, vec3(.4, .27, .1), filete * .7);
    }
    return vec4(a * (.7 + .6 * ruido(p * 60.)), .25);
  }
  if (m == 8) return vec4(.78, .68, .5, .15);
  if (m == 9) return vec4(.32, .2, .075, .8);
  if (m == 10) {
    vec3 a = vec3(.42, .34, .235) * (.8 + .35 * f);
    if (n.y > .5) { // linhas de escrita, ilegíveis
      float l = smoothstep(.35, .15, abs(fract(p.z / .0135) - .5)) * step(.4, ruido(vec3(p.x * 85., floor(p.z / .0135) * 7., 0.)));
      vec2 q = vec2(p.x - .02, p.z - 12.3);
      if (abs(q.y) < .105 && abs(abs(q.x) - .095) < .07) a *= 1. - .5 * l;
    }
    return vec4(a, 0.);
  }
  if (m == 11) return vec4(.012, .014, .018, .9);
  return vec4(vec3(.03), 0.);
}

float marcha(vec3 o, vec3 d, float tmax, int passos) {
  float t = 0.;
  for (int i = 0; i < passos; i++) {
    float h = mapa(o + d * t);
    if (h < .0005 * (1. + t * .6)) return t;
    t += h;
    if (t > tmax) break;
  }
  return t > tmax ? -1. : t;
}
bool livre(vec3 o, vec3 d, float dist) {
  float t = .006;
  for (int i = 0; i < 70; i++) {
    float h = mapa(o + d * t);
    if (h < .0006) return false;
    t += max(h, .002);
    if (t > dist) return true;
  }
  return false;
}
vec3 esfera() { float z = 2. * rnd() - 1., a = 2. * PI * rnd(); return vec3(sqrt(1. - z * z) * vec2(cos(a), sin(a)), z); }

const vec3 QUENTE = vec3(1., .47, .14);
vec3 ceu(vec3 d) { return uLua * vec3(.052, .075, .115) * (.35 + .65 * smoothstep(-.1, .9, d.y)); }

vec3 direta(vec3 p, vec3 n, vec3 v, vec4 c) {
  vec3 L = vec3(0.);
  // luar
  if (p.z < 7. && uLua > .001) {
    vec3 l = normalize(vec3(-.62, .85, -.62) + .05 * esfera());
    float k = dot(n, l);
    if (k > 0. && livre(p + n * .004, l, 14.)) {
      vec3 h = normalize(l + v);
      // a rua fica na sombra; só um recorte de luar alcança a porta
      float rec = p.z > .3 ? 1. : .1 + .9 * smoothstep(4.2, .8, abs(p.x - .25 * p.y + .3)) * smoothstep(-6.5, -1.5, p.z) * smoothstep(5.6, 3.2, p.y);
      L += rec * uLua * vec3(.3, .42, .62) * k * (c.rgb + c.a * .5 * pow(max(dot(n, h), 0.), 40.));
    }
  }
  if (p.z < -.1 && uPorta < .02) return L;
  // uma vela sorteada, conforme a influência de cada uma
  float w[NV]; float soma = 0.;
  for (int i = 0; i < NV; i++) {
    vec4 q = vela(i);
    vec3 r = q.xyz - p;
    w[i] = q.w / (dot(r, r) + .2) * (max(dot(n, normalize(r)), 0.) + .004);
    if ((p.z < 8.3) != (q.z < 8.3)) w[i] *= .35;
    soma += w[i];
  }
  float x = rnd() * soma; int e = NV - 1;
  for (int i = 0; i < NV; i++) { x -= w[i]; if (x < 0.) { e = i; break; } }
  vec4 q = vela(e);
  vec3 r = q.xyz + esfera() * vec3(.009, .02, .009) + vec3(0, .012, 0) - p;
  float d2 = dot(r, r), di = sqrt(d2); vec3 l = r / di;
  float k = dot(n, l);
  if (k > 0. && livre(p + n * .004, l, di - .035)) {
    vec3 h = normalize(l + v);
    float esp = c.a * (pow(max(dot(n, h), 0.), 50.) * 1.6);
    L += QUENTE * q.w / (d2 + .2) * k * (c.rgb + esp * (c.a > .7 ? c.rgb * 4. : vec3(.35))) * soma / w[e];
  }
  return L;
}

// Luz espalhada no ar em torno das velas
vec3 ar(vec3 o, vec3 d, float t) {
  vec3 s = vec3(0.);
  for (int i = 0; i < NV; i++) {
    vec4 q = vela(i);
    float za = i < 2 ? .5 : 8.3, zb = i < 2 ? 8.4 : 21.;
    float a = 0., b = t;
    if (abs(d.z) > 1e-4) {
      float t1 = (za - o.z) / d.z, t2 = (zb - o.z) / d.z;
      a = max(a, min(t1, t2)); b = min(b, max(t1, t2));
    }
    if (b <= a) continue;
    vec3 r = q.xyz - o;
    float m = dot(r, d), h = sqrt(max(dot(r, r) - m * m, 1e-5) + .0009);
    s += q.w * (atan((b - m) / h) - atan((a - m) / h)) / h * .0016;
    // chama
    if (m > 0. && m < t + .03) {
      vec3 c = o + d * m - q.xyz;
      float y = c.y + .02, lx = length(c.xz) + (.003 + .004 * uChama) * 0.;
      lx = length(c.xz - vec2(.05 * uChama * max(y, 0.), 0.));
      float alt = .078 * (1. + .08 * uChama);
      float u = clamp(y / alt, 0., 1.);
      float raio = .0125 * pow(sin(PI * pow(u, .62)), .8) + 1e-4;
      float nu = smoothstep(1.15, .5, lx / raio) * step(0., y) * step(y, alt);
      s += nu * mix(vec3(2.2, 1.7, 1.1), vec3(11., 10., 8.), smoothstep(.05, .4, u));
    }
  }
  return s * QUENTE * vec3(1., 1.05, 1.1);
}

void main() {
  estado = uint(gl_FragCoord.x) * 1973u + uint(gl_FragCoord.y) * 9277u + uint(uSemente) * 26699u + 1u;
  rnd(); rnd();
  vec2 uv = (gl_FragCoord.xy + vec2(rnd(), rnd()) - .5 - .5 * uRes) / uRes.y;
  uv.y -= uDesvio;
  vec3 rd = normalize(vec3(uv, uZoom));
  float ra = 2. * PI * rnd(), rr = sqrt(rnd()) * .007;
  vec3 lente = vec3(cos(ra) * rr, sin(ra) * rr, 0.);
  rd = normalize(rd * (uFoco / rd.z) - lente);
  mat2 ry = rot(uGiro.x), rx = rot(uGiro.y);
  rd.yz = rx * rd.yz; lente.yz = rx * lente.yz;
  rd.xz = ry * rd.xz; lente.xz = ry * lente.xz;
  vec3 o = uCam + lente, col = vec3(0.), peso = vec3(1.);

  for (int b = 0; b < 2; b++) {
    float t = marcha(o, rd, 40., b == 0 ? 170 : 80);
    if (t < 0.) { col += peso * ceu(rd); break; }
    mapa(o + rd * t); int m = M;
    vec3 p = o + rd * t;
    vec3 n = normal(p, m);
    if (dot(n, rd) > 0.) n = normalize(n - 1.05 * dot(n, rd) * rd);
    vec4 c = cor(p, n, m);
    if (b == 0) {
      col += ar(o, rd, t);
      if (m == 11) c.rgb += vec3(.02, .03, .045) * uLua;
    }
    vec3 L = direta(p, n, -rd, c);
    if (m == 8) { // cera: a luz da chama atravessa o topo
      for (int i = 0; i < NV; i++) { vec4 q = vela(i); float dd = length(p - q.xyz); if (dd < .4) L += QUENTE * vec3(1., 1.05, 1.) * .55 * exp(-(dd - .03) * 22.); }
    }
    L = min(L, vec3(b == 1 ? .5 : 2.5));
    col += peso * L;
    if (b == 0) col += c.rgb * (p.z < 0. ? vec3(.004, .006, .01) * uLua : vec3(.004, .0024, .0012));
    peso *= c.rgb * 1.15;
    rd = normalize(n + esfera() * .999);
    o = p + n * .005;
  }
  if (any(isnan(col)) || any(isinf(col))) col = vec3(0.);
  saida = vec4(min(col, vec3(14.)), 1.);
}
