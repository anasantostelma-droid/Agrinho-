let tela = "google";
let abaAtiva = "sobre";
let imagensGaleria = [null, null, null, null, null, null];
let inputArquivo, inputBusca;
let particulasOrgânicas = [];
let indiceFotoParaTrocar = 0;
let mensagemEnviada = false; // Controle de feedback de contato

// Cores Sustentáveis
const VERDE_BIO = "#2ecc71";
const TERRA_FORTE = "#e67e22";
const CIANO_AGUA = "#3498db";
const NEON_VERDE = "#00ff88";

const textos = {
  "sobre": "O Agrinho 2026 abraça o desafio do 'Equilíbrio entre Produção e Meio Ambiente'. Este tema propõe uma quebra de paradigma: a ideia de que para produzir mais é necessário desmatar mais caiu por terra. Através da Ciência do Solo e da Biotecnologia, o Paraná demonstra que é possível elevar a produtividade por hectare enquanto se recuperam matas ciliares e se protege o lençol freático.",
  "finalidade": "A FINALIDADE ESTRATÉGICA deste projeto é implementar o modelo de 'Intensificação Sustentável'. Os objetivos são claros: 1. Redução da pegada de carbono; 2. Preservação da biodiversidade do solo; 3. Otimização hídrica extrema. O Paraná busca atingir a meta de 'Carbono Zero' no campo até 2030.",
  "caracteristicas": "As 5 Características Fundamentais da Produção Equilibrada:",
  "exemplos": "CASOS DE SUCESSO: Comparativo de Eficiência Produtiva entre o sistema convencional e o sistema de precisão sustentável.",
  "consequencias": "IMPACTOS E RESULTADOS: O monitoramento sistemático revela que a consequência direta da produção equilibrada é a resiliência do ecossistema e a preservação da saúde do agricultor."
};

const listaCaracteristicas = [
  { t: "1. Manejo Integrado de Pragas (MIP)", d: "Uso de inimigos naturais e monitoramento biológico para reduzir defensivos químicos." },
  { t: "2. Plantio Direto na Palha", d: "Protege o solo contra erosão, mantém a umidade e aumenta o sequestro de carbono." },
  { t: "3. Agricultura de Precisão", d: "Uso de GPS e sensores para aplicar insumos apenas onde a planta realmente necessita." },
  { t: "4. Rotação de Culturas", d: "Diversificação de espécies que quebra ciclos de pragas e melhora a nutrição do solo." },
  { t: "5. Preservação de Áreas de APP", d: "Manutenção de matas ciliares que funcionam como filtros biológicos para os rios." }
];

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // Input de Busca estilo Google
  inputBusca = createInput('').attribute('placeholder', 'Equilíbrio entre Produção e Meio Ambiente...');
  inputBusca.addClass('barra-google');

  // Sistema de upload invisível
  inputArquivo = createFileInput(handleFile);
  inputArquivo.id('input-file');
  inputArquivo.style('display', 'none'); 

  // Partículas de fundo (Bio-Ambiente)
  for (let i = 0; i < 40; i++) {
    particulasOrgânicas.push({x: random(width), y: random(height), tam: random(2, 5), v: random(0.2, 1)});
  }
}

function draw() {
  desenharFundoBio();
  
  if (tela === "google") {
    inputBusca.show();
    inputBusca.position(width/2 - 200, height/2 + 20);
    desenharInterfaceGoogle();
  } else {
    inputBusca.hide();
    desenharNavbar();
    if (abaAtiva === "galeria") desenharInterfaceGaleria();
    else if (abaAtiva === "contato") desenharInterfaceContato();
    else desenharInterfaceSobre();
  }
}

function desenharFundoBio() {
  for (let i = 0; i <= height; i++) {
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(color(10, 20, 10), color(40, 30, 15), inter);
    stroke(c); line(0, i, width, i);
  }
  noStroke();
  for (let p of particulasOrgânicas) {
    p.y -= p.v;
    if (p.y < 0) p.y = height;
    fill(VERDE_BIO + "44");
    ellipse(p.x, p.y, p.tam);
  }
}

function desenharNavbar() {
  fill(0, 220); noStroke(); rect(0, 0, width, 70);
  fill(VERDE_BIO); textAlign(LEFT); textSize(20); textStyle(BOLD);
  text("🌱 SUSTENTABILIDADE 2026", 30, 45);
  let menus = ["Sobre", "Galeria", "Contato"];
  for (let i = 0; i < menus.length; i++) {
    let x = width - 400 + (i * 120);
    fill(abaAtiva === menus[i].toLowerCase() ? VERDE_BIO : 200);
    text(menus[i], x, 45);
  }
}

