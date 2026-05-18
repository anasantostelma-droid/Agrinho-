let tela = "google";
let abaAtiva = "sobre";
let imagensGaleria = [null, null, null, null, null, null];
let inputArquivo, inputBusca, inputEmail;
let particulasOrgânicas = [];
let fogos = [];
let indiceFotoParaTrocar = 0;
let mensagemEnviada = false;

// Cores de Alta Tecnologia
const VERDE_BIO = "#2ecc71";
const NEON_VERDE = "#00ff88";
const CIANO_TECH = "#00d4ff";
const DARK_BG = "#050a05";

const textos = {
  "sobre": "SISTEMA DE MONITORAMENTO AGRINHO 2026: O equilíbrio entre produção e meio ambiente é a base da nova Revolução Verde. Utilizamos tecnologia para garantir produtividade máxima com impacto ambiental zero.",
  "finalidade": "OBJETIVO: Implementar a 'Lavoura de Alta Precisão'. Focamos em regeneração hídrica e sequestro de carbono para atingir metas globais de sustentabilidade.",
  "caracteristicas": "TECNOLOGIAS APLICADAS NO CAMPO (MÉTRICAS DE EFICIÊNCIA):",
  "exemplos": "INDICADORES DE PERFORMANCE REAL (PRODUTIVIDADE SC/HA):",
  "consequencias": "IMPACTOS POSITIVOS MONITORADOS NO ECOSSISTEMA:"
};

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // Input Google
  inputBusca = createInput('').attribute('placeholder', 'Digite agrinho 2026...');
  inputBusca.addClass('barra-google');

  // Input Email
  inputEmail = createInput('').attribute('placeholder', 'Digite o e-mail do destinatário...');
  inputEmail.addClass('barra-google');
  inputEmail.hide();

  // Sistema de Galeria (PC e Celular)
  inputArquivo = createFileInput(handleFile);
  inputArquivo.id('input-file');
  inputArquivo.style('display', 'none'); 

  for (let i = 0; i < 40; i++) {
    particulasOrgânicas.push({x: random(width), y: random(height), tam: random(1, 3), v: random(0.5, 1.5)});
  }
}

function draw() {
  background(DARK_BG);
  desenharFundoGrid();
  
  if (tela === "google") {
    inputBusca.show();
    inputEmail.hide();
    inputBusca.position(width/2 - 160, height/2 + 20);
    desenharInterfaceGoogle();
  } else {
    inputBusca.hide();
    desenharNavbar();
    desenharMenuLateral();
    desenharPainelConteudo();
  }

  if (mensagemEnviada) {
    for (let i = fogos.length - 1; i >= 0; i--) {
      fogos[i].update();
      fogos[i].show();
      if (fogos[i].done()) fogos.splice(i, 1);
    }
    if (random(1) < 0.15) fogos.push(new FogoArtificio());
  }
}

function desenharFundoGrid() {
  stroke(VERDE_BIO + "11");
  for (let i = 0; i < width; i += 80) line(i, 0, i, height);
  for (let i = 0; i < height; i += 80) line(0, i, width, i);
  noStroke();
  for (let p of particulasOrgânicas) {
    p.y -= p.v;
    if (p.y < 0) p.y = height;
    fill(NEON_VERDE + "44");
    ellipse(p.x, p.y, p.tam);
  }
}

function desenharInterfaceGoogle() {
  textAlign(CENTER);
  fill(VERDE_BIO); textSize(80); textStyle(BOLD);
  text("Google", width/2, height/2 - 40);
  fill(255, 150); textSize(14); textStyle(NORMAL);
  text("busque por: agrinho 2026", width/2, height/2 + 85);
}

function desenharNavbar() {
  fill(0, 220); noStroke(); rect(0, 0, width, 70);
  fill(NEON_VERDE); textAlign(LEFT); textSize(18); textStyle(BOLD);
  text("🌱 TECH AGRINHO 2026", 30, 45);
  let menus = ["Sobre", "Galeria", "Contato"];
  for (let i = 0; i < menus.length; i++) {
    let x = width - 350 + (i * 100);
    fill(abaAtiva === menus[i].toLowerCase() ? NEON_VERDE : 150);
    text(menus[i], x, 45);
  }
}

function desenharMenuLateral() {
  if (abaAtiva === "galeria" || abaAtiva === "contato") return;
  let ids = ["sobre", "finalidade", "caracteristicas", "exemplos", "consequencias"];
  for (let i = 0; i < ids.length; i++) {
    let y = 100 + (i * 65);
    let selecionado = (abaAtiva === ids[i]);
    fill(selecionado ? VERDE_BIO : 20); stroke(NEON_VERDE);
    rect(40, y, 220, 50, 5);
    fill(selecionado ? 0 : 255); noStroke(); textAlign(CENTER); textSize(11);
    text(ids[i].toUpperCase(), 150, y + 30);
  }
}

function desenharPainelConteudo() {
  if (abaAtiva === "galeria") { desenharInterfaceGaleria(); return; }
  if (abaAtiva === "contato") { desenharInterfaceContato(); return; }

  // Caixa de Texto e Gráficos
  fill(0, 150); stroke(CIANO_TECH);
  rect(280, 100, width - 330, height - 150, 10);
  fill(255); noStroke(); textAlign(LEFT); textSize(16); textStyle(NORMAL);
  text(textos[abaAtiva], 310, 140, width - 380);

  if (abaAtiva === "finalidade") {
    desenharBarra(300, "REDUÇÃO DE CARBONO", 85, NEON_VERDE);
    desenharBarra(380, "PRESERVAÇÃO DE NASCENTES", 97, CIANO_TECH);
  } else if (abaAtiva === "caracteristicas") {
    desenharBarra(300, "USO DE BIOINSUMOS (METAS)", 78, NEON_VERDE);
    desenharBarra(380, "AGRICULTURA DE PRECISÃO", 92, CIANO_TECH);
  } else if (abaAtiva === "exemplos") {
    desenharBarra(300, "PRODUÇÃO SUSTENTÁVEL (485 sc/ha)", 90, NEON_VERDE);
    desenharBarra(380, "PRODUÇÃO CONVENCIONAL (310 sc/ha)", 60, "#ff4444");
  } else if (abaAtiva === "consequencias") {
    desenharBarra(300, "RECUPERAÇÃO DA BIODIVERSIDADE", 88, NEON_VERDE);
    desenharBarra(380, "SAÚDE DO ECOSSISTEMA", 94, CIANO_TECH);
  }
}

