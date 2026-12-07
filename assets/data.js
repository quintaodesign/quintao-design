/* =========================================================
   Quintão Design — conteúdo do site
   Textos e mídias vindos do projeto "Quintão Design - Portfólio" (v0).
   Caminhos de mídia são relativos a /assets/.
   ========================================================= */

window.SITE = {
  name: 'Quintão Design',
  email: 'quintao.design@gmail.com',
  city: 'Rio de Janeiro (BR)',
  tz: 'America/Sao_Paulo',
  instagram: 'https://www.instagram.com/o.quintao/',
  linkedin: 'https://www.linkedin.com/in/jhonattas-quint%C3%A3o/',
  // WhatsApp do atendimento: só números, com 55 + DDD (ex.: '5521999999999').
  // Enquanto estiver vazio, os botões de WhatsApp ficam escondidos.
  whatsapp: '5521966723524',
  // Chave de acesso do Web3Forms (web3forms.com): com ela, o formulário manda os pedidos para o seu e-mail.
  // Ela é pública por natureza (fica no código do site); não é senha.
  formKey: '',
};

/* ---------------- Projetos ---------------- */
window.CASES = [
  {
    slug: 'caires-engenharia', name: 'Caires Engenharia', cat: 'Identidade visual', industry: 'Engenharia', year: '2025', duration: '1 mês',
    cover: 'images/caires.webp', thumb: 'videos/caires-01.mp4', alt: 'Fachada de prédio em preto e branco com o símbolo da Caires Engenharia em verde e branco',
    summary: 'Uma marca que traduz rigor técnico em confiança: a Caires Engenharia ganhou uma identidade à altura do trabalho que entrega.',
    context: 'A Caires Engenharia atua em projetos e obras para clientes residenciais e comerciais. É um mercado em que o contrato depende de confiança: antes da primeira visita técnica, o cliente precisa acreditar que a empresa vai entregar no prazo e com rigor.',
    problem: {
      asked: 'O pedido era criar a primeira identidade visual da empresa, para acompanhar a entrada em obras de maior porte.',
      real: 'Quem quer disputar contratos maiores precisa parecer, desde o primeiro contato, do tamanho que pretende ser. Sem uma marca definida, cada proposta, uniforme e placa de obra saía de um jeito, e a empresa parecia menor e mais informal do que realmente era. Em engenharia, essa distância entre o que se entrega e o que se aparenta custa contratos.',
    },
    diagnosis: {
      insight: 'No setor de engenharia, quase todas as marcas se parecem.',
      findings: [
        'Os concorrentes repetem os mesmos códigos visuais: capacete, guindaste, cinza e laranja de obra.',
        'O cliente decide por sinais de organização e precisão, não por promessas de qualidade.',
        'A marca precisava funcionar no canteiro tanto quanto no papel: uniforme, placa de obra, fachada e proposta comercial.',
      ],
    },
    positioning: {
      statement: 'Engenharia com precisão e clareza.',
      description: 'A Caires se apresenta como a empresa que traz rigor técnico e transparência para cada etapa da obra: fala como especialista, mas é entendida por qualquer cliente.',
      tone: ['Direto', 'Seguro', 'Técnico sem jargão'],
    },
    identity: [
      ['Símbolo', 'Barras diagonais em progressão que remetem a estrutura, níveis e crescimento. Um sinal construído, como uma obra, que se mantém legível bordado num uniforme ou aplicado numa fachada.'],
      ['Cores', 'O azul royal traz seriedade e confiança, mas sai do cinza que domina o setor. O verde entra como acento: precisão, obra em andamento, energia.'],
      ['Tipografia', 'Sem serifa de desenho firme e geométrico, com leitura técnica e boa performance em tamanhos pequenos.'],
      ['Sistema', 'Pensado desde o início para a rotina do canteiro, e não só para o papel: versões para EPIs, sinalização, papelaria e apresentações.'],
    ],
    touchpoints: ['Papelaria e propostas comerciais', 'Uniformes e EPIs', 'Fachada e sinalização', 'Apresentações', 'Redes sociais'],
    outcome: 'A Caires ganhou uma marca à altura do seu trabalho: consistente da proposta comercial ao colete da equipe e reconhecível em um setor visualmente repetitivo.',
    layout: ['S01', 'S02', 'videos/caires-01.mp4', 'S03', 'S04', 'images/caires/05.webp', 'images/caires/06.webp', 'S05', 'images/caires/04.webp', 'images/caires/07.webp', 'S06', 'images/caires/02.webp', 'images/caires/03.webp', 'images/caires/08.webp', 'images/caires/09.webp', 'images/caires/10.webp', 'images/caires/11.webp', 'images/caires/12.webp', 'images/caires/13.webp', 'S07', 'images/caires/14.webp'],
  },
  {
    slug: 'kingdom-poke', name: 'Kingdom Poke', cat: 'Identidade visual', industry: 'Alimentação', year: '2024', duration: '2 meses',
    cover: 'images/kingdom-poke.webp', alt: 'Bowl de poke com embalagem da Kingdom Poke sobre fundo laranja',
    summary: 'Uma marca alegre e reconhecível de longe, que faz o poke parecer o que ele é: leve, fresco e divertido.',
    context: 'A Kingdom Poke é uma operação de poke, sushi e saladas que vende no balcão e no delivery. Nos dois canais, a escolha do cliente acontece em segundos, entre dezenas de opções lado a lado.',
    problem: {
      asked: 'O pedido era uma identidade para o lançamento da marca.',
      real: 'Poke ainda era uma categoria pouco conhecida para parte do público, muitas vezes vista como comida de dieta. A marca precisava ser notada de longe, na praça de alimentação e no app, e fazer o poke parecer acessível, farto e divertido.',
    },
    diagnosis: {
      insight: 'Comida saudável não precisa ter cara de dieta.',
      findings: [
        'Os concorrentes de comida saudável usam quase sempre verde, branco e minimalismo — e ficam iguais lado a lado.',
        'A decisão de compra acontece em segundos, olhando a vitrine ou a miniatura do app.',
        'A marca vive em muitos pontos de contato pequenos: tampa da embalagem, ícone de delivery, uniforme.',
      ],
    },
    positioning: {
      statement: 'O reino do poke: fresco, farto e divertido.',
      description: 'A Kingdom Poke se posiciona como a escolha leve que não abre mão de sabor nem de alegria: saudável, sem ser sisuda.',
      tone: ['Alegre', 'Acolhedor', 'Confiante'],
    },
    identity: [
      ['Símbolo', 'Uma coroa sobre o bowl: o nome vira imagem e transforma o produto no rei da refeição. Funciona sozinho como selo na tampa, ícone de app e estampa de uniforme.'],
      ['Cores', 'Azul-petróleo e turquesa trazem o oceano e o frescor do peixe; laranja e vermelho trazem o salmão, o apetite e a energia. Uma paleta quente e fria que se destaca em qualquer vitrine.'],
      ['Grafismos', 'Ondas e formas orgânicas criam um sistema flexível para embalagens, uniformes e redes sociais.'],
      ['Tipografia', 'Letras pesadas e de leitura instantânea, pensadas para funcionar a distância e em tamanhos pequenos.'],
    ],
    touchpoints: ['Embalagens e selos', 'Balcão e fachada', 'Uniformes', 'Cardápio', 'Redes sociais e delivery'],
    outcome: 'A Kingdom Poke ganhou presença no balcão e no feed: um sistema alegre e reconhecível, que vende o produto antes da primeira mordida.',
    layout: ['S01', 'S02', 'images/kingdom-poke/05.webp', 'S03', 'S04', 'images/kingdom-poke/02.webp', 'S05', 'images/kingdom-poke/03.webp', 'S06', 'images/kingdom-poke/01.webp', 'images/kingdom-poke/04.webp', 'images/kingdom-poke/06.webp', 'images/kingdom-poke/07.webp', 'images/kingdom-poke/08.webp', 'images/kingdom-poke/09.webp', 'images/kingdom-poke/11.webp', 'images/kingdom-poke/13.webp', 'S07', 'images/kingdom-poke/12.webp'],
  },
  {
    slug: 'garden-idiomas', name: 'Garden Idiomas', cat: 'Identidade visual', industry: 'Educação', year: '2026', duration: '2 meses',
    cover: 'images/garden-idiomas/10.webp', video: 'videos/garden-loop-c2.mp4', alt: 'Painel da campanha da Garden Idiomas em parede de concreto, com a frase Cresça com a língua',
    summary: 'Uma escola de idiomas que trata o aprendizado como crescimento: a Garden ganhou uma marca próxima, viva e longe dos clichês do setor.',
    context: 'A Garden Idiomas é uma escola de idiomas para crianças, adolescentes e adultos, com uma proposta de ensino próxima e acompanhamento individual. Fala com dois públicos ao mesmo tempo: quem estuda e quem decide a matrícula.',
    problem: {
      asked: 'O pedido era uma identidade visual para a escola.',
      real: 'Escola de idiomas é uma categoria saturada, em que quase todas prometem fluência rápida com bandeiras e cores primárias. A Garden tinha uma proposta mais humana, mas precisava de uma marca que mostrasse isso: confiável para as famílias e atraente para os alunos.',
    },
    diagnosis: {
      insight: 'Aprender uma língua é um processo de crescimento, não um atalho.',
      findings: [
        'A concorrência se apoia em bandeiras, clichês de viagem e promessas de “fluente em poucos meses”.',
        'Quem paga (famílias) e quem estuda (alunos) buscam coisas diferentes: segurança de um lado, leveza do outro.',
        'O nome Garden já carregava uma metáfora forte e ainda inexplorada: cultivar.',
      ],
    },
    positioning: {
      statement: 'Onde a fala cresce.',
      description: 'A Garden se posiciona como a escola que cultiva o aprendizado com acompanhamento próximo: cada aluno no seu ritmo, com progresso visível.',
      tone: ['Próximo', 'Encorajador', 'Leve'],
    },
    identity: [
      ['Símbolo', 'Um broto de duas folhas: crescimento, cuidado e começo. Simples o suficiente para virar ícone, selo e elemento gráfico.'],
      ['Grafismo', 'Aspas em grande escala: a fala é o centro do aprendizado, e as aspas viram moldura para palavras e para os rostos dos alunos.'],
      ['Cores', 'Verdes em três tons, do profundo ao lima, com um amarelo de calor: vitalidade e energia jovem, longe do azul, vermelho e branco das bandeiras.'],
      ['Tipografia', 'Minúsculas arredondadas, acessíveis e amigáveis, que tiram a rigidez institucional sem perder a credibilidade.'],
    ],
    touchpoints: ['Redes sociais e Stories', 'Campanhas de matrícula', 'Fachada e sinalização', 'Materiais didáticos e certificados', 'Papelaria'],
    outcome: 'A Garden ganhou uma marca que fala com famílias e alunos ao mesmo tempo, com um sistema flexível o bastante para sustentar campanhas, Stories e materiais de sala sem perder a consistência.',
    compact: true,
    layout: ['S01', 'S02', 'images/garden-idiomas/10.webp', 'S03', 'S04', 'images/garden-idiomas/02.webp', 'S05', 'images/garden-idiomas/01.webp', 'images/garden-idiomas/03.webp', 'videos/layout-animation-v8.mp4', 'images/garden-idiomas/04.webp', 'images/garden-idiomas/05.webp', 'S06', 'images/garden-idiomas/07.webp', 'images/garden-idiomas/08.webp', 'images/garden-idiomas/09.webp', 'images/garden-idiomas/12.webp', 'images/garden-idiomas/garden-posts-feed.webp', 'S07', 'images/garden-idiomas/06.webp'],
  },
  {
    slug: 'acougue-boi-gordo', name: 'Açougue Boi Gordo', cat: 'Identidade visual', industry: 'Alimentação', year: '2025', duration: '1 mês',
    cover: 'images/boi-gordo.webp', thumb: 'videos/acougue-boi-gordo-01.mp4', alt: 'Letreiro vermelho luminoso do Açougue Boi Gordo em fachada escura',
    summary: 'Tradição de bairro com padrão de casa de carnes: uma marca que mostra a qualidade do balcão antes mesmo de o cliente entrar.',
    context: 'O Açougue Boi Gordo é um açougue de bairro que vive da confiança de clientes fiéis e disputa espaço com supermercados e aplicativos de entrega.',
    problem: {
      asked: 'O pedido era criar a marca do açougue junto com a abertura da loja, da fachada à embalagem.',
      real: 'Um açougue novo chega a um bairro onde os clientes já têm onde comprar: o supermercado e o açougue de sempre. A marca precisava transmitir qualidade e confiança antes da primeira compra, para que o açougue não fosse escolhido só pelo preço — justamente onde não pode vencer.',
    },
    diagnosis: {
      insight: 'No açougue, a confiança se vê antes de se provar.',
      findings: [
        'O cliente julga a qualidade pela fachada, pelo balcão e pela embalagem antes de experimentar o produto.',
        'Os supermercados competem em preço e conveniência; o açougue de bairro vence em conhecimento e atendimento.',
        'A categoria é visualmente datada: desenhos genéricos de boi, fontes improvisadas e pouca padronização.',
      ],
    },
    positioning: {
      statement: 'Tradição de bairro, padrão de casa de carnes.',
      description: 'O Boi Gordo se posiciona como o açougue de confiança da vizinhança: carne de qualidade, atendimento de quem entende do ofício e uma presença que valoriza o produto.',
      tone: ['Direto', 'Caloroso', 'Orgulhoso do ofício'],
    },
    identity: [
      ['Símbolo', 'Chifres e um bigode marcante formam um boi com personalidade, que une força, tradição e um toque de humor de bairro.'],
      ['Cores', 'Um vermelho intenso que desperta o apetite e é visto de longe, com um marrom escuro que traz o peso da tradição e valoriza a carne.'],
      ['Tipografia', 'Blocklyn e Bebas Neue: letras condensadas e pesadas, inspiradas na sinalização comercial clássica, com leitura imediata na fachada.'],
      ['Embalagem', 'Rótulos com a ilustração do corte e o nome em destaque: informação que orienta o cliente e reforça o conhecimento do açougueiro.'],
    ],
    touchpoints: ['Fachada e letreiro luminoso', 'Embalagens e etiquetas de cortes', 'Uniformes e aventais', 'Sacolas', 'Redes sociais', 'Frota'],
    outcome: 'O Boi Gordo já nasce com cara de casa de carnes, e não de mais um açougue: uma marca que chama atenção na rua e valoriza o produto do balcão à embalagem.',
    layout: ['S01', 'S02', 'videos/acougue-boi-gordo-01.mp4', 'S03', 'S04', 'images/acougue-boi-gordo/02.webp', 'images/acougue-boi-gordo/03.webp', 'S05', 'images/acougue-boi-gordo/07.webp', 'images/acougue-boi-gordo/08.webp', 'images/acougue-boi-gordo/18.webp', 'images/acougue-boi-gordo/12.webp', 'images/acougue-boi-gordo/17.webp', 'S06', 'images/acougue-boi-gordo/04.webp', 'images/acougue-boi-gordo/05.webp', 'images/acougue-boi-gordo/06.webp', 'images/acougue-boi-gordo/09.webp', 'images/acougue-boi-gordo/10.webp', 'images/acougue-boi-gordo/11.webp', 'images/acougue-boi-gordo/13.webp', 'images/acougue-boi-gordo/15.webp', 'images/acougue-boi-gordo/16.webp', 'S07', 'images/acougue-boi-gordo/14.webp'],
  },
  {
    slug: 'borogodo', name: 'Borogodó', cat: 'Identidade visual', industry: 'Moda', year: '2025', duration: '1 mês',
    cover: 'images/borogodo.webp', alt: 'Apresentação da identidade visual do Borogodó',
    summary: 'Brasilidade como atitude, não como estampa: o Borogodó ganhou uma assinatura com charme, elegância e personalidade própria.',
    context: 'O Borogodó é uma marca de moda que nasce do jeito brasileiro de se vestir, para quem busca peças com personalidade e história.',
    problem: {
      asked: 'O pedido era uma identidade para lançar a marca.',
      real: 'O nome já dizia muito: borogodó é aquele charme difícil de explicar. O desafio era transformar algo tão intangível em um sistema visual, sem cair nos clichês de brasilidade — verde e amarelo literais, bandeira, papagaio — que deixam tantas marcas iguais.',
    },
    diagnosis: {
      insight: 'Brasilidade é atitude, não estampa.',
      findings: [
        'Marcas que se dizem brasileiras costumam repetir os mesmos símbolos óbvios.',
        'O público de moda autoral busca autenticidade e sofisticação, não souvenir.',
        'O nome é uma palavra afetiva, quase uma expressão falada; a marca precisava soar como ela.',
      ],
    },
    positioning: {
      statement: 'Estilo brasileiro, com um charme que não se explica.',
      description: 'O Borogodó se posiciona como moda para quem tem um jeito próprio: autêntica, calorosa e com uma sofisticação descontraída.',
      tone: ['Moderno', 'Estiloso', 'Singular', 'Leve', 'Sofisticado'],
    },
    identity: [
      ['Logotipo', 'Uma serifa marcante com o nome dividido em BORO / GODÓ: ritmo, musicalidade e presença de etiqueta de moda.'],
      ['Cores', 'Amarelo-ouro sobre os verdes profundos da vegetação tropical: a brasilidade traduzida em luz e natureza, não em bandeira. Um azul intenso dá contraste à comunicação.'],
      ['Tipografia', 'A serifa expressiva assina a marca; uma sem serifa forte e de alto impacto cuida dos textos e do digital.'],
      ['Imagem', 'Folhagens e texturas naturais como cenário: o Brasil como clima e atmosfera, presente sem precisar ser literal.'],
    ],
    touchpoints: ['Etiquetas e tags', 'Sacolas e embalagens', 'Comunicação externa', 'Papelaria'],
    outcome: 'O Borogodó ganhou uma assinatura com personalidade e brasilidade sem clichê: elegante na etiqueta, forte nas redes e pronta para crescer com a marca.',
    layout: ['S01', 'S02', 'images/borogodo/14.webp', 'S03', 'S04', 'images/borogodo/02.webp', 'S05', 'images/borogodo/03.webp', 'images/borogodo/04.webp', 'images/borogodo/05.webp', 'images/borogodo/06.webp', 'images/borogodo/07.webp', 'images/borogodo/08.webp', 'images/borogodo/09.webp', 'images/borogodo/10.webp', 'images/borogodo/11.webp', 'images/borogodo/12.webp', 'images/borogodo/13.webp', 'images/borogodo/17.webp', 'S06', 'images/borogodo/15.webp', 'images/borogodo/16.webp', 'images/borogodo/18.webp', 'images/borogodo/19.webp', 'S07', 'images/borogodo/20.webp'],
  },
];

