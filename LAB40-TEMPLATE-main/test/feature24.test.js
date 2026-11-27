const test = require('node:test');
const assert = require('node:assert/strict');
const feature = require('../src/features/feature24');
test('separa sinais preservando a ordem', () => {
 assert.deepEqual(feature.execute({ valores: [-2, 0, 5, -1] }), {
 positivos: [5], negativos: [-2, -1], zeros: [0]
 });
});
test('classifica listas homogêneas e lista vazia', () => {
 assert.deepEqual(feature.execute({ valores: [1, 2] }), { positivos: [1, 2], negativos: [], zeros: [] });
 assert.deepEqual(feature.execute({ valores: [-1, -2] }), { positivos: [], negativos: [-1, -2], zeros: [] });
 assert.deepEqual(feature.execute({ valores: [] }), { positivos: [], negativos: [], zeros: [] });
});
test('rejeita elemento inválido', () => {
 assert.throws(() => feature.execute({ valores: [1, '0'] }), { name: 'Error' });
});