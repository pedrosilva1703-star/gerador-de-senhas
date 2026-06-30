// Captura dos elementos industriais
const fxOutput = document.getElementById('fx-output');
const fxTxtVal = document.getElementById('fx-txt-val');
const fxBtnDown = document.getElementById('fx-btn-down');
const fxBtnUp = document.getElementById('fx-btn-up');

const fxChkU = document.getElementById('fx-chk-u');
const fxChkL = document.getElementById('fx-chk-l');
const fxChkN = document.getElementById('fx-chk-n');
const fxChkS = document.getElementById('fx-chk-s');

const fxVuBox = document.getElementById('fx-vu-box');
const fxTxtStatus = document.getElementById('fx-txt-status');
const fxTxtDesc = document.getElementById('fx-txt-desc');

// Banco de dados fixo
const dicionarioEstudio = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    num: '0123456789',
    sym: '!@#$%&*()_+-=[]{}|'
};

let tamanhoFrequencia = 12;

// Captura de incrementos via botões manuais de rack
fxBtnDown.addEventListener('click', () => {
    if (tamanhoFrequencia > 6) {
        tamanhoFrequencia--;
        sintetizarSinal();
    }
});

fxBtnUp.addEventListener('click', () => {
    if (tamanhoFrequencia < 32) {
        tamanhoFrequencia++;
        sintetizarSinal();
    }
});

// Atualização de sinal automática ao bater as chaves seletoras
[fxChkU, fxChkL, fxChkN, fxChkS].forEach(toggle => {
    toggle.addEventListener('change', sintetizarSinal);
});

// Modulador principal
function sintetizarSinal() {
    fxTxtVal.textContent = tamanhoFrequencia;
    
    let bufferSinal = '';
    let modularesContados = 0;

    if (fxChkU.checked) { bufferSinal += dicionarioEstudio.upper; modularesContados++; }
    if (fxChkL.checked) { bufferSinal += dicionarioEstudio.lower; modularesContados++; }
    if (fxChkN.checked) { bufferSinal += dicionarioEstudio.num; modularesContados++; }
    if (fxChkS.checked) { bufferSinal += dicionarioEstudio.sym; modularesContados++; }

    if (!bufferSinal) {
        fxOutput.value = '';
        fxVuBox.className = 'rack-vu-meter';
        fxTxtStatus.textContent = 'NO_SIGNAL';
        fxTxtDesc.textContent = 'Aviso: Selecione canais de entrada para modular o hash.';
        return;
    }

    // Loop de amostragem aleatória
    let sinalGerado = '';
    for (let i = 0; i < tamanhoFrequencia; i++) {
        const indexAleatorio = Math.floor(Math.random() * bufferSinal.length);
        sinalGerado += bufferSinal.charAt(indexAleatorio);
    }

    fxOutput.value = sinalGerado;
    atualizarVUMeter(tamanhoFrequencia, modularesContados);
}

// Controle físico do VU Meter e descrição técnica
function atualizarVUMeter(tamanho, filtros) {
    fxVuBox.className = 'rack-vu-meter'; // Limpa estados anteriores
    
    let nivelEntropia = tamanho * filtros;

    if (nivelEntropia < 18 || tamanho < 8) {
        fxTxtStatus.textContent = 'LOW_BAND';
        fxVuBox.classList.add('vu-fraco');
    } else if (nivelEntropia >= 18 && nivelEntropia < 36) {
        fxTxtStatus.textContent = 'MID_BAND';
        fxVuBox.classList.add('vu-medio');
    } else {
        fxTxtStatus.textContent = 'HIGH_BAND';
        fxVuBox.classList.add('vu-forte');
    }

    // Cálculo representativo simplificado para quebra de criptografia
    let combinacoes = Math.pow(filtros * 13, tamanho);
    let taxaBruteforceDias = Math.floor(combinacoes / 3500000000);

    if (taxaBruteforceDias <= 1) {
        fxTxtDesc.textContent = 'Sinal instável. Vulnerável a colisão de dados em menos de 24 horas.';
    } else {
        fxTxtDesc.textContent = `Integridade garantida. Estimativa de decodificação via força bruta: ~${taxaBruteforceDias.toLocaleString('pt-BR')} dias.`;
    }
}

// Ativação da unidade rack
sintetizarSinal();