/* ---------------- Insights (blog) ---------------- */
window.POSTS = [
  {
    slug: 'identidade-visual-vai-alem-do-logo', title: 'Identidade visual vai além do logo',
    excerpt: 'Por que uma marca forte é um sistema, e não apenas um símbolo bonito.',
    date: '15 de jun. de 2025', read: '3 min de leitura', cat: 'Dicas de design', tags: ['Branding', 'Identidade visual'],
    image: 'images/insight-featured.webp', alt: 'Mão desenhando um fluxograma a lápis sobre papel branco',
    intro: 'Quando alguém pede um logo, quase sempre está pedindo outra coisa: quer ser reconhecido, parecer profissional e ser escolhido com mais facilidade. O logo é uma parte disso, mas está longe de ser tudo.',
    sections: [
      ['Um sistema, não um símbolo', 'Uma identidade visual reúne logotipo, paleta de cores, tipografia, padrões, estilo de imagem e regras de uso. É esse conjunto que dá à marca uma aparência consistente, seja em um cartão de visita, em um post ou em um site.'],
      ['Consistência constrói reconhecimento', 'As pessoas não memorizam uma marca por ver um logo uma vez. Elas a reconhecem porque encontram a mesma linguagem visual várias vezes, em lugares diferentes. Sem um sistema, cada peça nova parece vir de uma empresa diferente.'],
      ['Pense na aplicação desde o início', 'Uma boa identidade nasce já pensando onde será usada: fachada, embalagem, redes sociais, apresentação, site. Quando a aplicação entra no projeto desde o começo, a marca funciona na prática e não só no arquivo do logo.'],
    ],
    closing: 'Se a sua marca ainda é apenas um logo, talvez seja hora de transformá-la em um sistema que trabalhe por você.',
  },
  {
    slug: 'quando-estrategia-vem-antes-do-design', title: 'Quando a estratégia vem antes do design',
    excerpt: 'Por que responder às perguntas certas antes de desenhar evita retrabalho.',
    date: '8 de jun. de 2025', read: '3 min de leitura', cat: 'Dicas de design', tags: ['Estratégia', 'Posicionamento'],
    image: 'images/insight-estrategia.webp', alt: 'Papelaria com formas geométricas em vermelho, preto e cinza',
    intro: 'Muitos projetos de marca começam pelo visual: cores, símbolo, tipografia. Mas desenhar sem saber para quem a marca fala e o que a diferencia é como escolher a roupa antes de saber o evento.',
    sections: [
      ['As perguntas que vêm primeiro', 'Quem é o seu cliente ideal? O que você faz melhor do que os concorrentes? Como quer ser percebido? Responder isso antes de abrir qualquer software evita retrabalho e dá critério para decidir o que serve e o que não serve.'],
      ['Estratégia não precisa ser pesada', 'Para pequenos negócios, estratégia pode ser enxuta: posicionamento, público e tom de voz bem definidos já mudam o resultado do design. O importante é que as decisões visuais tenham uma razão por trás.'],
      ['O design fica mais fácil e mais forte', 'Com a estratégia definida, o design deixa de ser uma questão de gosto e passa a ser uma resposta a um problema real. É assim que a marca ganha coerência e que o cliente consegue aprovar com segurança.'],
    ],
  },
  {
    slug: 'como-o-design-ajuda-negocio-local-a-ser-lembrado', title: 'Como o design ajuda um negócio local a ser lembrado',
    excerpt: 'Primeira impressão, personalidade e constância para se destacar no bairro.',
    date: '11 de mai. de 2025', read: '3 min de leitura', cat: 'Dicas de design', tags: ['Design', 'Mercado'],
    image: 'images/insight-local.webp', alt: 'Fachada de pequena loja com toldo branco e sacolas no balcão',
    intro: 'Restaurantes, açougues, escritórios e lojas de bairro disputam a atenção das pessoas todos os dias, muitas vezes contra concorrentes que oferecem algo muito parecido. Nesse cenário, o que faz alguém escolher uma opção e não outra?',
    sections: [
      ['Primeira impressão conta', 'Antes de provar o produto ou conhecer o serviço, o cliente vê a fachada, o perfil no Instagram, a embalagem. A aparência comunica cuidado, qualidade e confiança, mesmo antes de qualquer conversa.'],
      ['Personalidade ajuda a se destacar', 'Quando todos usam a mesma linguagem visual genérica, quem tem personalidade se destaca. Uma marca com identidade própria é mais fácil de reconhecer e de indicar para outras pessoas.'],
      ['Constância faz a marca ficar na memória', 'Usar sempre as mesmas cores, a mesma tipografia e o mesmo tom, em todos os lugares, é o que transforma um visual bonito em uma marca lembrada.'],
    ],
  },
  {
    slug: 'o-que-um-bom-manual-de-marca-resolve', title: 'O que um bom manual de marca resolve',
    excerpt: 'Regras claras para manter a identidade coerente depois da entrega.',
    date: '1 de mai. de 2025', read: '3 min de leitura', cat: 'Dicas de design', tags: ['Branding', 'Processo'],
    image: 'images/insight-manual.webp', alt: 'Manual de marca aberto mostrando paleta de cores e tipografia',
    intro: 'Depois que a identidade fica pronta, começa o desafio de mantê-la. Sem orientação, cada pessoa que mexe na marca toma pequenas decisões e, aos poucos, o visual perde coerência.',
    sections: [
      ['Um guia para quem vai usar a marca', 'O manual de marca explica como usar o logo, quais cores e fontes aplicar, o que evitar e como a marca deve soar. Ele serve para o designer, para a equipe e para qualquer fornecedor que vá produzir materiais.'],
      ['Menos dúvidas, menos retrabalho', 'Com regras claras, ninguém precisa perguntar qual verde usar ou se o logo pode ser colocado sobre aquela foto. As decisões ficam mais rápidas e o resultado mais consistente.'],
      ['Não precisa ser complicado', 'Um manual útil é objetivo e fácil de consultar. O melhor manual não é o mais longo, é o que as pessoas realmente abrem e seguem.'],
    ],
  },
];

