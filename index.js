function calcularNivelRankeado(vitorias, derrotas) {
    // 1- Cálculo de Saldo
    let saldoVitorias = vitorias - derrotas;
    let nivel = ""; 

    // 2- VALIDAÇÃO DE ENTRADA: Se for inválido, retorna a mensagem de erro imediatamente.
    if (vitorias < 0 || isNaN(vitorias)) {
        return `Erro: A quantidade de vitórias (${vitorias}) é inválida!`;
    }

    // 3- CLASSIFICAÇÃO: Continua apenas se a entrada for válida (vitorias >= 0 e é um número).
    
    if (vitorias <= 10) { 
        nivel = "Ferro";
    } else if (vitorias <= 20) { 
        nivel = "Bronze";
    } else if (vitorias <= 50) { 
        nivel = "Prata";
    } else if (vitorias <= 80) { 
        nivel = "Ouro";
    } else if (vitorias <= 90) { 
        nivel = "Diamante";
    } else if (vitorias <= 100) { 
        nivel = "Lendário";
    } else { 
        nivel = "Imortal";
    }

    // 4. Retorna a mensagem final
    const mensagemFinal = `O Herói tem de saldo de ${saldoVitorias} e está no nível de ${nivel}`;
    return mensagemFinal;
}

// Chamadas de Função e saída final!

let resultado = calcularNivelRankeado(65, 10);
console.log(resultado); 
// Saída: O Herói tem de saldo de 55 e está no nível de Ouro

// Exemplo 2: Jogador de nível Imortal
resultado = calcularNivelRankeado(120, 5);
console.log(resultado); 
// Saída: O Herói tem de saldo de 115 e está no nível de Imortal

// Exemplo 3: Jogador de nível Ferro
resultado = calcularNivelRankeado(8, 20);
console.log(resultado);

//Valor inválido
resultado = calcularNivelRankeado(-1, 20);
console.log(resultado);

//Outro valor inválido
resultado = calcularNivelRankeado("Hahahaha, eu sou o José!", 20);
console.log(resultado);