function desenharInterfaceSobre() {
  let ids = ["sobre", "finalidade", "caracteristicas", "exemplos", "consequencias"];
  for (let i = 0; i < ids.length; i++) {
    let y = 100 + (i * 65);
    let sel = (abaAtiva === ids[i]);
    fill(sel ? VERDE_BIO : 25); stroke(VERDE_BIO);
    rect(40, y, 220, 50, 10);
    fill(sel ? 0 : 255); noStroke(); textAlign(CENTER); textSize(12);
    text(ids[i].toUpperCase(), 150, y + 30);
  }

  // Painel de Conteúdo
  fill(0, 230); stroke(VERDE_BIO);
  rect(280, 100, width - 330, height - 150, 15);
  fill(255); noStroke(); textAlign(LEFT); textSize(17); textStyle(NORMAL);
  text(textos[abaAtiva] || textos["sobre"], 310, 135, width - 380);

  // Lógica de Gráficos e Listas
  if (abaAtiva === "caracteristicas") {
    for (let i = 0; i < listaCaracteristicas.length; i++) {
      fill(NEON_VERDE); textStyle(BOLD); textSize(16);
      text(listaCaracteristicas[i].t, 310, 260 + (i * 75));
      fill(255); textStyle(NORMAL); textSize(14);
      text(listaCaracteristicas[i].d, 310, 280 + (i * 75), width - 400);
    }
  } else if (abaAtiva === "finalidade") {
    desenharGraficoFinalidade();
  } else if (abaAtiva === "exemplos") {
    desenharBarrasExemplos();
  } else if (abaAtiva === "consequencias") {
    desenharGraficoConsequencias();
  }
}

function desenharGraficoFinalidade() {
  let metas = [
    {l: "Recuperação de Mata Ciliar", p: 94},
    {l: "Redução de Carbono (CO2)", p: 82},
    {l: "Uso de Defensivos Biológicos", p: 68}
  ];
  for (let i = 0; i < metas.length; i++) {
    let y = 300 + (i * 85);
    fill(255); textSize(15); text(metas[i].l, 310, y);
    fill(40); rect(310, y + 10, 400, 15, 10);
    fill(CIANO_AGUA); rect(310, y + 10, map(metas[i].p, 0, 100, 0, 400), 15, 10);
    fill(NEON_VERDE); textStyle(BOLD); text(metas[i].p + "%", 720, y + 23);
    textStyle(NORMAL);
  }
}

function desenharBarrasExemplos() {
  let dados = [
    {l: "PRODUÇÃO COM TECNOLOGIA BIO", v: 485, c: VERDE_BIO},
    {l: "PRODUÇÃO CONVENCIONAL", v: 310, c: TERRA_FORTE}
  ];
  for (let i = 0; i < dados.length; i++) {
    let y = 350 + (i * 95);
    fill(255); text(dados[i].l, 310, y);
    fill(dados[i].c); rect(310, y + 10, map(dados[i].v, 0, 500, 0, 400), 30, 5);
    fill(255); textStyle(BOLD); text(dados[i].v + " sc/ha", 730, y + 32);
    textStyle(NORMAL);
  }
}

function desenharGraficoConsequencias() {
  let impactos = [{l: "Solo Fértil", v: 91}, {l: "Água Pura", v: 85}, {l: "Biodiversidade", v: 78}];
  textAlign(CENTER);
  for (let i = 0; i < impactos.length; i++) {
    let x = 400 + (i * 220);
    let y = 480;
    noFill(); stroke(40); strokeWeight(12); ellipse(x, y, 110);
    stroke(VERDE_BIO); arc(x, y, 110, 110, -HALF_PI, map(impactos[i].v, 0, 100, 0, TWO_PI) - HALF_PI);
    noStroke(); fill(255); textStyle(BOLD); textSize(20); text(impactos[i].v + "%", x, y + 8);
    fill(200); textStyle(NORMAL); textSize(14); text(impactos[i].l, x, y + 80);
  }
}