/* ---------------- Serviços / Processo / Depoimentos / FAQ ---------------- */
window.SERVICES = [
  ['Sistema visual', 'Identidade\nVisual', ['Logotipo e variações', 'Paleta de cores', 'Tipografia', 'Manual de marca', 'Papelaria e aplicações', 'Direção de imagem'], 'Logo, paleta, tipografia e sistema visual que dão à sua marca uma cara própria e consistente em todos os pontos de contato.', 'images/acougue-boi-gordo/04.webp'],
  ['Posicionamento', 'Estratégia\nde Marca', ['Posicionamento de mercado', 'Público e personas', 'Tom de voz', 'Análise de concorrência', 'Mensagem da marca', 'Direção de marca'], 'Posicionamento, público e tom de voz para que sua marca saiba quem é, para quem fala e como se diferencia.', 'images/caires/12.webp'],
  ['Experiência digital', 'Web Design\n& UX/UI', ['Experiência do usuário', 'Design de interfaces', 'Landing pages', 'Responsividade', 'Estrutura de conteúdo', 'Base de SEO e mensuração'], 'Sites, landing pages e interfaces claros e responsivos, pensados para transformar visitantes em clientes.', 'images/garden-idiomas/06.webp'],
  ['Dia a dia da marca', 'Design\nGráfico', ['Kit de perfil e bio', 'Peças para redes sociais', 'Apresentações', 'Cartões e folders', 'Embalagens e etiquetas', 'Materiais de ponto de venda'], 'Peças prontas para redes sociais e materiais impressos que mantêm a marca coerente do feed ao balcão.', 'images/kingdom-poke/11.webp'],
];

