# Code Micro

Laboratório educativo de identificação de bactérias em HTML, CSS e JavaScript puro. Sem cadastro, dependências, instalação ou conexão obrigatória com a internet.

## Abrir

Abra `Code_Micro/index.html` no navegador e escolha um modo. O antigo endereço `Code_Micro/Cadastro_Login.html` também leva ao painel.

- **Aprender:** gere amostras de bacilos e cocos e consulte a explicação do formato e da coloração de Gram.
- **Jogar:** responda duas perguntas por amostra (formato e Gram), receba correções e veja sua pontuação ao concluir oito rodadas. Cada resposta correta vale um ponto, até 16 pontos. Cada partida inclui duas amostras de cada uma das quatro combinações, em ordem aleatória.

As imagens são esquemáticas: bacilos alongados, cocos arredondados, Gram positivo roxo e Gram negativo rosa. O fundo não indica a classificação. A classificação não identifica uma espécie ou doença.

Referência: [MedlinePlus — Gram Stain](https://medlineplus.gov/lab-tests/gram-stain/).

## Arquivos

- `Code_Micro/index.html`: painel de modos.
- `Code_Micro/Front_site.html`: interface de aprendizado e jogo.
- `Code_Micro/front.css`: estilos responsivos compartilhados.
- `Code_Micro/game-core.js`: catálogo, sorteio e correção das respostas.
- `Code_Micro/app.js`: renderização das amostras, navegação das rodadas e resultados.

## Verificação

Com Node.js instalado, execute `node --test tests/game-core.test.cjs` na raiz do projeto.