function desenharBarra(y, label, p, col) {
  fill(255); textSize(14); text(label + " : " + p + "%", 310, y);
  fill(30); rect(310, y + 10, 400, 20, 5);
  fill(col); rect(310, y + 10, map(p, 0, 100, 0, 400), 20, 5);
}

function desenharInterfaceGaleria() {
  textAlign(CENTER); fill(NEON_VERDE); textSize(22); text("GALERIA INTERATIVA - CLIQUE NO QUADRADO", width/2, 120);
  for (let i = 0; i < 6; i++) {
    let x = 150 + (i % 3) * (width/4);
    let y = 180 + floor(i / 3) * 230;
    stroke(CIANO_TECH); fill(15); rect(x, y, 250, 180, 10);
    if (imagensGaleria[i]) {
      image(imagensGaleria[i], x+5, y+5, 240, 170);
    } else {
      fill(255, 50); noStroke(); text("ADICIONAR FOTO", x+125, y+95);
    }
  }
}

function desenharInterfaceContato() {
  let cx = width/2, cy = height/2;
  if (!mensagemEnviada) {
    fill(0, 200); stroke(NEON_VERDE); rect(cx - 200, cy - 150, 400, 300, 15);
    fill(NEON_VERDE); textAlign(CENTER); text("ENVIAR RELATÓRIO", cx, cy - 100);
    inputEmail.show();
    inputEmail.position(cx - 150, cy - 20);
    fill(NEON_VERDE); rect(cx - 80, cy + 60, 160, 50, 10);
    fill(0); text("ENVIAR", cx, cy + 92);
  } else {
    inputEmail.hide();
    fill(0, 250); stroke(CIANO_TECH); rect(cx - 200, cy - 80, 400, 160, 20);
    fill(NEON_VERDE); textSize(24); text("SUCESSO!", cx, cy - 10);
    fill(255); textSize(14); text("Obrigado por apoiar o Agrinho 2026!", cx, cy + 30);
  }
}

function handleFile(f) {
  if (f.type === 'image') {
    loadImage(f.data, img => { imagensGaleria[indiceFotoParaTrocar] = img; });
  }
}

function mousePressed() {
  if (tela === "google") return;
  
  if (mouseY < 70) {
    if (mouseX > width - 350 && mouseX < width - 250) abaAtiva = "sobre";
    if (mouseX > width - 250 && mouseX < width - 150) abaAtiva = "galeria";
    if (mouseX > width - 150 && mouseX < width - 50) abaAtiva = "contato";
    mensagemEnviada = false;
  }

  let ids = ["sobre", "finalidade", "caracteristicas", "exemplos", "consequencias"];
  for (let i = 0; i < 5; i++) {
    if (mouseX > 40 && mouseX < 260 && mouseY > 100 + i*65 && mouseY < 150 + i*65) abaAtiva = ids[i];
  }

  if (abaAtiva === "galeria") {
    for (let i = 0; i < 6; i++) {
      let x = 150 + (i % 3) * (width/4);
      let y = 180 + floor(i / 3) * 230;
      if (mouseX > x && mouseX < x+250 && mouseY > y && mouseY < y+180) {
        indiceFotoParaTrocar = i;
        document.getElementById('input-file').click();
      }
    }
  }

  if (abaAtiva === "contato" && !mensagemEnviada) {
    let cx = width/2, cy = height/2;
    if (mouseX > cx - 80 && mouseX < cx + 80 && mouseY > cy + 60 && mouseY < cy + 110) {
      if (inputEmail.value().includes("@")) mensagemEnviada = true;
      else alert("Por favor, digite um e-mail válido!");
    }
  }
}

function keyPressed() {
  if (key === 'Enter' && tela === "google") {
    if (inputBusca.value().trim().toLowerCase() === "agrinho 2026") tela = "portal";
  }
}

// Lógica de Fogos de Artifício
class FogoArtificio {
  constructor() {
    this.x = random(width); this.y = height; this.tY = random(height/2);
    this.exploded = false; this.p = []; this.c = color(random(255), 255, 150);
  }
  update() {
    if (!this.exploded) { this.y -= 6; if (this.y <= this.tY) { this.exploded = true; for(let i=0; i<20; i++) this.p.push(new P(this.x, this.y, this.c)); } }
    else { for (let i=this.p.length-1; i>=0; i--) { this.p[i].up(); if (this.p[i].life <= 0) this.p.splice(i,1); } }
  }
  show() { if (!this.exploded) { fill(255); ellipse(this.x, this.y, 4); } else { for (let part of this.p) part.sh(); } }
  done() { return this.exploded && this.p.length === 0; }
}

class P {
  constructor(x,y,c) { this.pos = createVector(x,y); this.v = p5.Vector.random2D().mult(random(2,4)); this.life = 255; this.c = c; }
  up() { this.pos.add(this.v); this.life -= 5; }
  sh() { noStroke(); fill(red(this.c), green(this.c), blue(this.c), this.life); ellipse(this.pos.x, this.pos.y, 3); }
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); }