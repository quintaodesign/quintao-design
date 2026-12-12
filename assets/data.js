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
  formKey: '997fceba-ded4-42da-85b3-5cc5ff2afc3d',
};

/* ---------------- Projetos ---------------- */
window.CASES = [
  {
    slug: 'caires-engenharia', name: 'Caires Engenharia', cat: 'Identidade visual', industry: 'Engenharia', year: '2025', duration: '1 mês',
    cover: 'images/caires.webp', thumb: 'videos/caires-01.mp4', alt: 'Fachada de prédio em preto e branco com o símbolo da Caires Engenharia em verde e branco',
    summary: 'A primeira identidade visual da Caires Engenharia, feita para uma empresa que começou a disputar obras maiores.',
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
      statement: 'Engenharia que passa confiança.',
      description: 'A Caires é a empresa que explica cada etapa da obra com clareza. Fala como especialista, mas qualquer cliente entende.',
      tone: ['Direto', 'Seguro', 'Técnico sem jargão'],
    },
    identity: [
      ['Símbolo', 'Barras diagonais em progressão que remetem a estrutura, níveis e crescimento. Um sinal construído, como uma obra, que se mantém legível bordado num uniforme ou aplicado numa fachada.'],
      ['Cores', 'O azul royal traz seriedade e confiança, mas sai do cinza que domina o setor. O verde entra como acento: precisão, obra em andamento, energia.'],
      ['Tipografia', 'Sem serifa de desenho firme e geométrico, com leitura técnica e boa performance em tamanhos pequenos.'],
      ['Sistema', 'Pensado desde o início para a rotina do canteiro, e não só para o papel: versões para EPIs, sinalização, papelaria e apresentações.'],
    ],
    touchpoints: ['Papelaria e propostas comerciais', 'Uniformes e EPIs', 'Fachada e sinalização', 'Apresentações', 'Redes sociais'],
    outcome: 'Hoje a Caires usa a mesma marca na proposta comercial, no colete da equipe e na placa de obra. E finalmente parece o tamanho que tem.',
    layout: ['S01', 'S02', 'videos/caires-01.mp4', 'S03', 'S04', 'images/caires/05.webp', 'images/caires/06.webp', 'S05', 'images/caires/04.webp', 'images/caires/07.webp', 'S06', 'images/caires/02.webp', 'images/caires/03.webp', 'images/caires/08.webp', 'images/caires/09.webp', 'images/caires/10.webp', 'images/caires/11.webp', 'images/caires/12.webp', 'images/caires/13.webp', 'S07', 'images/caires/14.webp'],
  },
  {
    slug: 'kingdom-poke', name: 'Kingdom Poke', cat: 'Identidade visual', industry: 'Alimentação', year: '2024', duration: '2 meses',
    cover: 'images/kingdom-poke.webp', alt: 'Bowl de poke com embalagem da Kingdom Poke sobre fundo laranja',
    summary: 'Identidade para o lançamento de uma marca de poke que precisava chamar atenção no balcão e no app de delivery.',
    context: 'A Kingdom Poke é uma operação de poke, sushi e saladas que vende no balcão e no delivery. Nos dois canais, a escolha do cliente acontece em segundos, entre dezenas de opções lado a lado.',
    problem: {
      asked: 'O pedido era uma identidade para o lançamento da marca.',
      real: 'Poke ainda era uma categoria pouco conhecida para parte do público, muitas vezes vista como comida de dieta. A marca precisava ser notada de longe, na praça de alimentação e no app, e fazer o poke parecer acessível, farto e divertido.',
    },
    diagnosis: {
      insight: 'Quem escolhe em segundos fica com o que vê primeiro.',
      findings: [
        'Os concorrentes de comida saudável usam quase sempre verde, branco e minimalismo — e ficam iguais lado a lado.',
        'A decisão de compra acontece em segundos, olhando a vitrine ou a miniatura do app.',
        'A marca vive em muitos pontos de contato pequenos: tampa da embalagem, ícone de delivery, uniforme.',
      ],
    },
    positioning: {
      statement: 'O rei do balcão.',
      description: 'O Kingdom Poke é a opção leve que também é farta e divertida. Saudável, sem ser séria demais.',
      tone: ['Alegre', 'Acolhedor', 'Confiante'],
    },
    identity: [
      ['Símbolo', 'Uma coroa sobre o bowl: o nome vira imagem e transforma o produto no rei da refeição. Funciona sozinho como selo na tampa, ícone de app e estampa de uniforme.'],
      ['Cores', 'Azul-petróleo e turquesa trazem o oceano e o frescor do peixe; laranja e vermelho trazem o salmão, o apetite e a energia. Uma paleta quente e fria que se destaca em qualquer vitrine.'],
      ['Grafismos', 'Ondas e formas orgânicas criam um sistema flexível para embalagens, uniformes e redes sociais.'],
      ['Tipografia', 'Letras pesadas e de leitura instantânea, pensadas para funcionar a distância e em tamanhos pequenos.'],
    ],
    touchpoints: ['Embalagens e selos', 'Balcão e fachada', 'Uniformes', 'Cardápio', 'Redes sociais e delivery'],
    outcome: 'A marca ficou fácil de achar no balcão e no app. A coroa funciona sozinha na tampa, no uniforme e no ícone do delivery.',
    layout: ['S01', 'S02', 'images/kingdom-poke/05.webp', 'S03', 'S04', 'images/kingdom-poke/02.webp', 'S05', 'images/kingdom-poke/03.webp', 'S06', 'images/kingdom-poke/01.webp', 'images/kingdom-poke/04.webp', 'images/kingdom-poke/06.webp', 'images/kingdom-poke/07.webp', 'images/kingdom-poke/08.webp', 'images/kingdom-poke/09.webp', 'images/kingdom-poke/11.webp', 'images/kingdom-poke/13.webp', 'S07', 'images/kingdom-poke/12.webp'],
  },
  {
    slug: 'garden-idiomas', name: 'Garden Idiomas', cat: 'Identidade visual', industry: 'Educação', year: '2026', duration: '2 meses',
    cover: 'images/garden-idiomas/10.webp', video: 'videos/garden-loop-c2.mp4', alt: 'Painel da campanha da Garden Idiomas em parede de concreto, com a frase Cresça com a língua',
    summary: 'Marca para uma escola de idiomas que acompanha cada aluno de perto, sem bandeiras e sem promessa de fluência em poucos meses.',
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
      statement: 'Uma escola que cresce com o aluno.',
      description: 'A Garden é a escola que acompanha cada aluno no seu ritmo, de perto, e mostra o progresso ao longo do caminho.',
      tone: ['Próximo', 'Encorajador', 'Leve'],
    },
    identity: [
      ['Símbolo', 'Um broto de duas folhas: crescimento, cuidado e começo. Simples o suficiente para virar ícone, selo e elemento gráfico.'],
      ['Grafismo', 'Aspas em grande escala: a fala é o centro do aprendizado, e as aspas viram moldura para palavras e para os rostos dos alunos.'],
      ['Cores', 'Verdes em três tons, do profundo ao lima, com um amarelo de calor: vitalidade e energia jovem, longe do azul, vermelho e branco das bandeiras.'],
      ['Tipografia', 'Minúsculas arredondadas, acessíveis e amigáveis, que tiram a rigidez institucional sem perder a credibilidade.'],
    ],
    touchpoints: ['Redes sociais e Stories', 'Campanhas de matrícula', 'Fachada e sinalização', 'Materiais didáticos e certificados', 'Papelaria'],
    outcome: 'A Garden agora tem uma marca que fala com os pais e com os alunos, e um sistema simples de usar em posts, campanhas e materiais de aula.',
    compact: true,
    layout: ['S01', 'S02', 'images/garden-idiomas/10.webp', 'S03', 'S04', 'images/garden-idiomas/02.webp', 'S05', 'images/garden-idiomas/01.webp', 'images/garden-idiomas/03.webp', 'videos/layout-animation-v8.mp4', 'images/garden-idiomas/04.webp', 'images/garden-idiomas/05.webp', 'S06', 'images/garden-idiomas/07.webp', 'images/garden-idiomas/08.webp', 'images/garden-idiomas/09.webp', 'images/garden-idiomas/12.webp', 'images/garden-idiomas/garden-posts-feed.webp', 'S07', 'images/garden-idiomas/06.webp'],
  },
  {
    slug: 'acougue-boi-gordo', name: 'Açougue Boi Gordo', cat: 'Identidade visual', industry: 'Alimentação', year: '2025', duration: '1 mês',
    cover: 'images/boi-gordo.webp', thumb: 'videos/acougue-boi-gordo-01.mp4', alt: 'Letreiro vermelho luminoso do Açougue Boi Gordo em fachada escura',
    summary: 'A marca de um açougue novo no bairro, da fachada à embalagem, feita para mostrar qualidade antes da primeira compra.',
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
      statement: 'Açougue de bairro com cara de casa de carnes.',
      description: 'O Boi Gordo é o açougue de confiança da vizinhança. Carne boa, atendimento de quem entende do assunto e uma loja que valoriza o produto.',
      tone: ['Direto', 'Caloroso', 'Orgulhoso do ofício'],
    },
    identity: [
      ['Símbolo', 'Chifres e um bigode marcante formam um boi com personalidade, que une força, tradição e um toque de humor de bairro.'],
      ['Cores', 'Um vermelho intenso que desperta o apetite e é visto de longe, com um marrom escuro que traz o peso da tradição e valoriza a carne.'],
      ['Tipografia', 'Blocklyn e Bebas Neue: letras condensadas e pesadas, inspiradas na sinalização comercial clássica, com leitura imediata na fachada.'],
      ['Embalagem', 'Rótulos com a ilustração do corte e o nome em destaque: informação que orienta o cliente e reforça o conhecimento do açougueiro.'],
    ],
    touchpoints: ['Fachada e letreiro luminoso', 'Embalagens e etiquetas de cortes', 'Uniformes e aventais', 'Sacolas', 'Redes sociais', 'Frota'],
    outcome: 'O Boi Gordo abriu as portas com cara de casa de carnes. O letreiro chama atenção na rua e a embalagem ajuda o cliente a entender cada corte.',
    layout: ['S01', 'S02', 'videos/acougue-boi-gordo-01.mp4', 'S03', 'S04', 'images/acougue-boi-gordo/02.webp', 'images/acougue-boi-gordo/03.webp', 'S05', 'images/acougue-boi-gordo/07.webp', 'images/acougue-boi-gordo/08.webp', 'images/acougue-boi-gordo/18.webp', 'images/acougue-boi-gordo/12.webp', 'images/acougue-boi-gordo/17.webp', 'S06', 'images/acougue-boi-gordo/04.webp', 'images/acougue-boi-gordo/05.webp', 'images/acougue-boi-gordo/06.webp', 'images/acougue-boi-gordo/09.webp', 'images/acougue-boi-gordo/10.webp', 'images/acougue-boi-gordo/11.webp', 'images/acougue-boi-gordo/13.webp', 'images/acougue-boi-gordo/15.webp', 'images/acougue-boi-gordo/16.webp', 'S07', 'images/acougue-boi-gordo/14.webp'],
  },
  {
    slug: 'borogodo', name: 'Borogodó', cat: 'Identidade visual', industry: 'Moda', year: '2025', duration: '1 mês',
    cover: 'images/borogodo.webp', alt: 'Apresentação da identidade visual do Borogodó',
    summary: 'Identidade para uma marca de moda brasileira que queria charme e elegância sem cair no verde e amarelo.',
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
      statement: 'Brasilidade sem clichê.',
      description: 'O Borogodó é moda para quem tem um jeito próprio de se vestir. Calorosa, elegante e sem esforço.',
      tone: ['Moderno', 'Estiloso', 'Singular', 'Leve', 'Sofisticado'],
    },
    identity: [
      ['Logotipo', 'Uma serifa marcante com o nome dividido em BORO / GODÓ: ritmo, musicalidade e presença de etiqueta de moda.'],
      ['Cores', 'Amarelo-ouro sobre os verdes profundos da vegetação tropical: a brasilidade traduzida em luz e natureza, não em bandeira. Um azul intenso dá contraste à comunicação.'],
      ['Tipografia', 'A serifa expressiva assina a marca; uma sem serifa forte e de alto impacto cuida dos textos e do digital.'],
      ['Imagem', 'Folhagens e texturas naturais como cenário: o Brasil como clima e atmosfera, presente sem precisar ser literal.'],
    ],
    touchpoints: ['Etiquetas e tags', 'Sacolas e embalagens', 'Comunicação externa', 'Papelaria'],
    outcome: 'O Borogodó lançou com uma assinatura elegante na etiqueta e forte nas redes, com espaço para crescer junto com a marca.',
    layout: ['S01', 'S02', 'images/borogodo/14.webp', 'S03', 'S04', 'images/borogodo/02.webp', 'S05', 'images/borogodo/03.webp', 'images/borogodo/04.webp', 'images/borogodo/05.webp', 'images/borogodo/06.webp', 'images/borogodo/07.webp', 'images/borogodo/08.webp', 'images/borogodo/09.webp', 'images/borogodo/10.webp', 'images/borogodo/11.webp', 'images/borogodo/12.webp', 'images/borogodo/13.webp', 'images/borogodo/17.webp', 'S06', 'images/borogodo/15.webp', 'images/borogodo/16.webp', 'images/borogodo/18.webp', 'images/borogodo/19.webp', 'S07', 'images/borogodo/20.webp'],
  },
];