function desenharInterfaceGaleria() {
  textAlign(CENTER); fill(VERDE_BIO); textSize(26); textStyle(BOLD);
  text("REPOSITÓRIO DE PRÁTICAS SUSTENTÁVEIS", width/2, 110);
  textSize(14); fill(200); text("Clique nos quadros para carregar fotos do seu sistema", width/2, 135);
  
  for (let i = 0; i < 6; i++) {
    let x = 150 + (i % 3) * ((width - 300) / 3);
    let y = 180 + floor(i / 3) * 230;
    
    stroke(VERDE_BIO); strokeWeight(2); fill(255, 10); 
    rect(x, y, 260, 190, 12);
    
    if (imagensGaleria[i]) {
      image(imagensGaleria[i], x + 10, y + 10, 240, 170);
    } else {
      noStroke(); fill(255, 80); textSize(14);
      text("📷 CLIQUE PARA\nADICIONAR IMAGEM", x + 130, y + 95);
    }
  }
}

function handleFile(f) {
  if (f.type === 'image') {
    loadImage(f.data, (img) => {
      imagensGaleria[indiceFotoParaTrocar] = img;
    });
  }
}

function desenharInterfaceContato() {
  let cx = width/2, cy = height/2;
  
  // Caixa de Diálogo
  fill(0, 240); stroke(VERDE_BIO); strokeWeight(2);
  rect(cx - 250, cy - 160, 500, 320, 20);
  
  fill(VERDE_BIO); textAlign(CENTER); textStyle(BOLD); textSize(26);
  text("CANAL DIRETO AGRINHO", cx, cy - 110);
  
  fill(255); textStyle(NORMAL); textSize(18);
  text("E-mail para suporte pedagógico:", cx, cy - 60);
  fill(CIANO_AGUA); textStyle(BOLD);
  text("ana.santos.telma@escola.pr.gov.br", cx, cy - 30);
  
  if (!mensagemEnviada) {
    // Botão de Enviar
    let sobreBotao = (mouseX > cx - 120 && mouseX < cx + 120 && mouseY > cy + 40 && mouseY < cy + 100);
    fill(sobreBotao ? NEON_VERDE : VERDE_BIO);
    noStroke();
    rect(cx - 120, cy + 40, 240, 60, 15);
    
    fill(0); textStyle(BOLD); textSize(20);
    text("ENVIAR MENSAGEM", cx, cy + 78);
  } else {
    // Feedback de Sucesso
    fill(NEON_VERDE); textStyle(BOLD); textSize(20);
    text("✔️ ENVIADA COM SUCESSO!", cx, cy + 78);
  }
}

function mousePressed() {
  if (tela === "google") return;
  
  // Navegação Superior
  if (mouseY < 70) {
    mensagemEnviada = false; // Reseta o estado ao mudar de aba
    if (mouseX > width - 400 && mouseX < width - 300) abaAtiva = "sobre";
    if (mouseX > width - 280 && mouseX < width - 180) abaAtiva = "galeria";
    if (mouseX > width - 160 && mouseX < width - 60) abaAtiva = "contato";
  }
  
  // Menu Lateral
  let ids = ["sobre", "finalidade", "caracteristicas", "exemplos", "consequencias"];
  for (let i = 0; i < 5; i++) {
    if (mouseX > 40 && mouseX < 260 && mouseY > 100 + i*65 && mouseY < 150 + i*65) {
      abaAtiva = ids[i];
    }
  }
  
  // Ação de Enviar no Contato
  if (abaAtiva === "contato") {
    let cx = width/2, cy = height/2;
    if (mouseX > cx - 120 && mouseX < cx + 120 && mouseY > cy + 40 && mouseY < cy + 100) {
      mensagemEnviada = true;
    }
  }
  
  // Ação de Upload na Galeria
  if (abaAtiva === "galeria") {
    for (let i = 0; i < 6; i++) {
      let x = 150 + (i % 3) * ((width - 300) / 3);
      let y = 180 + floor(i / 3) * 230;
      if (mouseX > x && mouseX < x + 260 && mouseY > y && mouseY < y + 190) {
        indiceFotoParaTrocar = i;
        document.getElementById('input-file').click();
      }
    }
  }
}

function keyPressed() { 
  if (keyCode === ENTER && inputBusca.value() !== "") {
    tela = "portal"; 
  }
}

function desenharInterfaceGoogle() { 
  textAlign(CENTER); 
  // Sombra suave para o logo
  fill(0, 50); text("Google", width/2 + 4, height/2 - 36);
  fill(VERDE_BIO); textSize(90); textStyle(BOLD); 
  text("Google", width/2, height/2 - 40); 
}

function windowResized() { 
  resizeCanvas(windowWidth, windowHeight); 
}