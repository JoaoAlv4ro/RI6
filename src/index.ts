import * as readline from 'readline';
import Mensagens from './model/mensagens';
import Soma from './model/operacoes/soma';
import Subtracao from './model/operacoes/subtracao';
import Divisao from './model/operacoes/divisao';
import Multiplicacao from './model/operacoes/multiplicacao';
import Potencia from './model/operacoes/potencia';

let mensagens = new Mensagens();

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function main() {
    mensagens.boasVindas();
    perguntarOperacao();
}

function perguntarOperacao() {
    leitor.question('\nDigite o número da operação desejada: ', (operacao) => {
        if (operacao === '0') {
            console.log('Até logo!');
            return leitor.close();
        }

        if (operacao === '6') {
            mensagens.comoUsar();
            return perguntarOperacao();
        }

        // Verifica numero valido
        if (!['1', '2', '3', '4', '5'].includes(operacao)) {
            console.log('Operação não reconhecida!');
            return perguntarOperacao();
        }

        perguntarNumero1(operacao);
    });
}

function perguntarNumero1(operacao: string) {
    leitor.question('Digite o primeiro número: ', (inputNum1) => {
        const num1 = parseInt(inputNum1);
        if (isNaN(num1)) {
            console.log('Número inválido. Tente novamente.');
            return perguntarNumero1(operacao);
        }

        perguntarNumero2(operacao, num1);
    });
}

function perguntarNumero2(operacao: string, num1: number) {
    leitor.question('Digite o segundo número: ', (inputNum2) => {
        const num2 = parseInt(inputNum2);
        if (isNaN(num2)) {
            console.log('Número inválido. Tente novamente.');
            return perguntarNumero2(operacao, num1);
        }

        calcularResultado(operacao, num1, num2);
    });
}

function calcularResultado(operacao: string, num1: number, num2: number) {
    let resultado: number = 0;
    let operacaoNome: string = '';

    switch (operacao) {
        case '1':
            resultado = new Soma().calcular(num1, num2);
            operacaoNome = 'Soma';
            break;
        case '2':
            resultado = new Subtracao().calcular(num1, num2);
            operacaoNome = 'Subtração';
            break;
        case '3':
            resultado = new Multiplicacao().calcular(num1, num2);
            operacaoNome = 'Multiplicação';
            break;
        case '4':
            resultado = new Divisao().calcular(num1, num2);
            operacaoNome = 'Divisão';
            break;
        case '5':
            resultado = new Potencia().calcular(num1, num2);
            operacaoNome = 'Potência';
            break;
    }

    console.log(`\nResultado da ${operacaoNome}: ${num1} e ${num2} = ${resultado}\n`);
    
    // Continua o programa
    perguntarOperacao();
}

main();