/* ---------------- Insights (blog) ---------------- */
window.POSTS = [
  /* links internos nos textos: href="/projetos/..." (o site ajusta o caminho sozinho) */
  {
    slug: 'quanto-custa-uma-identidade-visual', title: 'Quanto custa uma identidade visual em 2026?',
    excerpt: 'Faixas de preço, o que entra em cada uma e como decidir quanto investir na marca do seu negócio.',
    date: '7 de dez. de 2026', read: '7 min de leitura', cat: 'Dicas de design', tags: ['Identidade visual', 'Investimento', 'Branding'],
    image: 'images/blog/quanto-custa-uma-identidade-visual.webp', alt: 'Etiqueta de preço de mármore branco pendurada por um cordão terracota sobre fundo creme',
    intro: 'É a primeira pergunta de quase todo mundo que pensa em criar ou renovar a marca, e a resposta honesta é: depende. Mas depende de coisas bem concretas. Neste guia, explicamos o que faz o preço de uma identidade visual variar, quais são as faixas mais comuns para pequenos e médios negócios e como decidir quanto faz sentido investir no momento da sua empresa.',
    sections: [
      ['Por que os preços variam tanto', [
        'Na internet dá para encontrar “logo” por cinquenta reais e identidade visual por dezenas de milhares. Os dois extremos existem porque estão vendendo coisas diferentes. O que muda o preço não é o tamanho do desenho, e sim a quantidade de pensamento, de entregáveis e de responsabilidade envolvidos no projeto.',
        'Na prática, cinco fatores explicam quase toda a diferença:',
        `<ul>
          <li class="t12"><b>Escopo:</b> um logo sozinho é muito diferente de um sistema completo, com cores, tipografia, grafismos, manual e aplicações.</li>
          <li class="t12"><b>Estratégia:</b> pesquisa de mercado, análise de concorrentes e definição de posicionamento levam tempo, e são o que faz a marca funcionar de verdade.</li>
          <li class="t12"><b>Aplicações:</b> desenhar fachada, embalagens, uniformes e peças para redes sociais é trabalho adicional ao desenho da marca.</li>
          <li class="t12"><b>Experiência de quem faz:</b> um profissional com portfólio sólido erra menos, conduz melhor o processo e entrega algo que dura mais.</li>
          <li class="t12"><b>Arquivos e direitos:</b> receber os arquivos abertos, em todos os formatos, com os direitos de uso transferidos para a sua empresa, faz parte do valor.</li>
        </ul>`,
      ]],
      ['As faixas de preço mais comuns', [
        'Para estúdios e designers independentes que atendem pequenos e médios negócios, os projetos costumam se encaixar em quatro faixas. São as mesmas que usamos na Quintão Design para começar a conversa com cada cliente:',
        `<ul>
          <li class="t12"><b>Até R$ 3.500:</b> logo com variações, paleta de cores, tipografia e um guia rápido de uso. Faz sentido para quem está começando e precisa sair do improviso com o pé direito.</li>
          <li class="t12"><b>De R$ 3.500 a R$ 6.000:</b> identidade visual completa, com diagnóstico, manual de marca e as principais aplicações, como papelaria e redes sociais. É onde está a maior parte dos pequenos negócios.</li>
          <li class="t12"><b>De R$ 6.000 a R$ 12.000:</b> estratégia de marca (posicionamento, público e tom de voz) somada a uma identidade completa e a aplicações mais amplas, como fachada, embalagens e uniformes.</li>
          <li class="t12"><b>Acima de R$ 12.000:</b> reposicionamento de empresas já estabelecidas, marcas com várias linhas de produto, preparação para expansão ou franquia.</li>
        </ul>`,
        'Agências de grande porte trabalham com valores bem acima dessas faixas, porque envolvem equipes maiores e projetos mais longos. O importante é comparar propostas pelo que elas entregam, e não só pelo número final.',
      ]],
      ['O que deveria estar incluído', [
        'Antes de comparar orçamentos, confira se cada proposta inclui o mínimo que uma identidade visual precisa ter para funcionar no dia a dia:',
        `<ul>
          <li class="t12">Logo principal e versões alternativas (horizontal, vertical, símbolo isolado, versão em uma cor).</li>
          <li class="t12">Paleta de cores com os códigos para tela e para impressão.</li>
          <li class="t12">Tipografia definida, com indicação de onde comprar ou baixar as fontes.</li>
          <li class="t12">Manual de marca explicando como usar, e como não usar, cada elemento.</li>
          <li class="t12">Arquivos finais organizados, em vetor e em imagem, prontos para gráfica e para redes sociais.</li>
          <li class="t12">Transferência dos direitos de uso da identidade para a sua empresa.</li>
        </ul>`,
        'Se uma proposta não menciona esses itens, pergunte. Muitas vezes o preço mais baixo esconde a ausência justamente do que dá trabalho, como o manual e os arquivos abertos.',
      ]],
      ['O barato que sai caro', [
        'Uma marca feita às pressas costuma cobrar a conta depois. Os problemas mais comuns são o logo que não funciona pequeno (no ícone do Instagram ou no bordado do uniforme), cores que mudam de uma gráfica para outra por falta de especificação e um visual tão genérico que o cliente não lembra de você.',
        'Há ainda um risco menos óbvio: símbolos comprados em bancos de imagem podem estar sendo usados por outras empresas, o que dificulta proteger a sua marca. Na hora de refazer tudo, o negócio paga duas vezes e ainda perde o reconhecimento que tinha começado a construir.',
      ]],
      ['Como decidir quanto investir', [
        'Em vez de começar pelo valor, comece pelas perguntas certas:',
        `<ul>
          <li class="t12"><b>Em que momento o negócio está?</b> Abrindo, crescendo ou se reposicionando? Cada fase pede um escopo diferente.</li>
          <li class="t12"><b>Onde a marca vai aparecer?</b> Só no Instagram, ou também em fachada, embalagem, frota e uniformes?</li>
          <li class="t12"><b>Quanto vale um cliente novo?</b> Se um único contrato paga o projeto, a marca deixa de ser custo e vira investimento.</li>
          <li class="t12"><b>Por quanto tempo você quer usar essa marca?</b> Uma identidade bem construída acompanha a empresa por muitos anos.</li>
        </ul>`,
        'Com essas respostas, fica muito mais fácil enxergar qual faixa faz sentido, e evitar tanto o projeto curto demais quanto o projeto maior do que o negócio precisa agora.',
      ]],
      ['Como funciona na Quintão Design', [
        'Cada projeto começa com uma conversa rápida para entender o negócio, o momento e onde a marca precisa funcionar. A partir disso, enviamos uma proposta com escopo, investimento, prazo e forma de pagamento. Um projeto de identidade visual costuma levar de 3 a 5 semanas, do diagnóstico à entrega.',
        'Para ter uma ideia do que entra em projetos de faixas diferentes, veja os cases da <a href="/projetos/caires-engenharia.html">Caires Engenharia</a>, do <a href="/projetos/acougue-boi-gordo.html">Açougue Boi Gordo</a> e da <a href="/projetos/kingdom-poke.html">Kingdom Poke</a>. Se quiser entender melhor cada entregável, leia também <a href="/insights/o-que-e-identidade-visual.html">o que é identidade visual e o que vem num projeto completo</a>.',
      ]],
    ],
    faq: [
      ['Quanto custa só um logo?', 'Um logo bem feito por um profissional costuma ficar na faixa de entrada, até cerca de R$ 3.500, com variações e arquivos finais. Abaixo disso, normalmente faltam pesquisa, variações ou arquivos adequados para uso profissional.'],
      ['É possível dividir o pagamento?', 'Em geral, sim. É comum dividir o valor em etapas do projeto, como uma parte na aprovação e outra na entrega. Na Quintão Design, a forma de pagamento é combinada na proposta.'],
      ['Quanto tempo leva um projeto de identidade visual?', 'Um projeto completo costuma levar de 3 a 5 semanas. Projetos com estratégia mais aprofundada ou muitas aplicações podem levar mais tempo; o cronograma é definido na proposta.'],
      ['A marca fica sendo minha?', 'Deveria ficar. Ao final do projeto, os direitos de uso da identidade visual devem ser transferidos para a sua empresa, junto com todos os arquivos. Na Quintão Design, isso faz parte de todo projeto.'],
    ],
    closing: 'O valor certo é aquele que entrega uma marca à altura do que o seu negócio já é. <a href="/contato.html">Conte o seu momento</a> e montamos uma proposta sob medida.',
  },
  {
    slug: 'o-que-e-identidade-visual', title: 'O que é identidade visual (e o que vem num projeto completo)',
    excerpt: 'Logo, cores, tipografia, manual e aplicações: entenda cada parte e como elas trabalham juntas.',
    date: '7 de dez. de 2026', read: '7 min de leitura', cat: 'Dicas de design', tags: ['Identidade visual', 'Branding', 'Manual de marca'],
    image: 'images/blog/o-que-e-identidade-visual.webp', alt: 'Torre equilibrada com envelope, cartão, bloco terracota, bloco preto e uma esfera, sobre fundo cinza-esverdeado',
    intro: 'Identidade visual é o conjunto de elementos gráficos que faz uma marca ser reconhecida: logo, cores, tipografia, grafismos, estilo de imagem e as regras que unem tudo isso. Quando funciona, o cliente reconhece a empresa de longe, antes mesmo de ler o nome. Neste artigo, explicamos cada parte, a diferença entre termos que costumam ser confundidos e o que esperar de um projeto completo.',
    sections: [
      ['Logo, marca, identidade visual e branding: qual a diferença?', [
        'Esses termos são usados como sinônimos, mas não são a mesma coisa. Entender a diferença ajuda a saber exatamente o que contratar.',
        `<ul>
          <li class="t12"><b>Logo:</b> o símbolo e/ou o nome desenhado que assina a empresa. É uma peça, não o sistema inteiro.</li>
          <li class="t12"><b>Identidade visual:</b> o sistema completo de elementos visuais, com o logo no centro, mas também cores, letras, grafismos e regras de uso.</li>
          <li class="t12"><b>Marca:</b> a percepção que as pessoas têm da sua empresa. Ela se forma com o visual, mas também com o atendimento, o produto e a reputação.</li>
          <li class="t12"><b>Branding:</b> o trabalho de construir e gerir essa percepção ao longo do tempo, da estratégia à comunicação.</li>
        </ul>`,
        'Em resumo: a identidade visual é a parte visível da marca, e o branding é o que garante que essa parte visível diga a coisa certa.',
      ]],
      ['Os elementos de uma identidade visual', [
        'Um sistema completo costuma reunir estes elementos:',
        `<ul>
          <li class="t12"><b>Logo e variações:</b> versão principal, horizontal, vertical, símbolo isolado e versões em uma cor, para funcionar do cartão de visita à fachada.</li>
          <li class="t12"><b>Paleta de cores:</b> cores principais e de apoio, com códigos para tela (RGB/HEX) e impressão (CMYK/Pantone).</li>
          <li class="t12"><b>Tipografia:</b> as fontes de títulos e de textos, que dão a voz visual da marca.</li>
          <li class="t12"><b>Grafismos:</b> formas, padrões e texturas derivadas da marca, que deixam as peças reconhecíveis mesmo sem o logo.</li>
          <li class="t12"><b>Estilo de imagem:</b> como devem ser as fotos e ilustrações: luz, enquadramento, cores, o que mostrar e o que evitar.</li>
          <li class="t12"><b>Ícones e elementos de apoio:</b> peças menores que mantêm a coerência em sites, apresentações e sinalização.</li>
        </ul>`,
      ]],
      ['Na prática: como os elementos trabalham juntos', [
        'Um bom exemplo é a <a href="/projetos/kingdom-poke.html">Kingdom Poke</a>: uma coroa sobre o bowl transforma o nome em imagem, e as ondas e cores quentes e frias criam um sistema que funciona na tampa da embalagem, no uniforme e no ícone do delivery.',
        'Na <a href="/projetos/garden-idiomas.html">Garden Idiomas</a>, o grafismo das aspas em grande escala virou moldura para palavras e para os rostos dos alunos. E na <a href="/projetos/caires-engenharia.html">Caires Engenharia</a>, as barras diagonais do símbolo seguem legíveis tanto bordadas num colete quanto aplicadas numa fachada.',
        'Em todos os casos, a força não está em um elemento isolado, e sim na combinação: é o sistema que faz o cliente reconhecer a marca em qualquer lugar.',
      ]],
      ['Manual de marca: o que é e por que importa', [
        'O manual de marca é o documento que explica como usar a identidade: espaço mínimo ao redor do logo, tamanho mínimo, cores, combinações permitidas, usos proibidos e exemplos de aplicação.',
        'Ele é o que mantém a marca consistente depois que o projeto termina, quando outras pessoas (a equipe, a gráfica, quem cuida das redes sociais) passam a produzir materiais. Falamos mais sobre isso em <a href="/insights/o-que-um-bom-manual-de-marca-resolve.html">o que um bom manual de marca resolve</a>.',
      ]],
      ['Aplicações: onde a marca precisa funcionar', [
        'Uma identidade visual só prova o seu valor quando sai do arquivo e vai para o mundo. Por isso, um projeto completo inclui as aplicações mais importantes para o negócio, como:',
        `<ul>
          <li class="t12">Papelaria: cartão de visita, papel timbrado, proposta comercial.</li>
          <li class="t12">Redes sociais: foto de perfil, modelos de post e de stories.</li>
          <li class="t12">Ponto de venda: fachada, sinalização, cardápio, embalagens, sacolas.</li>
          <li class="t12">Equipe e frota: uniformes, crachás, adesivos de veículos.</li>
        </ul>`,
        'A escolha depende de onde o seu cliente encontra a sua empresa. Um <a href="/projetos/acougue-boi-gordo.html">açougue de bairro</a> precisa de fachada e embalagem; uma empresa de engenharia precisa de proposta comercial, placa de obra e uniforme.',
      ]],
      ['Por que a estratégia vem antes do desenho', [
        'Uma identidade visual bonita, mas sem estratégia, é só decoração. Antes de desenhar, é preciso saber para quem a marca fala, o que a diferencia dos concorrentes e como ela quer ser percebida. É isso que dá critério para cada escolha de cor, letra e forma.',
        'Não por acaso, todo projeto da Quintão Design começa por um diagnóstico do negócio e do mercado. Explicamos o porquê em <a href="/insights/quando-estrategia-vem-antes-do-design.html">quando a estratégia vem antes do design</a>.',
      ]],
      ['Como saber se a sua identidade visual funciona', [
        'Faça um teste rápido com estas perguntas:',
        `<ul>
          <li class="t12">O logo continua legível bem pequeno, como no ícone do Instagram?</li>
          <li class="t12">As suas peças parecem da mesma empresa, mesmo feitas por pessoas diferentes?</li>
          <li class="t12">A marca se diferencia dos concorrentes que ficam lado a lado com você?</li>
          <li class="t12">O visual combina com o preço e a qualidade que você cobra?</li>
        </ul>`,
        'Se a resposta for “não” para duas ou mais, talvez seja hora de rever a marca. Veja também os <a href="/insights/rebranding-sinais-que-sua-marca-precisa-mudar.html">sinais de que um rebranding pode ser necessário</a>.',
      ]],
    ],
    faq: [
      ['Identidade visual e logo são a mesma coisa?', 'Não. O logo é uma das peças da identidade visual. A identidade é o sistema completo: logo, cores, tipografia, grafismos, estilo de imagem e as regras de uso de tudo isso.'],
      ['O que vem num projeto completo de identidade visual?', 'Normalmente: diagnóstico, logo e variações, paleta de cores, tipografia, grafismos, manual de marca, aplicações principais (como papelaria e redes sociais) e os arquivos finais com os direitos de uso.'],
      ['Quanto tempo dura uma identidade visual?', 'Uma identidade bem construída pode acompanhar a empresa por muitos anos, com pequenos ajustes ao longo do tempo. Marcas feitas sem estratégia costumam precisar ser refeitas bem antes.'],
      ['Quanto custa uma identidade visual?', 'Depende do escopo. Explicamos as faixas mais comuns e o que entra em cada uma no artigo <a href="/insights/quanto-custa-uma-identidade-visual.html">quanto custa uma identidade visual</a>.'],
    ],
    closing: 'Uma identidade visual é o jeito mais rápido de o cliente entender quem você é. <a href="/contato.html">Vamos desenhar a sua?</a>',
  },
  {
    slug: 'rebranding-sinais-que-sua-marca-precisa-mudar', title: 'Rebranding: 7 sinais de que sua marca precisa ser atualizada',
    excerpt: 'Quando a marca fica menor do que o negócio, ela começa a custar clientes. Veja como identificar o momento certo.',
    date: '7 de dez. de 2026', read: '6 min de leitura', cat: 'Dicas de design', tags: ['Rebranding', 'Branding', 'Posicionamento'],
    image: 'images/blog/rebranding-sinais-que-sua-marca-precisa-mudar.webp', alt: 'Vaso de cerâmica cinza e gasto, mergulhado pela metade em tinta terracota brilhante, sobre fundo preto',
    intro: 'Toda empresa muda: cresce, muda de público, lança produtos, sobe de preço. A marca, muitas vezes, fica parada no tempo. Quando a distância entre o que o negócio entrega e o que a marca comunica fica grande demais, ela começa a atrapalhar, e o cliente escolhe o concorrente sem você nem saber por quê. Estes são os sinais mais comuns de que chegou a hora de um rebranding.',
    sections: [
      ['1. Você tem vergonha de entregar o cartão (ou mandar o perfil)', 'Se você hesita antes de mandar o link do Instagram ou prefere não deixar o cartão de visita, a marca já não representa o seu trabalho. Esse desconforto é um dos sinais mais honestos de que algo precisa mudar.'],
      ['2. O negócio cresceu, mas a marca continua com cara de começo', 'O logo feito às pressas na abertura cumpriu o papel dele. Mas se hoje você disputa clientes maiores, cobra mais caro ou tem uma equipe, a marca precisa parecer do tamanho que a empresa é. Em mercados como engenharia, construção e serviços profissionais, essa diferença pesa diretamente na hora de fechar contratos.'],
      ['3. Cada peça sai de um jeito', 'Cores que variam, fontes diferentes em cada post, logo esticado ou com outra cor no uniforme. Sem um sistema definido, cada pessoa decide de um jeito e a marca perde força. Consistência é o que faz o cliente reconhecer você, e reconhecimento é o que faz ele lembrar.'],
      ['4. Você parece igual aos concorrentes', 'Coloque a sua marca ao lado das três principais concorrentes. Se trocar os nomes e ninguém perceber, você está competindo só por preço. Uma identidade com personalidade própria dá ao cliente um motivo para escolher você, e para indicar.'],
      ['5. O público mudou', 'Talvez você tenha começado vendendo para um público e hoje atenda outro, com outras expectativas. Uma marca pensada para um perfil de cliente pode afastar o novo. O rebranding alinha a comunicação a quem você quer atrair agora.'],
      ['6. A marca não funciona nos canais de hoje', 'Logos muito detalhados somem no ícone do aplicativo, na foto de perfil ou no avatar de um marketplace. Se a sua marca foi pensada só para papel, ela provavelmente sofre no digital, onde a maior parte das pessoas vai te conhecer primeiro.'],
      ['7. Você mudou o que vende ou como vende', 'Novos serviços, nova faixa de preço, abertura de loja física, entrada no delivery, fusão de empresas. Mudanças de negócio desse tamanho costumam pedir uma marca que conte a nova história.'],
      ['Rebranding não é jogar tudo fora', [
        'Existe uma diferença entre atualizar e recomeçar. Em muitos casos, um <b>refresh</b> resolve: ajustar o desenho do logo, organizar a paleta, definir tipografia e criar um manual, mantendo o que o público já reconhece.',
        'O <b>rebranding completo</b> faz sentido quando o problema é mais profundo: posicionamento errado, nome que limita o crescimento ou uma marca que comunica o oposto do que a empresa é. O diagnóstico é o que define qual dos dois caminhos é o certo para o seu caso.',
      ]],
      ['Como mudar sem perder os clientes que você já tem', [
        'O medo mais comum de quem pensa em rebranding é confundir quem já é cliente. Alguns cuidados reduzem esse risco:',
        `<ul>
          <li class="t12"><b>Comece pelo diagnóstico:</b> entenda o que os clientes valorizam na marca atual e o que deve ser preservado.</li>
          <li class="t12"><b>Mantenha pontes:</b> uma cor, uma forma ou o nome podem fazer a ligação entre a marca antiga e a nova.</li>
          <li class="t12"><b>Conte a mudança:</b> explique para os clientes o porquê da nova marca. Uma mudança comunicada vira notícia boa.</li>
          <li class="t12"><b>Troque tudo de uma vez, ou em fases planejadas:</b> marca nova convivendo com a antiga por meses passa a impressão de desorganização.</li>
        </ul>`,
      ]],
      ['Por onde começar', [
        'O primeiro passo é olhar a marca com distância: como ela aparece nos lugares onde o cliente decide (Instagram, Google, fachada, proposta) e como ela se compara aos concorrentes. Se reconheceu dois ou mais sinais desta lista, vale uma conversa.',
        'Veja como pensamos marcas que precisavam parecer do tamanho do negócio nos projetos da <a href="/projetos/caires-engenharia.html">Caires Engenharia</a> e do <a href="/projetos/borogodo.html">Borogodó</a>.',
      ]],
    ],
    faq: [
      ['Qual a diferença entre rebranding e refresh de marca?', 'O refresh é uma atualização: ajusta o logo, organiza cores e tipografia e cria regras, mantendo a essência. O rebranding é uma mudança mais profunda, que pode envolver posicionamento, nome e todo o sistema visual.'],
      ['Vou perder clientes se mudar a marca?', 'Não precisa. Com diagnóstico, elementos de transição e uma boa comunicação da mudança, o rebranding costuma fortalecer a relação com quem já é cliente e ajudar a atrair novos.'],
      ['Quanto custa um rebranding?', 'Depende do escopo: um refresh custa menos que um reposicionamento completo. Veja as faixas mais comuns em <a href="/insights/quanto-custa-uma-identidade-visual.html">quanto custa uma identidade visual</a>.'],
      ['Quanto tempo leva?', 'Um projeto de identidade visual costuma levar de 3 a 5 semanas. Rebrandings com estratégia mais aprofundada ou muitas aplicações podem levar mais, e a implantação nas peças do dia a dia é planejada à parte.'],
    ],
    closing: 'Se a sua marca ainda parece menor do que o seu negócio, <a href="/contato.html">vamos conversar sobre como mudar isso</a>.',
  },
  {
    slug: 'designer-de-identidade-visual-no-rio-de-janeiro', title: 'Designer de identidade visual no Rio de Janeiro: como escolher',
    excerpt: 'O que olhar no portfólio, as perguntas certas antes de contratar e os sinais de alerta.',
    date: '7 de dez. de 2026', read: '6 min de leitura', cat: 'Dicas de design', tags: ['Identidade visual', 'Rio de Janeiro', 'Contratação'],
    image: 'images/blog/designer-de-identidade-visual-no-rio-de-janeiro.webp', alt: 'Escultura do Pão de Açúcar em argila terracota sobre pedestal branco, com fundo azul-céu',
    intro: 'Escolher quem vai criar a marca do seu negócio é uma decisão que você vai ver todos os dias, na fachada, no Instagram, no uniforme e na embalagem. Se a sua empresa está no Rio de Janeiro, contratar alguém daqui tem vantagens práticas. Mas, mais do que o endereço, o que importa é o processo de quem vai fazer o trabalho. Este guia ajuda a escolher com segurança.',
    sections: [
      ['Por que contratar um designer da sua cidade pode ajudar', [
        'Projetos de identidade visual funcionam muito bem a distância, com reuniões por vídeo e apresentações online. Ainda assim, estar na mesma cidade traz vantagens concretas:',
        `<ul>
          <li class="t12"><b>Conhecer o público:</b> quem vive no Rio entende o jeito carioca de consumir, se comunicar e escolher, o que ajuda a acertar o tom da marca.</li>
          <li class="t12"><b>Ver o ponto de venda:</b> para fachadas, lojas e restaurantes, visitar o local muda o resultado.</li>
          <li class="t12"><b>Acompanhar a produção:</b> é mais fácil acompanhar provas de impressão, sinalização e materiais com fornecedores locais.</li>
        </ul>`,
      ]],
      ['O que olhar no portfólio', [
        'Um portfólio bonito é o mínimo. Para saber se o designer resolve o problema do seu negócio, observe:',
        `<ul>
          <li class="t12"><b>Processo, não só imagens:</b> o case explica qual era o problema, o que foi descoberto e por que as escolhas foram feitas?</li>
          <li class="t12"><b>Variedade de estilos:</b> se todas as marcas parecem iguais, o estilo é do designer, e não dos clientes.</li>
          <li class="t12"><b>Marcas aplicadas:</b> fachada, embalagem, uniforme e redes sociais mostram se a identidade funciona fora do arquivo.</li>
          <li class="t12"><b>Setores parecidos com o seu:</b> não é obrigatório, mas ajuda a ver como o profissional lida com desafios próximos dos seus.</li>
        </ul>`,
        'Nos nossos <a href="/projetos.html">projetos</a>, por exemplo, cada case mostra o contexto, o problema real, o diagnóstico, o posicionamento e as aplicações. É esse tipo de raciocínio que você deve procurar.',
      ]],
      ['Perguntas para fazer antes de contratar', `<ul>
          <li class="t12">Como funciona o processo, do primeiro contato à entrega?</li>
          <li class="t12">Existe uma etapa de diagnóstico ou estratégia antes do desenho?</li>
          <li class="t12">Quantas rodadas de ajuste estão incluídas em cada etapa?</li>
          <li class="t12">O que exatamente vou receber no final, e em quais formatos?</li>
          <li class="t12">Os direitos de uso da marca ficam com a minha empresa?</li>
          <li class="t12">Qual é o prazo, e como é feito o pagamento?</li>
        </ul>`],
      ['Sinais de alerta', [
        'Desconfie quando aparecer algum destes sinais:',
        `<ul>
          <li class="t12"><b>Prazo de poucos dias para uma identidade completa:</b> sem tempo para entender o negócio, o resultado tende a ser genérico.</li>
          <li class="t12"><b>Nenhuma pergunta sobre o seu negócio:</b> quem não pergunta sobre público e concorrentes está desenhando no escuro.</li>
          <li class="t12"><b>Sem proposta por escrito:</b> escopo, prazo, valores e direitos precisam estar claros antes de começar.</li>
          <li class="t12"><b>Não entrega os arquivos finais:</b> a marca é sua; você deve receber os arquivos em vetor e os direitos de uso.</li>
          <li class="t12"><b>Portfólio com marcas muito parecidas com outras famosas:</b> pode indicar uso de modelos prontos.</li>
        </ul>`,
      ]],
      ['Designer independente, estúdio ou agência?', [
        'Um <b>designer independente</b> costuma ter preço mais acessível e contato direto, mas pode ter menos capacidade para projetos grandes. Uma <b>agência</b> oferece equipe e serviços amplos, normalmente com investimento bem mais alto. Um <b>estúdio de branding</b> fica no meio: atendimento próximo de quem cria, com processo estruturado de estratégia e design.',
        'A melhor escolha depende do tamanho do projeto. Para a maioria dos pequenos e médios negócios, o mais importante é falar diretamente com quem vai criar a marca.',
      ]],
      ['A Quintão Design', [
        'A Quintão Design é um estúdio de branding baseado no Rio de Janeiro, fundado por Jhonattas Quintão, com mais de dez anos de experiência em identidade visual. Já criamos marcas para negócios de setores bem diferentes, como engenharia, alimentação, moda e educação.',
        'Todo projeto começa por um diagnóstico do negócio e do mercado, passa pela estratégia e só então chega ao desenho, com aplicações pensadas para onde a marca vai viver. Conheça <a href="/sobre.html">o estúdio</a> e veja cases como a <a href="/projetos/garden-idiomas.html">Garden Idiomas</a> e a <a href="/projetos/kingdom-poke.html">Kingdom Poke</a>.',
      ]],
    ],
    faq: [
      ['Preciso contratar um designer da minha cidade?', 'Não é obrigatório: identidade visual funciona bem a distância. Mas, para negócios com ponto físico, como lojas e restaurantes, estar na mesma cidade facilita visitas, fotos e o acompanhamento da produção.'],
      ['Quanto cobra um designer de identidade visual no Rio de Janeiro?', 'Os valores variam conforme o escopo e a experiência. Explicamos as faixas mais comuns em <a href="/insights/quanto-custa-uma-identidade-visual.html">quanto custa uma identidade visual</a>.'],
      ['O que deve estar no contrato?', 'Escopo detalhado, prazo, número de rodadas de ajuste, valores e forma de pagamento, lista de arquivos entregues e a transferência dos direitos de uso da marca.'],
      ['Como começo um projeto com a Quintão Design?', 'Pelo <a href="/contato.html">formulário de contato</a> ou pelo WhatsApp. Primeiro entendemos o seu negócio; se fizer sentido para os dois lados, enviamos a proposta.'],
    ],
    closing: 'Uma boa marca começa por uma boa conversa. <a href="/contato.html">Conte o seu projeto</a> para a gente.',
  },
  {
    slug: 'identidade-visual-vai-alem-do-logo', title: 'Identidade visual vai além do logo',
    excerpt: 'Por que uma marca forte é um sistema, e não apenas um símbolo bonito.',
    date: '15 de jun. de 2025', read: '4 min de leitura', cat: 'Dicas de design', tags: ['Branding', 'Identidade visual'], home: true,
    image: 'images/blog/identidade-visual-vai-alem-do-logo.webp', alt: 'Cubo de vidro com água e um iceberg: só a ponta branca fica acima da água, a maior parte terracota fica submersa',
    intro: 'Quando alguém nos procura pedindo um logo, quase sempre quer outra coisa. Quer ser reconhecido, passar mais confiança e ser escolhido com mais facilidade. O logo ajuda nisso, mas sozinho resolve pouco.',
    sections: [
      ['O logo é só uma peça', [
        'Pense na marca de um café de que você gosta. Provavelmente você lembra da cor do copo, da letra do cardápio, do jeito das fotos no Instagram. O logo está lá, mas é o conjunto que fica na cabeça.',
        'Uma identidade visual junta tudo isso: logo, cores, tipografia, grafismos, estilo de foto e as regras de uso. É esse conjunto que faz a marca parecer a mesma no cartão de visita, no post e na fachada.',
      ]],
      ['Ver a mesma coisa várias vezes', [
        'Ninguém decora uma marca vendo o logo uma vez. A gente reconhece uma empresa porque encontra o mesmo visual em vários lugares, muitas vezes.',
        'Quando não existe um sistema, cada peça sai de um jeito. O post usa uma fonte, o cardápio usa outra, o verde do uniforme é diferente do verde do site. O cliente nem sempre percebe isso, mas sente que tem algo desorganizado. E fica mais difícil lembrar de você.',
      ]],
      ['Pensar onde a marca vai aparecer', [
        'Uma boa identidade já nasce pensando em onde vai ser usada. Um logo cheio de detalhes pode ficar bonito no papel e virar uma mancha no ícone do Instagram. Uma cor pode funcionar na tela e sair diferente na gráfica.',
        'Na <a href="/projetos/caires-engenharia.html">Caires Engenharia</a>, testamos o símbolo bordado no colete e aplicado na fachada antes de fechar o desenho. No <a href="/projetos/kingdom-poke.html">Kingdom Poke</a>, a coroa precisava funcionar sozinha na tampa da embalagem.',
      ]],
      ['O básico de um sistema', [
        'Para um pequeno negócio, o sistema não precisa ser enorme. O básico já muda muito:',
        `<ul>
          <li class="t12">Logo principal e versões menores, para perfil e ícone.</li>
          <li class="t12">Duas ou três cores, com os códigos certos para tela e impressão.</li>
          <li class="t12">Uma fonte para títulos e outra para textos.</li>
          <li class="t12">Um manual curto dizendo como usar tudo isso.</li>
        </ul>`,
        'Com isso em mãos, qualquer pessoa que fizer uma peça para a sua marca parte do mesmo lugar.',
      ]],
      ['Um teste rápido', [
        'Junte o que a sua empresa já produziu: posts, cartão, cardápio, fachada, uniforme. Coloque tudo lado a lado. Se parecer que veio de empresas diferentes, o que falta não é um logo novo, e sim um sistema.',
        'Para entender cada parte com mais detalhe, leia <a href="/insights/o-que-e-identidade-visual.html">o que é identidade visual e o que vem num projeto completo</a>.',
      ]],
    ],
    closing: 'Se a sua marca ainda é só um logo, <a href="/contato.html">vamos conversar</a> sobre transformar isso num sistema que trabalhe por você.',
  },
  {
    slug: 'quando-estrategia-vem-antes-do-design', title: 'Quando a estratégia vem antes do design',
    excerpt: 'Por que responder às perguntas certas antes de desenhar evita retrabalho.',
    date: '8 de jun. de 2025', read: '4 min de leitura', cat: 'Dicas de design', tags: ['Estratégia', 'Posicionamento'], home: true,
    image: 'images/blog/quando-estrategia-vem-antes-do-design.webp', alt: 'Labirinto esculpido em gesso creme com uma bolinha terracota na saída',
    intro: 'Muita gente começa um projeto de marca pensando nas cores e no símbolo. É natural, é a parte que se vê. Mas desenhar sem saber para quem a marca fala é como escolher a roupa antes de saber qual é o evento.',
    sections: [
      ['As perguntas que vêm primeiro', [
        'Antes de abrir qualquer programa, vale responder algumas perguntas simples:',
        `<ul>
          <li class="t12">Quem é o cliente que você quer atrair?</li>
          <li class="t12">Por que ele escolheria você e não o concorrente?</li>
          <li class="t12">Como você quer ser lembrado?</li>
          <li class="t12">Onde o cliente encontra a sua empresa pela primeira vez?</li>
        </ul>`,
        'As respostas não precisam ser perfeitas, precisam ser honestas. São elas que dizem se a marca deve parecer sofisticada ou acessível, séria ou divertida.',
      ]],
      ['Um exemplo', [
        'No <a href="/projetos/acougue-boi-gordo.html">Açougue Boi Gordo</a>, a primeira conversa não foi sobre desenho. Foi sobre o bairro. O açougue ia abrir perto de supermercados que vendem mais barato, então brigar por preço não fazia sentido.',
        'A saída foi mostrar qualidade antes da primeira compra: letreiro forte, embalagem caprichada, cara de casa de carnes. Essa decisão veio da estratégia. O visual veio depois, para dar forma a ela.',
      ]],
      ['Estratégia não precisa ser pesada', [
        'Para pequenos negócios, a estratégia pode caber em uma página. Saber o posicionamento, o público e o jeito de falar já muda muito o resultado.',
        'O que importa é que cada escolha visual tenha um motivo. Quando alguém perguntar “por que esse verde?”, precisa existir uma resposta melhor do que “porque eu gosto”.',
      ]],
      ['Fica mais fácil aprovar', [
        'Sem estratégia, a aprovação vira questão de gosto. Um sócio prefere azul, o outro prefere vermelho, e o projeto anda em círculos.',
        'Com a estratégia definida, a pergunta muda. Em vez de “eu gostei?”, passa a ser “isso fala com o cliente que a gente quer?”. A decisão fica mais rápida e o resultado dura mais.',
      ]],
      ['Como fazemos', [
        'Todo projeto da Quintão Design começa por um diagnóstico: conversa com o cliente, olhar para os concorrentes e para os lugares onde a marca vai aparecer. Só depois a gente desenha.',
        'Dá para ver isso em cada um dos <a href="/projetos.html">projetos</a>. Se quiser saber o que entra num projeto com essa etapa, leia <a href="/insights/quanto-custa-uma-identidade-visual.html">quanto custa uma identidade visual</a>.',
      ]],
    ],
    closing: 'Quer começar pela parte certa? <a href="/contato.html">Conte o seu momento</a>.',
  },
  {
    slug: 'como-o-design-ajuda-negocio-local-a-ser-lembrado', title: 'Como o design ajuda um negócio local a ser lembrado',
    excerpt: 'Primeira impressão, personalidade e constância para se destacar no bairro.',
    date: '11 de mai. de 2025', read: '4 min de leitura', cat: 'Dicas de design', tags: ['Design', 'Mercado'], home: true,
    image: 'images/blog/como-o-design-ajuda-negocio-local-a-ser-lembrado.webp', alt: 'Miniatura de uma lojinha de bairro com toldo terracota e vitrine iluminada, sobre pedestal e fundo amarelo',
    intro: 'Restaurante, açougue, salão, loja de bairro. Todo dia esses negócios disputam a atenção de quem passa na rua ou rola o feed, muitas vezes contra vizinhos que vendem quase a mesma coisa. O que faz alguém entrar em um e não no outro?',
    sections: [
      ['A primeira impressão vem antes do produto', [
        'Antes de provar a comida ou conhecer o serviço, o cliente vê a fachada, o perfil no Instagram, a embalagem. Em poucos segundos ele decide se aquilo parece confiável.',
        'Uma fachada bem resolvida e um perfil organizado passam cuidado. Um letreiro apagado e posts cada um de um jeito passam o contrário, mesmo quando o produto é ótimo.',
      ]],
      ['Ter cara própria', [
        'Em muitos setores, todo mundo usa o mesmo visual. Açougue com desenho genérico de boi, comida saudável em verde e branco, escola de idiomas com bandeiras. Quando todos se parecem, ninguém é lembrado.',
        'No <a href="/projetos/kingdom-poke.html">Kingdom Poke</a>, fugimos do verde de “comida de dieta” e fomos para laranja, vermelho e turquesa. Na praça de alimentação, a marca aparece de longe.',
      ]],
      ['Repetir até virar memória', [
        'Usar sempre as mesmas cores, as mesmas letras e o mesmo jeito de falar parece repetitivo para quem faz. Para o cliente, é isso que faz a marca ficar na cabeça.',
        'Fachada, sacola, uniforme, cardápio, post. Quanto mais esses pontos combinam entre si, mais rápido o cliente reconhece você.',
      ]],
      ['O que dá para fazer já', [
        'Mesmo sem um projeto novo de marca, algumas atitudes simples ajudam:',
        `<ul>
          <li class="t12">Escolha duas ou três cores e use sempre as mesmas.</li>
          <li class="t12">Defina uma fonte para títulos e uma para textos.</li>
          <li class="t12">Arrume a foto de perfil e a bio do Instagram.</li>
          <li class="t12">Cuide da fachada e da iluminação. Ela trabalha por você o dia inteiro.</li>
          <li class="t12">Peça a quem faz as suas peças que siga sempre o mesmo padrão.</li>
        </ul>`,
      ]],
      ['Quando vale investir numa marca', [
        'Se o negócio está abrindo, se cresceu e a marca ficou para trás, ou se você sente que perde clientes para concorrentes com cara mais profissional, vale olhar com calma.',
        'O <a href="/projetos/acougue-boi-gordo.html">Açougue Boi Gordo</a> é um bom exemplo de marca pensada para o bairro, da fachada à sacola. E se a dúvida é se chegou a hora, veja <a href="/insights/rebranding-sinais-que-sua-marca-precisa-mudar.html">os sinais de que a marca precisa mudar</a>.',
      ]],
    ],
    closing: 'Tem um negócio local e quer ser lembrado? <a href="/contato.html">Fale com a gente</a>.',
  },
  {
    slug: 'o-que-um-bom-manual-de-marca-resolve', title: 'O que um bom manual de marca resolve',
    excerpt: 'Regras claras para manter a identidade coerente depois da entrega.',
    date: '1 de mai. de 2025', read: '4 min de leitura', cat: 'Dicas de design', tags: ['Branding', 'Processo'], home: true,
    image: 'images/blog/o-que-um-bom-manual-de-marca-resolve.webp', alt: 'Livro aberto em leque com as páginas em degradê de creme, terracota e preto',
    intro: 'A marca ficou pronta e todo mundo gostou. Seis meses depois, o logo aparece esticado num banner, o verde mudou de tom no uniforme e cada post usa uma fonte. Isso acontece muito, e quase sempre pelo mesmo motivo: ninguém deixou as regras por escrito.',
    sections: [
      ['Para que serve o manual', [
        'O manual de marca é um guia de uso. Ele mostra como aplicar o logo, quais cores e fontes usar, o que evitar e como a marca deve se comunicar.',
        'Ele serve para qualquer pessoa que vá produzir algo com a sua marca: a equipe, quem cuida das redes, a gráfica, o fornecedor do uniforme, o próximo designer.',
      ]],
      ['O que costuma ter dentro', [
        `<ul>
          <li class="t12">As versões do logo e quando usar cada uma.</li>
          <li class="t12">O espaço mínimo ao redor do logo e o tamanho mínimo.</li>
          <li class="t12">As cores, com os códigos para tela e para impressão.</li>
          <li class="t12">As fontes de títulos e de textos.</li>
          <li class="t12">Exemplos do que não fazer: esticar, trocar a cor, colocar sobre um fundo confuso.</li>
          <li class="t12">Exemplos de aplicação: papelaria, posts, fachada, embalagem.</li>
        </ul>`,
      ]],
      ['Menos dúvida, menos retrabalho', [
        'Com as regras claras, ninguém precisa perguntar qual é o verde certo ou se o logo pode ir em cima daquela foto. A resposta está no manual.',
        'Isso economiza tempo e dinheiro. A gráfica acerta a cor de primeira, o post sai no padrão e a marca não vai se desfazendo aos poucos.',
      ]],
      ['Não precisa ser um livro', [
        'Um manual útil é curto e fácil de consultar. Para muitos pequenos negócios, 15 ou 20 páginas resolvem. O melhor manual é o que as pessoas abrem de verdade.',
        'Na <a href="/projetos/garden-idiomas.html">Garden Idiomas</a>, por exemplo, o manual precisava ser simples o bastante para a equipe da escola montar posts e materiais de aula sozinha.',
      ]],
      ['Quando atualizar', [
        'O manual acompanha a marca. Quando a empresa lança um produto, abre uma loja ou passa a usar um canal novo, vale acrescentar exemplos.',
        'Ele faz parte de todo projeto de identidade da Quintão Design. Veja <a href="/insights/o-que-e-identidade-visual.html">o que mais vem num projeto completo</a>.',
      ]],
    ],
    closing: 'Sua marca já existe, mas está se perdendo no dia a dia? <a href="/contato.html">A gente organiza com você</a>.',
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
  ['O que a Quintão Design faz?', 'Criamos marcas do zero e renovamos marcas que já existem. O trabalho junta estratégia, identidade visual e presença digital, para que o seu negócio seja reconhecido e escolhido com mais facilidade.'],
  ['Para quem é o serviço?', 'Para quem está abrindo um negócio, para quem cresceu e sente que a marca ficou para trás, e para quem quer que o Instagram, a embalagem, o site e a fachada pareçam da mesma empresa.'],
  ['Como funciona um projeto?', 'São quatro etapas. Primeiro entendemos o negócio, o mercado e o público. Depois definimos o posicionamento e o jeito de a marca falar. Com isso, desenhamos o logo, as cores, a tipografia e o resto do sistema. No fim, você recebe tudo organizado e explicado.'],
  ['O que eu recebo no final?', 'O logo em todas as versões e formatos, as cores, as fontes, as aplicações principais e um manual que explica como usar cada coisa. Dependendo do projeto, entram também papelaria, modelos para redes sociais e apresentações.'],
  ['Quanto tempo leva?', 'Um projeto de identidade visual leva de 3 a 5 semanas, do diagnóstico à entrega. O prazo de cada etapa fica combinado na proposta.'],
  ['Como funcionam o orçamento e o pagamento?', 'Cada projeto tem um valor, de acordo com o que você precisa. A proposta mostra o que está incluído, o investimento e a forma de pagamento. Também dá para contratar só uma parte, como a estratégia ou o manual de marca.'],
  ['Posso pedir ajustes? A marca fica sendo minha?', 'Sim para as duas. Cada etapa tem rodadas de ajuste combinadas na proposta. No final, os direitos de uso da marca passam para a sua empresa, junto com todos os arquivos.'],
  ['Como eu começo?', 'Chame no WhatsApp ou preencha o formulário. A gente conversa sobre o seu negócio, tira as suas dúvidas e, se fizer sentido para os dois lados, envia a proposta.'],
  ['Vocês trabalham com agências?', 'Sim. Trabalhamos junto com agências, estúdios e times de produto. Podemos cuidar da marca, da direção de arte ou da interface e entregar os arquivos prontos para o time seguir. Também fazemos projetos em white label, quando a agência apresenta o trabalho com o nome dela.'],
  ['Vocês fazem as peças do dia a dia da marca?', 'Sim. Com a identidade pronta, criamos posts, stories, apresentações, cardápios, impressos, banners, embalagens e campanhas. Tudo seguindo o manual, para a marca continuar consistente.'],
];