window.PROCESS = [
  ['Diagnóstico', 'Briefing, pesquisa de concorrentes e benchmark: entendemos o negócio, o público e o que faz o cliente escolher no seu mercado.'],
  ['Estratégia', 'Definimos posicionamento, mensagem e tom de voz. É isso que dá critério para cada decisão visual que vem depois.'],
  ['Identidade', 'Logo, cores, tipografia e sistema visual desenhados a partir da estratégia e testados onde a marca vai viver: fachada, embalagem, feed e proposta.'],
  ['Entrega', 'Entregamos a sua marca pronta para o mercado, com os arquivos, o manual e a orientação para aplicá-la com consistência.'],
];

window.TESTIMONIALS = [
  ['O trabalho do Quintão elevou a percepção do nosso negócio. A nova identidade trouxe vida e personalidade ao nosso produto, e isso se refletiu diretamente no aumento do engajamento e nas vendas.', 'Fernanda Lopes', 'Kingdom Poke', 'images/avatar-fernanda.webp'],
  ['O Quintão conseguiu traduzir toda a essência da nossa marca em uma identidade visual forte, moderna e autêntica. Foi além de um projeto de design: foi um trabalho estratégico que realmente conectou com o nosso público.', 'Carlos Almeida', 'Açougue Boi Gordo', 'images/avatar-carlos.webp'],
  ['Desde o primeiro contato, percebi que o Quintão tinha uma leitura sensível do meu projeto. O resultado superou expectativas: ficou único, alinhado com meus valores e me ajudou a posicionar melhor minha marca.', 'Mariana Souza', 'Borogodó', 'images/avatar-mariana.webp'],
];

