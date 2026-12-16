const test = require('node:test');
const assert = require('node:assert/strict');
const { samples, createDeck, evaluate } = require('../Code_Micro/game-core.js');

test('cada partida tem oito rodadas e inclui duas de cada combinação', () => {
  for (let attempt = 0; attempt < 50; attempt++) {
    const deck = createDeck();
    assert.equal(deck.length, 8);
    for (const sample of samples) assert.equal(deck.filter((item) => item.id === sample.id).length, 2);
  }
});

test('corrige separadamente formato e Gram em todas as combinações', () => {
  for (const sample of samples) {
    for (const shape of ['bacilo', 'coco']) {
      for (const gram of ['positivo', 'negativo']) {
        const result = evaluate(sample, shape, gram);
        assert.equal(result.shapeCorrect, shape === sample.shape);
        assert.equal(result.gramCorrect, gram === sample.gram);
        assert.equal(result.points, Number(shape === sample.shape) + Number(gram === sample.gram));
      }
    }
  }
});

test('respostas incompletas ou inválidas não podem ser pontuadas', () => {
  for (const [shape, gram] of [[null, null], ['coco', null], [null, 'positivo'], ['outro', 'negativo']]) {
    assert.throws(() => evaluate(samples[0], shape, gram));
  }
});

test('partida perfeita soma 16 pontos e novas partidas são independentes', () => {
  const first = createDeck(() => 0.5);
  assert.equal(first.reduce((total, sample) => total + evaluate(sample, sample.shape, sample.gram).points, 0), 16);
  first.pop();
  assert.equal(createDeck().length, 8);
  assert.equal(samples.length, 4);
});
