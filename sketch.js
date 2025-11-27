let tipo, razao, primeiro, segundo, terceiro;
let respostaCorreta;
let pontuacao = 0;
let vidas = 3;
let nivel = 1;
let acertos = 0;
let tutorialAtivo = true;
let dicasUsadas = 0;

function setup() {
    noCanvas();
    if (tutorialAtivo) {
        mostrarTutorial();
    } else {
        gerarSequencia();
    }
}

function gerarSequencia() {
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("explicacao").innerHTML = "";
    dicasUsadas = 0;

    // Escolher tipo da sequência
    tipo = random(["Aritmética", "Geométrica"]);

    // Ajustar dificuldade por nível
    let minNum, maxNum, minRazao, maxRazao;
    if (nivel <= 2) {
        minNum = 1; maxNum = 10; minRazao = 2; maxRazao = 5;
    } else if (nivel <= 4) {
        minNum = 5; maxNum = 20; minRazao = 2; maxRazao = 8;
    } else {
        minNum = 10; maxNum = 50; minRazao = 3; maxRazao = 12;
    }

    primeiro = int(random(minNum, maxNum));
    razao = int(random(minRazao, maxRazao));

    if (tipo === "Aritmética") {
        segundo = primeiro + razao;
        terceiro = segundo + razao;
        respostaCorreta = terceiro + razao;
    } else {
        segundo = primeiro * razao;
        terceiro = segundo * razao;
        respostaCorreta = terceiro * razao;
    }

    atualizarInterface();
}

function verificar() {
    let r = Number(document.getElementById("resposta").value);

    if (r === respostaCorreta) {
        document.getElementById("resultado").style.color = "#28a745";
        document.getElementById("resultado").style.background = "linear-gradient(135deg, #d4edda, #c3e6cb)";
        document.getElementById("resultado").style.border = "2px solid #28a745";
        document.getElementById("resultado").innerHTML = "🎉 Acertou! Parabéns!";
        
        criarConfete();
        pontuacao += (nivel * 10) - (dicasUsadas * 2);
        acertos++;
        
        // Verificar se subiu de nível
        if (acertos % 5 === 0) {
            nivel++;
            mostrarLevelUp();
        }
        
        setTimeout(() => gerarSequencia(), 1500);
    } else {
        vidas--;
        document.getElementById("resultado").style.color = "#dc3545";
        document.getElementById("resultado").style.background = "linear-gradient(135deg, #f8d7da, #f5c6cb)";
        document.getElementById("resultado").style.border = "2px solid #dc3545";
        
        criarTremor();
        
        if (vidas <= 0) {
            document.getElementById("resultado").innerHTML = "💀 Game Over! Fim de jogo!";
            mostrarGameOver();
            setTimeout(() => reiniciarJogo(), 3000);
        } else {
            document.getElementById("resultado").innerHTML = 
                `❌ Errado! Vidas restantes: ${vidas}`;
        }
    }

    document.getElementById("resposta").value = "";
    atualizarInterface();
}

function pular() {
    vidas--;
    if (vidas <= 0) {
        document.getElementById("resultado").innerHTML = "💀 Game Over!";
        setTimeout(() => reiniciarJogo(), 2000);
    } else {
        gerarSequencia();
    }
    atualizarInterface();
}

function mostrarExplicacao() {
    let texto = "";

    if (tipo === "Aritmética") {
        texto = `Sequência Aritmética → soma a razão.<br>
                 Razão = ${segundo} - ${primeiro} = ${razao}`;
    } else {
        texto = `Sequência Geométrica → multiplica pela razão.<br>
                 Razão = ${segundo} ÷ ${primeiro} = ${razao}`;
    }

    document.getElementById("explicacao").innerHTML = texto;
}

