// Funcionalidade 24: Separador de positivos e negativos.
// Objetivo: Separa positivos, negativos e zeros em grupos.
// Exemplo de entrada: { valores: [-2, 0, 5, -1] }
// Implemente conforme as regras e critérios do enunciado fornecido pelo professo   
const implemented = true;

// Desenvolva a regra de negócio e valide todos os dados de entrada.
function execute(input) {
  const {valores}=input||{}; 
  if(!Array.isArray(valores)||!valores.every(Number.isFinite)) throw new Error('Informe array de números finitos.');

  const positivos=[],negativos=[],zeros=[]; 
  for(const n of valores){if(n>0) positivos.push(n); 
    else if(n<0) negativos.push(n); 
    else zeros.push(n);}
return { positivos, negativos, zeros };
}
// Mantém o contrato de integração utilizado pela API central.
module.exports = {
  id: 24,
  name: "Separador de positivos e negativos",
  description: "Separa positivos, negativos e zeros em grupos.",
  implemented,
  execute
};
