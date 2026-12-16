(function (root) {
  'use strict';
  const samples = Object.freeze([
    { id: 'bacilo-positivo', shape: 'bacilo', gram: 'positivo', title: 'Bacilo Gram positivo' },
    { id: 'bacilo-negativo', shape: 'bacilo', gram: 'negativo', title: 'Bacilo Gram negativo' },
    { id: 'coco-positivo', shape: 'coco', gram: 'positivo', title: 'Coco Gram positivo' },
    { id: 'coco-negativo', shape: 'coco', gram: 'negativo', title: 'Coco Gram negativo' }
  ].map(Object.freeze));

  // Two of each combination ensure every challenge covers all four types.
  function createDeck(random = Math.random) {
    const deck = [...samples, ...samples];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  function evaluate(sample, shape, gram) {
    if (!['bacilo', 'coco'].includes(shape) || !['positivo', 'negativo'].includes(gram)) {
      throw new Error('Responda às duas perguntas antes de conferir.');
    }
    const shapeCorrect = shape === sample.shape;
    const gramCorrect = gram === sample.gram;
    return { shapeCorrect, gramCorrect, points: Number(shapeCorrect) + Number(gramCorrect) };
  }

  const api = { samples, createDeck, evaluate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MicroGame = api;
})(globalThis);