window.FAQ = [
  ['O que a Quintão Design faz?', 'Criamos marcas do zero ou reposicionamos marcas que já existem. Unimos estratégia, identidade visual e presença digital, para que o negócio seja lembrado, bem posicionado e consistente em todos os pontos de contato.'],
  ['Para quem é o serviço?', 'Para negócios que querem sair do improviso visual: quem está abrindo, quem cresceu e ficou com uma marca que não representa mais o momento, e quem precisa de consistência entre redes sociais, embalagem, site e materiais.'],
  ['Como funciona um projeto, do início ao fim?', 'Seguimos quatro etapas. No diagnóstico, entendemos o negócio, o mercado e o público. Na estratégia, definimos posicionamento e mensagem. Na identidade, desenhamos logo, cores, tipografia e sistema visual. Na entrega, você recebe tudo organizado, com orientação para aplicar.'],
  ['O que eu recebo ao final?', 'Logo em diferentes versões e formatos, paleta de cores, tipografia, aplicações da marca e um manual de marca que explica como usar tudo. Dependendo do escopo, também podem entrar papelaria, templates para redes sociais e materiais de apresentação.'],
  ['Quanto tempo leva?', 'Depende do escopo. Um projeto de identidade visual costuma levar de 3 a 5 semanas, do diagnóstico à entrega. O cronograma de cada etapa é combinado na proposta.'],
  ['Como é feito o orçamento e o pagamento?', 'O valor é definido por projeto, de acordo com o que você precisa. A proposta traz o escopo, o investimento e a forma de pagamento. Também é possível contratar apenas uma parte, como estratégia ou manual de marca.'],
  ['Posso pedir ajustes? E a marca fica minha?', 'Sim, o processo inclui rodadas de revisão em cada etapa, combinadas na proposta. Ao final, os direitos de uso da identidade ficam com você.'],
  ['Como começo?', 'Chame no WhatsApp ou preencha o formulário. Primeiro entendemos o seu negócio e tiramos as suas dúvidas. Se fizer sentido para os dois lados, marcamos uma conversa rápida e enviamos a proposta.'],
  ['Vocês trabalham com agências e equipes de desenvolvimento?', 'Sim. Atuamos em parceria com agências, estúdios e times de produto, como extensão da equipe: assumimos a parte de marca, direção de arte ou interface, e entregamos arquivos organizados para o time seguir. Também fazemos projetos em white label, quando a agência prefere apresentar o trabalho como dele.'],
  ['Vocês fazem design gráfico para o dia a dia da marca?', 'Sim. Depois da identidade pronta, criamos as peças que a marca usa na rotina: posts e stories para redes sociais, apresentações, cardápios, materiais impressos, banners, embalagens e campanhas. Tudo segue o manual de marca, para manter a consistência.'],
];