function mostrarDica() {
    if (dicasUsadas >= 2) {
        alert("Você já usou todas as dicas para esta questão!");
        return;
    }
    
    dicasUsadas++;
    let dica = "";
    
    if (dicasUsadas === 1) {
        if (tipo === "Aritmética") {
            dica = `💡 Dica 1: Esta é uma sequência aritmética. Observe a diferença entre os números.`;
        } else {
            dica = `💡 Dica 1: Esta é uma sequência geométrica. Observe como os números se multiplicam.`;
        }
    } else {
        if (tipo === "Aritmética") {
            dica = `💡 Dica 2: A diferença entre números consecutivos é ${razao}. Some ${razao} ao último número.`;
        } else {
            dica = `💡 Dica 2: Cada número é multiplicado por ${razao}. Multiplique ${terceiro} por ${razao}.`;
        }
    }
    
    document.getElementById("explicacao").innerHTML = dica;
}

function mostrarTutorial() {
    document.getElementById("game-container").innerHTML = `
        <div id="tutorial">
            <h2>📚 Tutorial - Como Jogar</h2>
            <div class="tutorial-step" style="animation-delay: 0.1s">
                <h3>🎯 Objetivo</h3>
                <p>Descubra o próximo número da sequência!</p>
            </div>
            
            <div class="tutorial-step" style="animation-delay: 0.2s">
                <h3>🔢 Tipos de Sequência</h3>
                <p><strong>Aritmética:</strong> Soma sempre o mesmo número<br>
                <span style="color: #28a745; font-weight: bold;">Exemplo: 2, 5, 8, 11 (soma +3)</span></p>
                <p><strong>Geométrica:</strong> Multiplica sempre pelo mesmo número<br>
                <span style="color: #dc3545; font-weight: bold;">Exemplo: 2, 6, 18, 54 (multiplica ×3)</span></p>
            </div>
            
            <div class="tutorial-step" style="animation-delay: 0.3s">
                <h3>❤️ Sistema de Vidas</h3>
                <p>Você tem <span style="color: #dc3545; font-weight: bold;">3 vidas</span>. Perde uma vida a cada erro ou pulo.</p>
            </div>
            
            <div class="tutorial-step" style="animation-delay: 0.4s">
                <h3>🏆 Níveis de Dificuldade</h3>
                <p><strong style="color: #28a745;">Nível 1-2:</strong> Números pequenos (1-10)<br>
                <strong style="color: #ffc107;">Nível 3-4:</strong> Números médios (5-20)<br>
                <strong style="color: #dc3545;">Nível 5+:</strong> Números grandes (10-50)</p>
                <p>🎊 Suba de nível a cada 5 acertos!</p>
            </div>
            
            <div class="tutorial-step" style="animation-delay: 0.5s">
                <h3>💡 Dicas e Pontuação</h3>
                <p>• Use até <strong>2 dicas</strong> por questão<br>
                • Pontuação: <span style="color: #6f42c1; font-weight: bold;">Nível × 10 - Dicas × 2</span><br>
                • Botão "Como funciona?" mostra a explicação completa</p>
            </div>
            
            <button onclick="iniciarJogo()" class="start-btn">🚀 Começar a Jogar!</button>
        </div>
    `;
    
    // Adicionar animação de entrada aos elementos
    const steps = document.querySelectorAll('.tutorial-step');
    steps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.animation = `slideInUp 0.6s ease forwards ${index * 0.1}s`;
    });
}

function iniciarJogo() {
    tutorialAtivo = false;
    document.getElementById("game-container").innerHTML = `
        <div id="nivel-info"></div>
        <div id="vidas-info"></div>
        <p id="descricao"></p>
        <p id="sequencia"></p>

        <input type="number" id="resposta" placeholder="Digite o próximo número">
        <div class="botoes">
            <button onclick="verificar()">✅ Enviar</button>
            <button onclick="mostrarDica()">💡 Dica</button>
            <button onclick="pular()">⏭️ Pular</button>
        </div>

        <p id="resultado"></p>
        <p id="pontuacao"></p>

        <div class="botoes-extra">
            <button onclick="mostrarExplicacao()">📖 Como funciona?</button>
            <button onclick="reiniciarJogo()">🔄 Reiniciar</button>
            <button onclick="voltarTutorial()">📚 Tutorial</button>
        </div>
        <p id="explicacao"></p>
    `;
    gerarSequencia();
}

