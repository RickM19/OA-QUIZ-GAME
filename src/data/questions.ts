import type { QuizQuestion } from "../types/quiz";

export const POINTS_PER_QUESTION = 100;
export const TOTAL_MISSION_CHALLENGES = 10;
export const PASSING_SCORE = 700;

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    type: "multiple-choice",
    topic: "Algoritmos",
    title: "Entenda o que é um algoritmo",
    diary: {
      title: "O computador não abre",
      text: "LAB abriu o modo de recuperação do sistema. Para liberar a primeira camada de segurança, ele precisa confirmar se você domina a base de todo programa: o conceito de algoritmo.",
    },
    conceptTitle: "Conceito · Algoritmos",
    context:
      'Pense em quando você vai realizar alguma tarefa, como cozinhar: primeiro você separa o que vai usar, depois faz uma ação de cada vez, seguindo uma ordem lógica, até terminar. A alteração da ordem das ações, como tentar fritar batatas sem antes esquentar o óleo, fará com que a tarefa não atinja o resultado esperado. Na computação, os computadores também precisam desse tipo de instruções passo a passo, ordenadas logicamente, para conseguirem realizar qualquer tarefa. Esse "manual de instruções" tem o nome de algoritmo.',
    question:
      "Qual das alternativas abaixo melhor descreve o que é um algoritmo?",
    options: [
      {
        id: "A",
        text: "Um conjunto de ações que podem ser feitas em qualquer ordem, desde que todas sejam executadas no final.",
      },
      {
        id: "B",
        text: "Uma sequência finita, clara e ordenada de passos para resolver um problema ou realizar uma tarefa.",
      },
      {
        id: "C",
        text: "Um código escrito exclusivamente em uma linguagem de programação, que não pode ser explicado em português.",
      },
      {
        id: "D",
        text: "Uma lista infinita de instruções repetitivas que o computador executa sem precisar de um ponto de parada.",
      },
    ],
    correctOptionId: "B",
    hint: "Observe três características essenciais de um bom algoritmo: ele precisa ter ordem, clareza e um fim definido.",
    feedback: {
      correct:
        "Isso mesmo! Um algoritmo é um passo a passo lógico, claro, na ordem certa e com fim — e pode ser descrito até em português ou em forma de esquema, não apenas em código.",
      incorrect:
        "Quase! Todas as opções falam de instruções, mas repare nos detalhes: na A, a ordem importa; na C, algoritmos não existem apenas em código; e na D, um algoritmo precisa ter fim. A alternativa correta é a B.",
    },
    points: POINTS_PER_QUESTION,
  },
  {
    id: 2,
    type: "multiple-choice",
    topic: "Tipos de dados",
    title: "Classifique os tipos de dados",
    diary: {
      title: "Leitura de registros",
      text: "O terminal de recuperação encontrou um cadastro salvo na memória. Ajude LAB a identificar o tipo exato de cada dado para que o sistema consiga interpretá-lo corretamente.",
    },
    conceptTitle: "Conceito · Tipos de dados",
    context:
      "Quando você joga um jogo, ele precisa guardar múltiplas informações de diferentes tipos de dados: seu nome, suas vidas restantes, seu tempo em jogo, entre outras. Para o computador, saber o tipo de cada informação é essencial, porque cada tipo é tratado de uma forma diferente. Na programação, os tipos básicos mais comuns são: String (textos, geralmente entre aspas), Inteiro (números sem casas decimais), Decimal (números com casas decimais) e Booleano (respostas de apenas dois estados: verdadeiro ou falso).",
    promptIntro:
      "Imagine o cadastro de um personagem de jogo com as quatro informações abaixo, nessa ordem:",
    codeBlock: {
      label: "REGISTRO DO PERSONAGEM",
      content: [
        'Nome de usuário: "João12"',
        "Quantidade de vidas: 3",
        "Tempo de partida (em segundos): 12.5",
        "Fase desbloqueada?: verdadeiro",
      ].join("\n"),
    },
    question:
      "Qual das alternativas apresenta corretamente o tipo de dado de cada informação, na ordem em que aparecem?",
    options: [
      {
        id: "A",
        text: "String, Inteiro, Decimal e Booleano.",
      },
      {
        id: "B",
        text: "String, Decimal, Inteiro e Booleano.",
      },
      {
        id: "C",
        text: "String, Inteiro, Decimal e String.",
      },
      {
        id: "D",
        text: "String, Inteiro, Inteiro e Booleano.",
      },
    ],
    correctOptionId: "A",
    hint: "Repare nas aspas do texto, na presença ou ausência de ponto decimal nos números e note que 'verdadeiro' não está entre aspas.",
    feedback: {
      correct:
        'Muito bem! "João12" é texto (String), 3 é um número sem casa decimal (Inteiro), 12.5 tem casa decimal (Decimal) e verdadeiro representa um estado lógico (Booleano).',
      incorrect:
        "Quase! Observe os detalhes entre os tipos: Na B, os tipos Decimal e Inteiro estão invertidos (3 é inteiro e 12.5 é decimal). Na C, verdadeiro não é uma String — mesmo sendo escrito como palavra, ele representa um estado lógico (Booleano). Na D, 12.5 possui parte fracionária, então não pode ser classificado como Inteiro. A alternativa correta é a A.",
    },
    points: POINTS_PER_QUESTION,
  },
  {
    id: 3,
    type: "multiple-choice",
    topic: "Variáveis",
    title: "Acompanhe o valor de uma variável",
    diary: {
      title: "Atualização na memória",
      text: "Durante o diagnóstico, o sistema executou três instruções seguidas sobre a mesma variável. LAB precisa saber qual valor ficou guardado ao final para validar o processo.",
    },
    conceptTitle: "Conceito · Variáveis",
    context:
      "Na programação, uma variável funciona como uma caixa com etiqueta onde o computador guarda uma informação que pode mudar enquanto o programa roda. Um detalhe importante é que ela guarda apenas um valor por vez: sempre que um novo valor é atribuído à variável, o valor antigo é substituído pelo novo.",
    promptIntro:
      "Observe a sequência de instruções abaixo, executada de cima para baixo:",
    codeBlock: {
      label: "SEQUÊNCIA DE INSTRUÇÕES",
      content: [
        "resultado = 20",
        "resultado = resultado - 5",
        "resultado = 10",
      ].join("\n"),
    },
    question:
      "Ao final dessas três linhas, qual será o valor guardado na variável resultado?",
    options: [
      {
        id: "A",
        text: "15, pois o valor final resulta da subtração feita na segunda linha.",
      },
      {
        id: "B",
        text: "25, pois o computador soma todos os valores que aparecem após a primeira linha.",
      },
      {
        id: "C",
        text: "10, pois a última atribuição substitui o valor que estava guardado anteriormente.",
      },
      {
        id: "D",
        text: "20, pois uma variável mantém sempre o primeiro valor que recebeu.",
      },
    ],
    correctOptionId: "C",
    hint: "Acompanhe linha por linha de cima para baixo e lembre-se de que o sinal '=' substitui o valor anterior da variável.",
    feedback: {
      correct:
        "Muito bem! Uma variável armazena apenas um valor por vez. Primeiro resultado recebeu 20, depois passou a valer 15 (20 - 5) e, por fim, a linha resultado = 10 substituiu o valor anterior por 10.",
      incorrect:
        "Quase! Observe o que acontece em cada linha: Na A, 15 é o valor da variável apenas na segunda linha, antes da última atualização. Na B, a terceira linha não está somando 10 ao valor anterior, mas sim substituindo-o. Na D, variáveis podem mudar de valor ao longo do programa; o valor inicial não fica travado. A alternativa correta é a C.",
    },
    points: POINTS_PER_QUESTION,
  },
  {
    id: 4,
    type: "multiple-choice",
    topic: "Condicionais",
    title: "Decida o caminho com uma condição",
    diary: {
      title: "Verificação de acesso",
      text: "O módulo de verificação do computador usa desvios condicionais para decidir o que fazer. Teste sua leitura de uma estrutura se / senão antes de avançar.",
    },
    conceptTitle: "Conceito · Estruturas condicionais",
    context:
      'No nosso dia a dia, tomamos decisões o tempo todo com base em condições: "se estiver chovendo, levo o guarda-chuva; senão, saio sem ele". Na programação, isso funciona da mesma forma por meio das estruturas condicionais (como o se / senão). O computador avalia uma condição lógica — que só pode ser verdadeira ou falsa — e, a partir desse resultado, escolhe qual caminho de instruções vai executar.',
    promptIntro:
      "Observe o trecho de lógica abaixo, usado para verificar se o orçamento de uma pessoa é suficiente para comprar um celular:",
    codeBlock: {
      label: "TRECHO DE LÓGICA",
      content: [
        "orcamento = 1200",
        "se (orcamento >= 1500) então",
        '    mostrar("Compra aprovada")',
        "senão",
        '    mostrar("Saldo insuficiente")',
      ].join("\n"),
    },
    question: "O que será exibido na tela ao executar esse código?",
    options: [
      {
        id: "A",
        text: "Compra aprovada, pois a variável orcamento possui um valor maior que zero.",
      },
      {
        id: "B",
        text: "As duas mensagens em sequência, pois o programa executa todos os blocos de cima para baixo.",
      },
      {
        id: "C",
        text: "Nada será exibido, pois o código só funciona quando o valor de orcamento é exatamente igual a 1500.",
      },
      {
        id: "D",
        text: "Saldo insuficiente, pois a condição orcamento >= 1500 é falsa e o programa executa o bloco do senão.",
      },
    ],
    correctOptionId: "D",
    hint: "Substitua 'orcamento' por 1200 na condição (1200 >= 1500) e verifique se o resultado é verdadeiro ou falso.",
    feedback: {
      correct:
        'Muito bem! Como orcamento vale 1200, a verificação 1200 >= 1500 é falsa. Por isso, o programa pula o bloco do se e executa apenas o bloco do senão, exibindo "Saldo insuficiente".',
      incorrect:
        "Quase! Observe como a estrutura condicional decide apenas um caminho: Na A, a condição exige no mínimo 1500, não apenas um valor maior que zero. Na B, o programa não executa o bloco do se e do senão ao mesmo tempo para a mesma verificação. Na C, quando a condição do se é falsa, o programa não para sem mostrar nada — ele desvia para o bloco do senão. A alternativa correta é a D.",
    },
    points: POINTS_PER_QUESTION,
  },
  {
    id: 5,
    type: "multiple-choice",
    topic: "Operadores lógicos",
    title: "Combine regras com operadores lógicos",
    diary: {
      title: "Filtro de permissões",
      text: "LAB chegou à etapa de permissões combinadas. O sistema avalia múltiplas regras ao mesmo tempo usando operadores lógicos como E e OU.",
    },
    conceptTitle: "Conceito · Operadores lógicos",
    context:
      "Muitas vezes, em um programa, não basta testar apenas uma condição isolada. Precisamos combinar duas ou mais condições ao mesmo tempo — por exemplo, para entrar em uma rede Wi-Fi ou liberar acesso a um aplicativo, você precisa digitar o usuário correto E a senha correta. Na programação, fazemos essas combinações com os operadores lógicos: o operador E exige que todas as condições sejam verdadeiras para o resultado ser verdadeiro; já o operador OU exige que pelo menos uma delas seja verdadeira.",
    promptIntro:
      "Observe a regra usada por um aplicativo de cinema para conceder meia-entrada:",
    codeBlock: {
      label: "REGRA LÓGICA",
      content: "meia_entrada == tem_carteirinha OU idade < 12",
    },
    question:
      "Entre os quatro clientes abaixo, qual deles consegue o desconto de meia-entrada de acordo com essa regra?",
    options: [
      {
        id: "A",
        text: "Carlos: tem_carteirinha = falso e idade = 12",
      },
      {
        id: "B",
        text: "Beatriz: tem_carteirinha = falso e idade = 20",
      },
      {
        id: "C",
        text: "Lucas: tem_carteirinha = falso e idade = 15",
      },
      {
        id: "D",
        text: "Mariana: tem_carteirinha = verdadeiro e idade = 18",
      },
    ],
    correctOptionId: "D",
    hint: "Com o operador OU, basta que uma das duas partes seja verdadeira. Atenção também ao sinal '<': 12 não é menor que 12.",
    feedback: {
      correct:
        "Muito bem! Como a regra usa o operador OU, basta que pelo menos uma das condições seja verdadeira. Mariana não tem menos de 12 anos, mas possui carteirinha (tem_carteirinha = verdadeiro), o que já garante o desconto.",
      incorrect:
        "Quase! Lembre-se de como funciona o operador OU (basta uma condição verdadeira): Na A, o sinal é < 12 (estritamente menor que 12), então quem tem exatamente 12 anos não atende à regra e também não tem carteirinha. Na B e na C, ambas as condições são falsas. Apenas na D uma das condições é verdadeira. A alternativa correta é a D.",
    },
    points: POINTS_PER_QUESTION,
  },
  {
    id: 6,
    type: "multiple-choice",
    topic: "Arrays",
    title: "Encontre um item pelo índice",
    diary: {
      title: "Tabela de arquivos",
      text: "Os registros do modo de recuperação ficam organizados em listas indexadas. Mostre para LAB que você sabe localizar o elemento certo usando o índice.",
    },
    conceptTitle: "Conceito · Arrays (vetores ou listas)",
    context:
      "Quando precisamos guardar várias informações do mesmo tipo, como uma lista de compras, criar uma variável separada para cada item seria trabalhoso. Na programação, usamos os arrays (também chamados de vetores ou listas), que funcionam como uma prateleira com várias divisórias numeradas dentro de uma única variável. Um detalhe muito importante na maioria das linguagens de programação é que a contagem das posições (chamadas de índices) não começa no 1, mas sim no 0.",
    promptIntro:
      "Observe o array abaixo, que guarda os itens de uma lista de compras:",
    codeBlock: {
      label: "ARRAY DE COMPRAS",
      content: 'compras = ["Pão", "Leite", "Queijo", "Café"]',
    },
    question:
      "Ao solicitar o item que está na posição compras[2], qual valor será retornado pelo programa?",
    options: [
      {
        id: "A",
        text: '"Leite", pois a contagem das posições começa em 1 e o segundo item da lista é "Leite".',
      },
      {
        id: "B",
        text: '"Café", pois o índice 2 indica sempre o último elemento armazenado no array.',
      },
      {
        id: "C",
        text: '"Queijo", pois a contagem dos índices começa em 0 (Pão é 0, Leite é 1 e Queijo é 2).',
      },
      {
        id: "D",
        text: '"Pão", pois os colchetes com o número 2 servem apenas para multiplicar o primeiro item da lista.',
      },
    ],
    correctOptionId: "C",
    hint: "Comece numerando o primeiro item do array a partir do 0 e avance posição por posição até chegar ao 2.",
    feedback: {
      correct:
        'Muito bem! Como os índices de um array começam em 0 na maioria das linguagens, temos: posição 0 = "Pão", posição 1 = "Leite", posição 2 = "Queijo" e posição 3 = "Café". Por isso, compras[2] retorna "Queijo".',
      incorrect:
        'Quase! Lembre-se de que a contagem começa no 0, e não no 1: Na A, o erro clássico é contar a partir do 1 (o que levaria a "Leite"). Na B, "Café" está na posição 3, e não na 2. Na D, o número entre colchetes indica a posição desejada na lista, e não uma operação com o primeiro item. A alternativa correta é a C.',
    },
    points: POINTS_PER_QUESTION,
  },
  {
    id: 7,
    type: "multiple-choice",
    topic: "Repetições",
    title: "Calcule o resultado de um laço",
    diary: {
      title: "Rotina automática",
      text: "O sistema executa rotinas repetitivas para reconstruir os blocos de acesso. Ajude LAB a prever o resultado final de um laço de repetição.",
    },
    conceptTitle: "Conceito · Estruturas de repetição",
    context:
      "Imagine que você precisa mostrar na tela os números de 1 até 100. Escrever uma linha de comando para cada vez seria muito cansativo e aumentaria as chances de erro. Na programação, usamos as estruturas de repetição (também chamadas de loops ou laços), como o para e o enquanto, que permitem repetir um bloco de instruções automaticamente até que uma condição seja atingida ou que o número de repetições termine.",
    promptIntro:
      "Observe o trecho de lógica abaixo, usado para calcular o total economizado por uma pessoa ao guardar R$ 5 por semana durante 4 semanas:",
    codeBlock: {
      label: "LAÇO DE REPETIÇÃO",
      content: [
        "total = 0",
        "para semana de 1 até 4 faça:",
        "    total = total + 5",
        "mostrar(total)",
      ].join("\n"),
    },
    question: "O que será exibido na tela ao final da execução desse código?",
    options: [
      {
        id: "A",
        text: "20, pois o bloco de soma é repetido 4 vezes, acrescentando 5 ao total a cada volta.",
      },
      {
        id: "B",
        text: "5, pois o laço de repetição substitui o valor de total por 5 em todas as voltas sem acumular.",
      },
      {
        id: "C",
        text: "15, pois a contagem do laço começa no 1 e para antes de chegar ao número 4.",
      },
      {
        id: "D",
        text: "25, pois o valor inicial de total também é somado como uma quinta repetição do laço.",
      },
    ],
    correctOptionId: "A",
    hint: "Conte quantas voltas o laço faz (1, 2, 3 e 4) e some 5 ao valor acumulado de 'total' a cada volta.",
    feedback: {
      correct:
        "Muito bem! O laço para executa a instrução total = total + 5 exatamente 4 vezes (para semana = 1, 2, 3 e 4). Assim, o valor evolui de 0 para 5, 10, 15 e, ao final, 20.",
      incorrect:
        'Quase! Observe como o laço acumula o valor a cada repetição: Na B, o código usa total = total + 5, o que soma ao valor anterior em vez de apenas substituí-lo por 5. Na C, o intervalo "de 1 até 4" inclui o 4, totalizando 4 repetições (e não 3). Na D, total começa em 0 e não há uma quinta volta do laço. A alternativa correta é a A.',
    },
    points: POINTS_PER_QUESTION,
  },
  {
    id: 8,
    type: "multiple-choice",
    topic: "Depuração",
    title: "Encontre e corrija o bug no laço",
    diary: {
      title: "Alerta de travamento",
      text: "Quase lá! Um dos scripts de recuperação travou em loop infinito. Use suas habilidades de depuração para identificar a correção certa e destravar o sistema com LAB.",
    },
    conceptTitle: "Conceito · Depuração (Debugging)",
    context:
      "Mesmo programadores experientes cometem erros na hora de escrever um algoritmo. Na computação, esses erros são chamados de bugs, e o processo de ler o código com atenção para descobrir e corrigir o problema se chama depuração (ou debugging). Um erro muito comum acontece em laços de repetição: se a variável que controla a condição não for atualizada do jeito certo, o programa pode nunca chegar ao fim — criando o que chamamos de loop infinito.",
    promptIntro:
      'Observe o pseudocódigo abaixo, escrito com o objetivo de fazer uma contagem regressiva de 5 até 1 e, ao final, exibir a mensagem "Fim!":',
    codeBlock: {
      label: "PSEUDOCÓDIGO COM BUG",
      content: [
        "contador = 5",
        "enquanto (contador >= 1) faça:",
        "    mostrar(contador)",
        "    contador = contador + 1",
        'mostrar("Fim!")',
      ].join("\n"),
    },
    question:
      'Ao executar esse código, o programa nunca exibe "Fim!" e fica rodando sem parar. Qual alteração corrige o erro?',
    options: [
      {
        id: "A",
        text: "Trocar a condição enquanto (contador >= 1) por enquanto (contador <= 1).",
      },
      {
        id: "B",
        text: "Trocar a linha contador = contador + 1 por contador = contador - 1.",
      },
      {
        id: "C",
        text: 'Mover a linha mostrar("Fim!") para dentro do bloco enquanto.',
      },
      {
        id: "D",
        text: "Alterar o valor inicial da variável contador de 5 para 0.",
      },
    ],
    correctOptionId: "B",
    hint: "Para uma contagem regressiva de 5 até 1 terminar, o valor de 'contador' precisa diminuir ou aumentar a cada volta?",
    feedback: {
      correct:
        'Muito bem! Como o código estava somando 1 ao contador (5, 6, 7...), a condição contador >= 1 sempre continuava verdadeira e o laço nunca parava. Ao trocar para contador = contador - 1, a contagem diminui (5, 4, 3, 2, 1) até chegar a 0, encerrando o laço e exibindo "Fim!".',
      incorrect:
        'Quase! Observe o que cada opção faria com o código: Na A, contador <= 1 já começa falsa (pois 5 não é menor ou igual a 1), então o laço nem sequer executaria. Na C, mover "Fim!" para dentro do laço apenas faria a mensagem aparecer repetidamente em todas as voltas, sem parar o loop infinito. Na D, começar em 0 faria a condição contador >= 1 ser falsa logo no início, pulando a contagem. A alternativa correta é a B.',
    },
    points: POINTS_PER_QUESTION,
  },
];
