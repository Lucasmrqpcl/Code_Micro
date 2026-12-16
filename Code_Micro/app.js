(() => {
  'use strict';
  const { samples, createDeck, evaluate } = window.MicroGame;
  const $ = (id) => document.getElementById(id);
  const playing = new URLSearchParams(window.location.search).get('modo') === 'jogar';
  let deck = [];
  let round = 0;
  let score = 0;
  let shapeScore = 0;
  let gramScore = 0;
  let answered = false;
  let previousSample = null;

  function explanation(sample) {
    const shape = sample.shape === 'bacilo' ? 'alongado, em forma de bastonete' : 'arredondado, em forma de esfera';
    const color = sample.gram === 'positivo' ? 'roxa' : 'rosa';
    return '<p>O formato é <strong>' + shape + '</strong>. A coloração <strong>' + color + '</strong> indica <strong>Gram ' + sample.gram + '</strong>.</p>';
  }

  function renderSample(sample, reveal) {
    const area = $('area');
    area.replaceChildren();
    area.setAttribute('aria-label', (reveal ? sample.title + '. ' : 'Amostra ' + (round + 1) + ': ') + 'Bactérias ' + (sample.shape === 'bacilo' ? 'alongadas' : 'arredondadas') + ', de cor ' + (sample.gram === 'positivo' ? 'roxa' : 'rosa') + '.');
    for (let i = 0; i < 50; i++) {
      const micro = document.createElement('span');
      micro.className = 'micro ' + sample.shape + ' ' + sample.gram;
      micro.setAttribute('aria-hidden', 'true');
      // Polar coordinates keep organisms inside the field at any screen size.
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * 41;
      micro.style.left = (50 + Math.cos(angle) * radius) + '%';
      micro.style.top = (50 + Math.sin(angle) * radius) + '%';
      micro.style.setProperty('--delay', ((i % 10) * -0.18) + 's');
      micro.style.transform = 'translate(-50%, -50%) rotate(' + (Math.random() * 180) + 'deg)';
      area.appendChild(micro);
    }
  }

  function generateLearningSample() {
    const choices = samples.filter((sample) => sample !== previousSample);
    const sample = choices[Math.floor(Math.random() * choices.length)];
    previousSample = sample;
    renderSample(sample, true);
    $('informacoes').innerHTML = '<h3 class="sample-name">' + sample.title + '</h3>' + explanation(sample) + '<p>Observe a cor das próprias bactérias, e não o fundo da amostra.</p>';
    $('generate').textContent = 'Gerar outra amostra ↻';
  }

  function updateScore() {
    $('round-label').textContent = 'Rodada ' + (round + 1) + ' de ' + deck.length;
    $('score-label').textContent = score + ' / ' + (deck.length * 2) + ' pontos';
    $('progress').value = round + Number(answered);
  }

  function showRound(focus = false) {
    answered = false;
    $('answer-form').reset();
    $('answer-form').querySelectorAll('input, button').forEach((element) => { element.disabled = false; });
    $('feedback').hidden = true;
    $('feedback').replaceChildren();
    $('next').hidden = true;
    $('check').hidden = false;
    $('sample-number').textContent = 'AMOSTRA ' + String(round + 1).padStart(2, '0');
    renderSample(deck[round], false);
    updateScore();
    if (focus) $('quiz-title').focus();
  }

  function startGame(focus = false) {
    deck = createDeck();
    round = score = shapeScore = gramScore = 0;
    $('result').hidden = true;
    $('lab-content').hidden = false;
    showRound(focus);
  }

  $('generate').addEventListener('click', generateLearningSample);
  $('answer-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!playing || answered || !$('answer-form').reportValidity()) return;
    const data = new FormData($('answer-form'));
    const sample = deck[round];
    const result = evaluate(sample, data.get('shape'), data.get('gram'));
    answered = true;
    score += result.points;
    shapeScore += Number(result.shapeCorrect);
    gramScore += Number(result.gramCorrect);
    $('answer-form').querySelectorAll('input, button').forEach((element) => { element.disabled = true; });
    $('check').hidden = true;
    const feedback = $('feedback');
    feedback.className = 'feedback ' + (result.points === 2 ? 'success' : 'review');
    feedback.innerHTML = '<strong>' + (result.points === 2 ? 'Muito bem! Você acertou as duas.' : 'Vamos observar mais de perto.') + ' +' + result.points + (result.points === 1 ? ' ponto' : ' pontos') + '</strong><ul><li>' + (result.shapeCorrect ? '✓ Formato correto' : '✗ Formato incorreto') + ': ' + sample.shape + '.</li><li>' + (result.gramCorrect ? '✓ Coloração correta' : '✗ Coloração incorreta') + ': Gram ' + sample.gram + '.</li></ul>' + explanation(sample);
    feedback.hidden = false;
    $('next').textContent = round === deck.length - 1 ? 'Ver resultado →' : 'Próxima amostra →';
    $('next').hidden = false;
    updateScore();
    $('next').focus();
  });

  $('next').addEventListener('click', () => {
    if (!answered) return;
    if (round < deck.length - 1) {
      round++;
      showRound(true);
      return;
    }
    $('lab-content').hidden = true;
    $('result').hidden = false;
    $('final-score').textContent = score + ' / ' + (deck.length * 2);
    $('shape-score').textContent = shapeScore + ' / ' + deck.length;
    $('gram-score').textContent = gramScore + ' / ' + deck.length;
    $('result-message').textContent = score === 16 ? 'Olhar de cientista! Você identificou todos os formatos e colorações.' : score >= 10 ? 'Bom trabalho! Revise as correções e tente superar sua pontuação.' : 'Cada amostra é uma chance de aprender. Explore o modo Aprender e tente novamente.';
    $('result-title').focus();
  });
  $('restart').addEventListener('click', () => startGame(true));

  $('learning').hidden = playing;
  $('quiz').hidden = !playing;
  $('generate').hidden = playing;
  $('scorebar').hidden = !playing;
  document.title = 'Code Micro — ' + (playing ? 'Jogar' : 'Aprender');
  if (playing) {
    $('mode-label').textContent = 'DESAFIO DE MICROBIOLOGIA';
    $('page-title').textContent = 'Que bactéria é essa?';
    $('page-description').textContent = 'Oito amostras. Duas perguntas por rodada. Um novo olhar para a ciência.';
    $('mode-badge').textContent = 'Jogar';
    startGame();
  } else {
    $('mode-label').textContent = 'APRENDER NA PRÁTICA';
  }
})();