function atualizarInterface() {
    document.getElementById("descricao").innerHTML = `<span style="font-size: 1.2em; color: #6f42c1;">📊 Tipo: ${tipo}</span>`;
    document.getElementById("sequencia").innerHTML = `${primeiro}, ${segundo}, ${terceiro}, <span style="color: #dc3545; animation: blink 1s infinite;">?</span>`;
    document.getElementById("pontuacao").innerHTML = `💎 Pontuação: ${pontuacao}`;
    document.getElementById("nivel-info").innerHTML = `🏆 Nível: ${nivel} <span style="color: #28a745;">(${acertos % 5}/5 para próximo nível)</span>`;
    document.getElementById("vidas-info").innerHTML = `❤️ Vidas: ${"💖".repeat(vidas)}${"🖤".repeat(3-vidas)}`;
}

function reiniciarJogo() {
    pontuacao = 0;
    vidas = 3;
    nivel = 1;
    acertos = 0;
    gerarSequencia();
}

function voltarTutorial() {
    tutorialAtivo = true;
    mostrarTutorial();
}

function criarConfete() {
    for (let i = 0; i < 50; i++) {
        const confete = document.createElement('div');
        confete.style.position = 'fixed';
        confete.style.left = Math.random() * 100 + 'vw';
        confete.style.top = '-10px';
        confete.style.width = '10px';
        confete.style.height = '10px';
        confete.style.backgroundColor = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'][Math.floor(Math.random() * 5)];
        confete.style.borderRadius = '50%';
        confete.style.pointerEvents = 'none';
        confete.style.zIndex = '1000';
        confete.style.animation = `confeteFall ${Math.random() * 2 + 1}s linear forwards`;
        
        document.body.appendChild(confete);
        
        setTimeout(() => {
            if (confete.parentNode) {
                confete.parentNode.removeChild(confete);
            }
        }, 3000);
    }
}

function criarTremor() {
    const container = document.getElementById('game-container');
    container.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        container.style.animation = 'containerFloat 6s ease-in-out infinite';
    }, 500);
}

function mostrarLevelUp() {
    const levelUpDiv = document.createElement('div');
    levelUpDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 30px;
            border-radius: 20px;
            text-align: center;
            z-index: 1000;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            animation: levelUpAnimation 2s ease-in-out;
        ">
            <h2 style="margin: 0; font-size: 2em;">🎉 LEVEL UP! 🎉</h2>
            <p style="margin: 10px 0; font-size: 1.5em;">Nível ${nivel}</p>
            <p style="margin: 0;">Parabéns! Você evoluiu!</p>
        </div>
    `;
    
    document.body.appendChild(levelUpDiv);
    
    setTimeout(() => {
        if (levelUpDiv.parentNode) {
            levelUpDiv.parentNode.removeChild(levelUpDiv);
        }
    }, 2000);
}

function mostrarGameOver() {
    const gameOverDiv = document.createElement('div');
    gameOverDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #dc3545, #c82333);
            color: white;
            padding: 30px;
            border-radius: 20px;
            text-align: center;
            z-index: 1000;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            animation: gameOverAnimation 2s ease-in-out;
        ">
            <h2 style="margin: 0; font-size: 2em;">💀 GAME OVER 💀</h2>
            <p style="margin: 10px 0; font-size: 1.2em;">Pontuação Final: ${pontuacao}</p>
            <p style="margin: 0;">Tente novamente!</p>
        </div>
    `;
    
    document.body.appendChild(gameOverDiv);
    
    setTimeout(() => {
        if (gameOverDiv.parentNode) {
            gameOverDiv.parentNode.removeChild(gameOverDiv);
        }
    }, 3000);
}
