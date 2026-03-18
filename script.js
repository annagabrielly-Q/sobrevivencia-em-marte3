let oxigenio = (prompt("insira a quantidade de oxigenio restantes (em litros:"));
let pessoas = Number (prompt('insira a quantidade de pessoas em marte:'));
const consumoDiario = 15; // litros por pessoa.

// consumo totalé baseado na quantidade de pessoas multiplicado pelo consumo diário por pessoas.
let ConsumototalBase = pessoas * consumoDiario;
let diasRestantes = oxigenio / ConsumototalBase;

alert(`relatório de marte: restam: ${diasRestantes.toFixed(0)} dias de oxigênio!!`);

alert('olá');