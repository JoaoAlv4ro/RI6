export default class Mensagens {
    public boasVindas = () => {
        console.log(`
            --------- Calculadora --------- 
            Escolha uma operação para efetuar:
            [1] - Soma
            [2] - Subtração
            [3] - Multiplicação
            [4] - Divisão
            [5] - Potência
            -------------------------------
            [0] - Sair
            [6] - Ajuda
        `);
    }

    public comoUsar = () => {
        console.log(`\nBem-vindo à Calculadora em TypeScript`);
        console.log(`Para usar:`);
        console.log(`1. Primeiro escolha a operação digitando o número correspondente`);
        console.log(`2. Em seguida, digite o primeiro número quando solicitado`);
        console.log(`3. Depois digite o segundo número quando solicitado`);
        console.log(`4. O resultado será exibido automaticamente`);
        console.log(`Para encerrar digite "0" \n`);
    }
}
