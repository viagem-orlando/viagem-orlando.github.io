/* =========================================================
   TODO o conteúdo da viagem fica aqui.
   Para mudar o roteiro durante a viagem, edite só este arquivo.
   Horários pesquisados em 05/12/2026 — sempre conferir no app oficial.
   ========================================================= */
window.TRIP = {
  start: '2026-12-10',
  end: '2026-12-23',
  departure: '2026-12-10T08:00:00-05:00', // usado na contagem regressiva

  cities: {
    orlando: { name: 'Orlando', lat: 28.42, lon: -81.50, avg: { max: 23, min: 12 } },
    tampa:   { name: 'Tampa',   lat: 28.04, lon: -82.42, avg: { max: 23, min: 13 } },
    miami:   { name: 'Miami',   lat: 25.78, lon: -80.19, avg: { max: 26, min: 18 } }
  },

  /* Pontos do mapa. day = dias em que o ponto aparece. */
  places: {
    fll:       { name: 'Aeroporto Fort Lauderdale (FLL)', lat: 26.0726, lon: -80.1527, days: ['10'], kind: 'voo' },
    celebration:{ name: 'Celebration', lat: 28.3186, lon: -81.5423, days: ['10','13','16','19','20','21'], kind: 'base' },
    ioa:       { name: 'Islands of Adventure', lat: 28.4711, lon: -81.4716, days: ['11'], kind: 'parque' },
    seaworld:  { name: 'SeaWorld Orlando', lat: 28.4114, lon: -81.4612, days: ['12'], kind: 'parque' },
    intloutlet:{ name: 'Orlando International Premium Outlets', lat: 28.4857, lon: -81.4320, days: ['13'], kind: 'compras' },
    mk:        { name: 'Magic Kingdom', lat: 28.4177, lon: -81.5812, days: ['14'], kind: 'parque' },
    epic:      { name: 'Epic Universe', lat: 28.4722, lon: -81.4457, days: ['15'], kind: 'parque' },
    vineland:  { name: 'Orlando Vineland Premium Outlets', lat: 28.3878, lon: -81.4908, days: ['16'], kind: 'compras' },
    usf:       { name: 'Universal Studios Florida', lat: 28.4752, lon: -81.4685, days: ['17'], kind: 'parque' },
    busch:     { name: 'Busch Gardens Tampa Bay', lat: 28.0372, lon: -82.4194, days: ['18'], kind: 'parque' },
    lummus:    { name: 'South Beach · Lummus Park · Ocean Drive', lat: 25.7810, lon: -80.1305, days: ['21'], kind: 'passeio' },
    southpointe:{ name: 'South Pointe Park', lat: 25.7656, lon: -80.1340, days: ['21'], kind: 'passeio' },
    brickell:  { name: 'Brickell City Centre', lat: 25.7670, lon: -80.1936, days: ['21','22'], kind: 'passeio' },
    bayfront:  { name: 'Bayfront Park · Bayside Marketplace', lat: 25.7787, lon: -80.1866, days: ['21','22'], kind: 'passeio' },
    wynwood:   { name: 'Wynwood Walls', lat: 25.8010, lon: -80.1994, days: ['22'], kind: 'passeio' },
    design:    { name: 'Miami Design District', lat: 25.8128, lon: -80.1925, days: ['22'], kind: 'passeio' },
    havana:    { name: 'Little Havana · Calle Ocho', lat: 25.7656, lon: -80.2195, days: ['22'], kind: 'passeio' }
  },

  days: [
    /* ---------------- 10 ---------------- */
    {
      id: '10', tagline: 'Cintos afivelados: a aventura começa no portão de desembarque.', routeTitle: 'Plano de voo', date: '2026-12-10', dow: 'Quinta-feira', city: 'orlando', theme: 'chegada',
      icon: '✈️', title: 'Chegada + Shopping', sub: 'Fort Lauderdale → Celebration',
      places: ['fll', 'celebration'],
      timeline: [
        { t: 'Manhã', icon: '🛬', text: 'Chegada em Fort Lauderdale (FLL), retirada do carro e ida para Celebration (~3h de estrada).' },
        { t: 'Almoço', icon: '🛒', text: 'Walmart, farmácia, hotel: guardar compras, check-in, banho e descanso.' },
        { t: 'Tarde', icon: '🛍️', text: 'Shopping, compra do celular/iPhone (Nike Clearance, se der tempo).' },
        { t: 'Noite', icon: '🌙', text: 'Celebration: food trucks / jantar leve e hotel.' }
      ],
      notes: ['Sem outlet neste dia — foco em chegar e se instalar com calma.'],
      food: {
        note: 'Dia leve: almoço prático entre compras e jantar tranquilo em Celebration.',
        list: [
          { name: 'Food trucks de Celebration', kind: 'Variado · casual', price: '$', where: 'Celebration' },
          { name: 'Celebration Town Tavern', kind: 'Americano / frutos do mar · casual', price: '$$', where: 'Celebration' },
          { name: 'Columbia Restaurant', kind: 'Espanhol / cubano · clássico', price: '$$', where: 'Celebration' }
        ]
      }
    },

    /* ---------------- 11 ---------------- */
    {
      id: '11', tagline: 'Varinhas em punho, dinossauros à solta e super-heróis nos telhados.', routeTitle: 'Feitiço anti-fila', date: '2026-12-11', dow: 'Sexta-feira', city: 'orlando', theme: 'ilhas',
      icon: '🦖', title: 'Islands of Adventure', sub: 'Harry Potter · Jurassic Park · Marvel',
      places: ['ioa'], park: true,
      hours: { open: '9h', close: '19h', arrive: '8h15 – 8h30', status: 'oficial' },
      route: [
        { area: 'Hogsmeade · Jurassic Park', when: 'Abertura → 12h30', items: [
          { n: 'Forbidden Journey', star: 1 },
          { n: 'Flight of the Hippogriff' },
          { n: 'Passear por Hogsmeade' },
          { n: "Hagrid's Magical Creatures", star: 2 },
          { n: 'Jurassic Park River Adventure', warn: 'Pode estar fechada para manutenção até 16/12 — conferir no app' },
          { n: 'VelociCoaster', opt: true },
          { n: 'Jurassic Park Discovery Center' }
        ]},
        { area: 'Marvel · Skull Island', when: 'Depois do almoço', items: [
          { n: 'Spider-Man', star: 1 },
          { n: 'Skull Island: Reign of Kong', star: 1 },
          { n: 'Hulk Coaster', opt: true }
        ]},
        { area: 'Fechamento', when: 'Fim de tarde → 19h', items: [
          { n: 'Seuss Landing e atrações familiares restantes' },
          { n: 'Repetir favoritas conforme a fila' },
          { n: 'Hogsmeade à noite, até perto do fechamento' }
        ]}
      ],
      tactics: [
        "Hagrid's costuma ter a maior fila do parque (60–120 min) e não aceita Express Pass. Se ao chegar ela estiver abaixo de 60 min, vale inverter a ordem e começar por ela.",
        'Single Rider encurta muito a espera em Forbidden Journey, Spider-Man, VelociCoaster e Hulk, para quem topar ir separado.',
        'Entre 12h e 15h as filas atingem o pico: é a melhor hora para almoçar e passear por Hogsmeade.',
        'Volte a Hogsmeade no fim do dia: as filas caem na última hora e o vilarejo iluminado é lindo.'
      ],
      priorities: ["Hagrid's, Forbidden Journey, Spider-Man, Kong e Jurassic Park", 'VelociCoaster e Hulk ficam livres para quem topar'],
      food: {
        note: 'Almoço por volta de 12h30–13h30 · quick service.',
        list: [
          { name: 'Three Broomsticks', kind: 'Britânico · experiência Harry Potter', price: '$$', where: 'Hogsmeade', best: 'Exceção especial' },
          { name: 'Thunder Falls Terrace', kind: 'Costela e frango · quick service', price: '$$', where: 'Jurassic Park' },
          { name: 'Circus McGurkus Cafe Stoo-pendous', kind: 'Pizza e frango · familiar', price: '$', where: 'Seuss Landing' },
          { name: 'Mythos Restaurant', kind: 'À la carte · o mais premiado do parque', price: '$$$', where: 'The Lost Continent' }
        ]
      },
      links: [
        { label: 'Horários oficiais Universal', url: 'https://www.universalorlando.com/web/pt/br/plan-your-visit/hours-information/park-hours' },
        { label: 'Filas ao vivo', url: 'https://queue-times.com/en-US/parks/64/queue_times' }
      ]
    },

    /* ---------------- 12 ---------------- */
    {
      id: '12', tagline: 'Um dia no fundo do mar — e uma noite de Natal brilhando sobre as ondas.', routeTitle: 'Rota pelas correntes', date: '2026-12-12', dow: 'Sábado', city: 'orlando', theme: 'mar',
      icon: '🐬', title: 'SeaWorld', sub: 'Animais · Shows · Christmas Celebration',
      places: ['seaworld'], park: true,
      hours: { open: '9h', close: '22h', arrive: '8h15 – 8h30', status: 'calendário', event: "Christmas Celebration ativo neste dia" },
      route: [
        { area: 'Primeiro bloco', when: 'Abertura', items: [
          { n: 'Mako', star: 1 },
          { n: 'Manta, se a fila estiver boa' }
        ]},
        { area: 'Animais', when: 'Manhã', items: [
          { n: 'Shark Encounter' },
          { n: 'Pinguins / Antarctica' },
          { n: 'Golfinhos' },
          { n: 'Orcas' },
          { n: 'Leões-marinhos e outras áreas' }
        ]},
        { area: 'Shows do dia', when: 'Conforme a grade do app', items: [
          { n: 'Show das orcas, golfinhos e leões-marinhos', star: 1 },
          { n: 'Programação natalina' }
        ]},
        { area: 'Tarde', when: 'Pós-almoço', items: [
          { n: 'Mais animais' },
          { n: 'Ice Breaker' },
          { n: 'Kraken / Pipeline, conforme disposição', opt: true }
        ]},
        { area: 'Noite — Christmas Celebration', when: 'Anoitecer → 22h', items: [
          { n: 'Iluminação natalina', star: 1 },
          { n: 'Holiday Reflections' },
          { n: 'Jantar dentro do parque' },
          { n: 'Ficar até o fim da programação' }
        ]}
      ],
      tactics: [
        'Mako primeiro: logo após a abertura a fila é mínima. Depois do almoço, ela costuma passar de 45 min.',
        'Ao entrar, abram o app do SeaWorld e montem o dia em torno dos horários dos shows. Os animais e as montanhas-russas encaixam nos intervalos.',
        'Cheguem 20–30 min antes dos shows das orcas e dos golfinhos para pegar bons lugares. Evitem as primeiras fileiras se não quiserem se molhar.',
        'O Quick Queue vale a pena só se o parque estiver muito cheio. Sábado de dezembro costuma ser movimentado.'
      ],
      priorities: ['Animais, shows e Christmas Celebration em primeiro lugar — as montanhas-russas encaixam ao redor disso'],
      notes: ['Horário dos shows a confirmar — encaixar conforme a programação oficial do dia.', 'Sem Disney Springs depois do SeaWorld.'],
      food: {
        note: 'Almoço por volta de 13h · quick service. Jantar dentro do parque por causa da programação noturna.',
        list: [
          { name: 'Voyager’s Smokehouse', kind: 'Churrasco americano · quick service', price: '$$', where: 'Perto do Mako' },
          { name: 'Seafire Grill', kind: 'Grill e bowls · quick service', price: '$$', where: 'Centro do parque' },
          { name: 'Sharks Underwater Grill', kind: 'À la carte com vista do aquário', price: '$$$', where: 'Shark Encounter', best: 'Jantar especial' },
          { name: 'Barracas natalinas', kind: 'Comidinhas de Natal do Christmas Celebration', price: '$', where: 'Pelo parque, à noite' }
        ]
      },
      links: [
        { label: 'SeaWorld Orlando', url: 'https://seaworld.com/orlando/' },
        { label: 'Christmas Celebration', url: 'https://seaworld.com/orlando/events/christmas-celebration/' },
        { label: 'Filas ao vivo', url: 'https://queue-times.com/en-US/parks/21/queue_times' }
      ]
    },

    /* ---------------- 13 ---------------- */
    {
      id: '13', tagline: 'Missão do dia: malas mais cheias, cartões mais leves.', routeTitle: 'Plano de ataque', date: '2026-12-13', dow: 'Domingo', city: 'orlando', theme: 'compras',
      icon: '🛍️', title: 'Compras', sub: 'International Premium Outlets',
      places: ['intloutlet'],
      hours: { open: '10h', close: '21h', arrive: 'Na abertura', status: 'referência', note: 'Domingo pode fechar mais cedo — conferir no site.' },
      timeline: [
        { t: 'Dia', icon: '📍', text: 'Dia de compras no International Premium Outlets.' },
        { t: 'Noite', icon: '🌙', text: 'Noite livre / descanso.' }
      ],
      tactics: [
        'Cadastrem-se no VIP Shopper Club do site da Simon antes de ir: o cupom digital de descontos extras se resgata no balcão de informações.',
        'Comecem pelas lojas mais disputadas (Nike, Adidas, Coach, Tommy) logo na abertura, quando provadores e caixas estão vazios.',
        'Façam pausas no carro para guardar sacolas.'
      ],
      food: {
        note: 'Praça de alimentação do outlet para não perder tempo.',
        list: [
          { name: 'Praça de alimentação do outlet', kind: 'Variado · rápido', price: '$', where: 'No outlet' },
          { name: 'Restaurantes da International Drive', kind: 'Várias redes casuais ao lado', price: '$$', where: 'I-Drive' }
        ]
      },
      links: [{ label: 'Site do outlet', url: 'https://www.premiumoutlets.com/outlet/orlando-international' }]
    },

    /* ---------------- 14 ---------------- */
    {
      id: '14', tagline: 'O dia de acreditar: do primeiro voo com Peter Pan aos fogos sobre o castelo.', routeTitle: 'Caminho encantado', date: '2026-12-14', dow: 'Segunda-feira', city: 'orlando', theme: 'castelo',
      icon: '🏰', title: 'Magic Kingdom', sub: 'Dia inteiro até os fogos',
      places: ['mk'], park: true,
      hours: { open: '8h', close: '23h', arrive: '45–60 min antes da abertura', status: 'reportado', event: 'Não é noite da Mickey’s Very Merry Christmas Party: parque aberto a todos até o fechamento' },
      route: [
        { area: 'Fantasyland · Liberty Square · Adventureland', when: 'Abertura → 11h30', items: [
          { n: "Peter Pan's Flight", star: 1 },
          { n: 'Many Adventures of Winnie the Pooh' },
          { n: "It's a Small World" },
          { n: 'Haunted Mansion' },
          { n: 'Pirates of the Caribbean' },
          { n: 'Jungle Cruise' }
        ]},
        { area: 'Frontierland', when: 'Início da tarde', items: [
          { n: 'Big Thunder Mountain' },
          { n: "Tiana's Bayou Adventure" }
        ]},
        { area: 'Tomorrowland', when: 'Tarde', items: [
          { n: "Buzz Lightyear's Space Ranger Spin" },
          { n: 'TRON Lightcycle / Run', star: 1 },
          { n: 'Space Mountain' }
        ]},
        { area: 'Ao longo do dia', when: 'Encaixar', items: [
          { n: 'Personagens e atrações familiares' },
          { n: 'Parada e shows' },
          { n: 'Repetir favoritas' }
        ]},
        { area: 'Noite no castelo', when: 'Jantar → fechamento', items: [
          { n: 'Jantar dentro do Magic Kingdom' },
          { n: 'Espetáculo de projeções e fogos no castelo', star: 1 },
          { n: 'Atrações noturnas até o fechamento' }
        ]}
      ],
      tactics: [
        'Peter Pan’s Flight logo na abertura: é a fila que mais cresce em Fantasyland. Depois sigam no sentido horário.',
        'TRON: verifiquem no app My Disney Experience se usa fila virtual (normalmente às 7h e às 13h) ou Lightning Lane Single Pass. Se for fila virtual, entrem às 7h em ponto.',
        'Lightning Lane Multi Pass: reservem Peter Pan, Big Thunder, Tiana e Space Mountain, e renovem a cada uso.',
        'Para os fogos, garantam lugar na Main Street 45 min antes. Logo depois deles, as filas de Tomorrowland caem bastante.'
      ],
      priorities: ['Peter Pan e TRON são as estrelas do dia', 'Ficar até o fechamento'],
      notes: ['Conferir no app o horário da parada e dos fogos do dia.', 'Sem jantar em Disney Springs neste dia.'],
      food: {
        note: 'Almoço 11h30–12h30 · quick service. Jantar dentro do parque, antes dos fogos.',
        list: [
          { name: 'Pecos Bill Tall Tale Inn and Cafe', kind: 'Tex-Mex · quick service', price: '$$', where: 'Frontierland' },
          { name: 'Columbia Harbour House', kind: 'Peixe e frango · quick service tranquilo', price: '$$', where: 'Liberty Square' },
          { name: 'Cosmic Ray’s Starlight Café', kind: 'Burger e frango · quick service', price: '$$', where: 'Tomorrowland' },
          { name: 'Be Our Guest Restaurant', kind: 'À la carte temático · reservar', price: '$$$', where: 'Fantasyland', best: 'Jantar especial' }
        ]
      },
      links: [
        { label: 'Calendário oficial Disney', url: 'https://disneyworld.disney.go.com/calendars/magic-kingdom/' },
        { label: 'Filas ao vivo', url: 'https://queue-times.com/en-US/parks/6/queue_times' }
      ]
    },

    /* ---------------- 15 ---------------- */
    {
      id: '15', tagline: 'Quatro mundos atrás de quatro portais. Qual vocês atravessam primeiro?', routeTitle: 'Rota interdimensional', date: '2026-12-15', dow: 'Terça-feira', city: 'orlando', theme: 'cosmos',
      icon: '🌌', title: 'Epic Universe', sub: 'Super Nintendo World · Dragões · Ministério',
      places: ['epic'], park: true,
      hours: { open: '10h', close: '20h', arrive: '30–45 min antes da abertura', status: 'oficial' },
      route: [
        { area: 'Super Nintendo World', when: 'Abertura', items: [
          { n: "Mario Kart: Bowser's Challenge", star: 1 },
          { n: "Yoshi's Adventure" },
          { n: 'Mine-Cart Madness' },
          { n: 'Explorar a área temática' }
        ]},
        { area: 'Dark Universe', when: 'Fim da manhã', items: [
          { n: 'Monsters Unchained' },
          { n: 'Curse of the Werewolf' }
        ]},
        { area: 'How to Train Your Dragon', when: 'Início da tarde', items: [
          { n: "Hiccup's Wing Gliders" },
          { n: 'Fyre Drill' },
          { n: 'The Untrainable Dragon' }
        ]},
        { area: 'Ministry of Magic', when: 'Tarde', items: [
          { n: 'Battle at the Ministry', star: 1 },
          { n: 'Explorar a área' }
        ]},
        { area: 'Fechamento', when: 'Noite → 20h', items: [
          { n: 'Stardust Racers' },
          { n: 'Repetir favoritas' },
          { n: 'Explorar as áreas temáticas à noite' }
        ]}
      ],
      tactics: [
        'Super Nintendo World lota rápido: entrem pelo portal assim que o parque abrir. Mine-Cart Madness tem a fila mais longa da área.',
        'Battle at the Ministry costuma ter fila menor na última hora. Se pela manhã passar de 90 min, deixem para depois das 18h.',
        'Mario Kart, Monsters Unchained e Stardust Racers costumam ter Single Rider.',
        'Baixem o app da Universal: algumas áreas usam fila virtual (Virtual Line) em dias cheios.'
      ],
      priorities: ['Aproveitar bem as áreas temáticas, não só as atrações radicais'],
      food: {
        note: 'Almoço por volta de 13h · quick service.',
        list: [
          { name: 'Toadstool Cafe', kind: 'Temático Nintendo · quick service', price: '$$', where: 'Super Nintendo World' },
          { name: 'Mead Hall', kind: 'Viking · quick service', price: '$$', where: 'Isle of Berk' },
          { name: 'Das Stakehaus', kind: 'Temático monstros · quick service', price: '$$', where: 'Dark Universe' },
          { name: 'Café L’air de la Sirène', kind: 'Francês / frutos do mar · quick service', price: '$$', where: 'Ministry of Magic' }
        ]
      },
      links: [
        { label: 'Horários oficiais Universal', url: 'https://www.universalorlando.com/web/pt/br/plan-your-visit/hours-information/park-hours' },
        { label: 'Filas ao vivo', url: 'https://queue-times.com/en-US/parks' }
      ]
    },

    /* ---------------- 16 ---------------- */
    {
      id: '16', tagline: 'Segunda rodada de vitrines — agora com olho de especialista.', routeTitle: 'Plano de ataque', date: '2026-12-16', dow: 'Quarta-feira', city: 'orlando', theme: 'compras2',
      icon: '🛍️', title: 'Compras', sub: 'Vineland Premium Outlets',
      places: ['vineland'],
      hours: { open: '10h', close: '21h', arrive: 'Na abertura', status: 'referência' },
      timeline: [
        { t: 'Dia', icon: '📍', text: 'Dia de compras no Vineland Premium Outlets.' },
        { t: 'Noite', icon: '🌙', text: 'Noite livre.' }
      ],
      tactics: [
        'O Vineland tem marcas de luxo e é menor que o International. Dá para percorrer tudo com calma.',
        'Reaproveitem o cupom VIP Shopper Club da Simon.',
        'Disney Springs fica a 10 min: boa opção para a noite livre.'
      ],
      food: {
        note: 'Almoço rápido no outlet. Noite livre: Disney Springs está liberada neste dia.',
        list: [
          { name: 'Praça de alimentação do outlet', kind: 'Variado · rápido', price: '$', where: 'No outlet' },
          { name: 'Disney Springs', kind: 'Dezenas de restaurantes · passeio noturno', price: '$$', where: 'Lake Buena Vista (10 min)', best: 'Noite livre' }
        ]
      },
      links: [{ label: 'Site do outlet', url: 'https://www.premiumoutlets.com/outlet/orlando-vineland' }]
    },

    /* ---------------- 17 ---------------- */
    {
      id: '17', tagline: 'Luz, câmera, ação: hoje vocês são o elenco principal.', routeTitle: 'Roteiro de filmagem', date: '2026-12-17', dow: 'Quinta-feira', city: 'orlando', theme: 'cinema',
      icon: '🎬', title: 'Universal Studios Florida', sub: 'Diagon Alley · New York · World Expo',
      places: ['usf'], park: true,
      hours: { open: '10h', close: '19h', arrive: '30–45 min antes da abertura', status: 'oficial' },
      route: [
        { area: 'Diagon Alley', when: 'Abertura', items: [
          { n: 'Escape from Gringotts', star: 1 },
          { n: 'Explorar Diagon Alley' },
          { n: 'Hogwarts Express', note: 'se o ingresso for Park-to-Park' }
        ]},
        { area: 'New York', when: 'Manhã', items: [
          { n: 'Revenge of the Mummy' },
          { n: 'Transformers: The Ride-3D' }
        ]},
        { area: 'World Expo', when: 'Fim da manhã', items: [
          { n: 'MEN IN BLACK: Alien Attack' },
          { n: 'The Simpsons Ride' }
        ]},
        { area: 'Outras atrações', when: 'Tarde', items: [
          { n: 'E.T. Adventure' },
          { n: 'Despicable Me Minion Mayhem' },
          { n: 'Villain-Con Minion Blast' }
        ]},
        { area: 'Shows', when: 'Conforme a grade', items: [
          { n: 'The Bourne Stuntacular', star: 1 },
          { n: 'Outros shows disponíveis no dia' }
        ]},
        { area: 'Noite', when: 'Até 19h', items: [
          { n: 'Repetir Gringotts / Mummy conforme a fila' },
          { n: 'Diagon Alley à noite' },
          { n: 'Atrações restantes' }
        ]}
      ],
      tactics: [
        'Gringotts primeiro: a fila dobra em menos de uma hora depois da abertura.',
        'Gringotts, Mummy, Transformers e MIB têm Single Rider, ótimo para repetir à noite.',
        'O Bourne Stuntacular é indoor e serve de refúgio se chover. Vejam a grade do dia no app.',
        'Fechamento às 19h: comecem a repetir as favoritas por volta das 17h30.'
      ],
      priorities: ['Harry Potter, simuladores, atrações indoor e shows'],
      food: {
        note: 'Almoço por volta de 13h · quick service.',
        list: [
          { name: 'Leaky Cauldron', kind: 'Britânico · experiência Harry Potter', price: '$$', where: 'Diagon Alley' },
          { name: 'Fast Food Boulevard', kind: 'Krusty Burger e cia. · quick service', price: '$', where: 'Springfield' },
          { name: 'Louie’s Italian Restaurant', kind: 'Pizza e massas · quick service', price: '$', where: 'New York' }
        ]
      },
      links: [
        { label: 'Horários oficiais Universal', url: 'https://www.universalorlando.com/web/pt/br/plan-your-visit/hours-information/park-hours' },
        { label: 'Filas ao vivo', url: 'https://queue-times.com/en-US/parks/65/queue_times' }
      ]
    },

    /* ---------------- 18 ---------------- */
    {
      id: '18', tagline: 'Girafas na janela, montanhas-russas no horizonte e luzes de Natal na savana.', routeTitle: 'Trilha do safári', date: '2026-12-18', dow: 'Sexta-feira', city: 'tampa', theme: 'savana',
      icon: '🦒', title: 'Busch Gardens + Safari', sub: 'Serengeti Safari · Christmas Town',
      places: ['busch'], park: true,
      hours: { open: '10h', close: '21h', arrive: '9h15 – 9h30', status: 'calendário', event: 'Christmas Town: datas selecionadas de 13/11 a 04/01 — confirmar 18/12', note: 'Fica em Tampa, a cerca de 1h15 de carro de Celebration: sair até 8h.' },
      route: [
        { area: 'Manhã', when: 'Abertura', items: [
          { n: 'Cheetah Hunt', star: 1 },
          { n: 'Serengeti Express' },
          { n: 'Área do Serengeti / animais' },
          { n: 'Montu' }
        ]},
        { area: 'Serengeti Safari', when: 'Horário reservado', items: [
          { n: 'Serengeti Safari', star: 2 },
          { n: 'Reservar horário específico' },
          { n: 'Confirmar vaga acessível para cadeira de rodas' }
        ]},
        { area: 'Tarde', when: 'Pós-almoço', items: [
          { n: 'Iron Gwazi' },
          { n: "Cobra's Curse" },
          { n: 'SheiKra', opt: true },
          { n: 'Animais e shows' }
        ]},
        { area: 'Noite — Christmas Town', when: 'Anoitecer → 21h', items: [
          { n: 'Iluminação e entretenimento natalino', note: 'se confirmado para 18/12' },
          { n: 'Jantar dentro do parque' }
        ]}
      ],
      tactics: [
        'Reservem o Serengeti Safari online com antecedência: as vagas esgotam e o horário é fixo. Peçam a vaga acessível na reserva.',
        'Cheetah Hunt logo na abertura. Montu e Iron Gwazi têm filas menores no fim da tarde.',
        'Sexta de dezembro tende a encher mais à noite por causa do Christmas Town: aproveitem as montanhas-russas até as 17h.'
      ],
      priorities: ['Safari, Serengeti Express, animais, shows e Christmas Town — não é só dia de montanha-russa'],
      notes: ['Reservar o Serengeti Safari e confirmar a vaga para cadeira de rodas.'],
      food: {
        note: 'Almoço 13h–14h · quick service, dentro do parque. Jantar dentro do parque se ficarem para o Christmas Town.',
        list: [
          { name: 'Zambia Smokehouse', kind: 'Churrasco · quick service', price: '$$', where: 'Stanleyville' },
          { name: 'Dragon Fire Grill & Market', kind: 'Variado · quick service', price: '$$', where: 'Pantopia' },
          { name: 'Springs Taproom', kind: 'Pizza e lanches · quick service', price: '$$', where: 'Perto da Iron Gwazi' }
        ]
      },
      links: [
        { label: 'Busch Gardens Tampa', url: 'https://buschgardens.com/tampa/' },
        { label: 'Christmas Town', url: 'https://buschgardens.com/tampa/events/christmas-town/' },
        { label: 'Filas ao vivo', url: 'https://queue-times.com/en-US/parks/24/queue_times' }
      ]
    },

    /* ---------------- 19 ---------------- */
    {
      id: '19', tagline: 'A carta coringa está na mesa. Vocês decidem a jogada.', routeTitle: 'A jogada', date: '2026-12-19', dow: 'Sábado', city: 'orlando', theme: 'coringa',
      icon: '🃏', title: 'Dia coringa', sub: 'A definir durante a viagem',
      places: ['celebration'],
      timeline: [
        { t: 'Dia', icon: '🃏', text: 'Programação definida durante a viagem, conforme o que ainda faltar.' }
      ],
      tactics: [
        'Ideias: repetir um parque favorito, voltar a algum outlet, Disney Springs, ICON Park, ou um dia de piscina no hotel.',
        'Sábado perto do Natal: os parques ficam bem cheios. Se forem a um parque, cheguem antes da abertura.'
      ],
      food: { note: 'Conforme o plano escolhido.', list: [] }
    },

    /* ---------------- 20 ---------------- */
    {
      id: '20', tagline: 'Último embaralhar: compras finais, malas e um jantar sem pressa.', routeTitle: 'A jogada', date: '2026-12-20', dow: 'Domingo', city: 'orlando', theme: 'coringa2',
      icon: '🧳', title: 'Coringa + malas', sub: 'Últimos ajustes',
      places: ['celebration'],
      timeline: [
        { t: 'Manhã', icon: '🌤️', text: 'Livre.' },
        { t: 'Tarde', icon: '🧳', text: 'Últimas compras/passeio e organização das malas.' },
        { t: 'Noite', icon: '🌙', text: 'Jantar tranquilo e descanso.' }
      ],
      tactics: ['Pesem as malas antes de fechar: o limite costuma ser 23 kg por mala despachada.'],
      food: { note: 'Jantar tranquilo, perto do hotel.', list: [
        { name: 'Celebration Town Tavern', kind: 'Americano / frutos do mar · casual', price: '$$', where: 'Celebration' },
        { name: 'Columbia Restaurant', kind: 'Espanhol / cubano · clássico', price: '$$', where: 'Celebration' }
      ] }
    },

    /* ---------------- 21 ---------------- */
    {
      id: '21', tagline: 'Adeus parques, olá Art Déco: a estrada termina na areia de South Beach.', routeTitle: 'Rota Art Déco', date: '2026-12-21', dow: 'Segunda-feira', city: 'miami', theme: 'estrada',
      icon: '🚗', title: 'Orlando → Miami', sub: 'Estrada, South Beach e Brickell',
      places: ['celebration', 'lummus', 'southpointe', 'brickell', 'bayfront'],
      timeline: [
        { t: '07h00 → 07h30', icon: '🚗', title: 'Saída de Orlando', text: 'Café da manhã rápido, check-out, conferência das malas e viagem de carro até Miami (~3h30).' },
        { t: '~ 12h00', icon: '📍', title: 'Chegada em Miami', text: 'O check-in do hotel ainda não deve estar disponível — o passeio começa direto, sem passar pelo hotel primeiro.' },
        { t: '12h00 → 16h00', icon: '🌊', title: 'South Beach + Ocean Drive', text: 'South Beach, Lummus Park, Ocean Drive e a arquitetura Art Déco — praia, caminhada e fotos, com calma.', tags: ['Lummus Park', 'Ocean Drive', 'Art Déco', 'Praia'], check: true },
        { t: '13h00 → 14h00', icon: '🍴', title: 'Almoço em South Beach', text: 'Escolher na hora conforme fome, orçamento e disposição (veja abaixo).', food: 'sb' },
        { t: '16h00 → 17h00', icon: '🌴', title: 'South Pointe Park', text: 'Pier, vista para o mar, skyline, porto e cruzeiros — mais fotos e um respiro à beira-mar.', check: true },
        { t: '17h00 → 18h00', icon: '🛏️', title: 'Hotel', text: 'Check-in, banho e um descanso curto antes de sair para o jantar.' },
        { t: '18h30 → 20h30', icon: '🏙️', title: 'Brickell + Downtown', text: 'A Miami moderna: Brickell City Centre, Bayfront Park, Downtown e Bayside Marketplace — a região da Biscayne Bay.', check: true },
        { t: '20h00 → 21h00', icon: '🍴', title: 'Jantar em Brickell', text: 'Escolher na hora conforme fome, orçamento e disposição.', food: 'brickell' },
        { t: '21h00 → 22h00', icon: '🛏️', title: 'Retorno ao hotel', text: 'Descanso para o segundo dia, que começa cedo.' }
      ],
      food: { groups: ['sb', 'brickell'] }
    },

    /* ---------------- 22 ---------------- */
    {
      id: '22', tagline: 'Murais gigantes, cafezinho na ventanita e dominó na Calle Ocho.', routeTitle: 'Rota da arte', date: '2026-12-22', dow: 'Terça-feira', city: 'miami', theme: 'wynwood',
      icon: '🎨', title: 'Wynwood & Little Havana', sub: 'Arte urbana, design e cultura cubana',
      places: ['wynwood', 'design', 'havana', 'brickell', 'bayfront'],
      intro: 'O principal dia cultural em Miami — sem museus. A ordem dos bairros evita deslocamentos: Wynwood → Design District → Little Havana → Brickell/Downtown.',
      timeline: [
        { t: '08h30 → 09h30', icon: '☕', title: 'Café da manhã', text: 'No próprio hotel, para começar o passeio cedo.' },
        { t: '10h00 → 12h00', icon: '🎨', title: 'Wynwood', text: 'Murais, arte urbana, caminhada e fotos pela região.', tags: ['10h15 · chegada', '10h30 · Wynwood Walls', '~11h30 · fim da visita', '11h30–12h · caminhada e fotos'], warn: 'Wynwood Walls abre atualmente às 10h30 — horário sujeito a confirmação mais próximo da viagem.', check: true },
        { t: '12h00 → 13h00', icon: '✨', title: 'Miami Design District', text: 'Arquitetura, instalações de arte e espaços ao ar livre — Palm Court e Paradise Plaza. Passeio visual, sem foco em compras.', check: true },
        { t: '13h00 → 13h30', icon: '🚗', title: 'Deslocamento', text: 'Design District → Little Havana.' },
        { t: '13h30 → 15h00', icon: '🍴', title: 'Almoço em Little Havana', text: 'Escolher na hora conforme fome, orçamento e disposição.', food: 'havana' },
        { t: '15h00 → 16h30', icon: '🎶', title: 'Passeio pelo bairro', text: 'Calle Ocho, Domino Park, Cuban Memorial, ventanitas, cafés e lojas — um passeio livre para sentir a cultura cubana.', check: true },
        { t: '16h30 → 18h30', icon: '🏙️', title: 'Brickell / Downtown', text: 'Bloco flexível: se a região já tiver sido bem conhecida no dia 21, encurtar e seguir para um passeio mais tranquilo — sem obrigação de repetir atrações.' },
        { t: '18h30 → 20h00', icon: '🌅', title: 'Final do dia — livre', text: 'Voltar para Miami Beach, aproveitar Ocean Drive à noite, ficar em Brickell, jantar mais cedo ou voltar direto ao hotel. Decidir conforme o cansaço do grupo.' },
        { t: '20h00', icon: '🍴', title: 'Jantar', text: 'Mesmas opções do dia anterior — escolher conforme localização, fome, orçamento e disposição.', food: 'brickell' },
        { t: 'Após o jantar', icon: '🧳', title: 'Hotel · organizar as malas', text: 'Conferir documentos, separar os itens do voo e dormir cedo — o voo de volta é na manhã seguinte.' }
      ],
      food: { groups: ['havana', 'brickell'] },
      links: [{ label: 'Wynwood Walls', url: 'https://thewynwoodwalls.com/' }]
    },

    /* ---------------- 23 ---------------- */
    {
      id: '23', tagline: 'As malas voltam cheias. O coração, mais ainda.', routeTitle: 'Contagem para a decolagem', date: '2026-12-23', dow: 'Quarta-feira', city: 'miami', theme: 'retorno',
      icon: '🛫', title: 'Retorno', sub: 'Voo pela manhã',
      places: [],
      intro: 'Malas prontas na noite anterior — hoje é só seguir para o aeroporto, sem passeios.',
      steps: ['Acordar cedo', 'Café ou lanche rápido', 'Check-out do hotel', 'Seguir para o aeroporto', 'Devolução do carro alugado', 'Voo de volta'],
      outro: 'Obrigado por viajar com a gente — até a próxima, Miami.'
    }
  ],

  /* Restaurantes de Miami (do roteiro), agrupados por região */
  foodGroups: {
    sb: { title: 'South Beach — Almoço', list: [
      { name: 'La Sandwicherie', kind: 'Sanduíches · rápido, casual e econômico', price: '$', note: 'Boa opção para não perder tempo do passeio.' },
      { name: 'Burgermeister', kind: 'Hambúrguer · ambiente casual', price: '$$', usd: 'US$20–30' },
      { name: 'GoGo Fresh SoBe', kind: 'Opção casual e mais leve', price: '$', usd: 'US$10–20' }
    ]},
    brickell: { title: 'Brickell — Jantar', list: [
      { name: 'CRAFT Brickell', kind: 'Pizza · ambiente casual', price: '$$', usd: 'US$20–30', best: 'Melhor custo-benefício' },
      { name: 'Coyo Taco', kind: 'Tacos / mexicana · rápido e econômico', price: '$' },
      { name: 'Crazy About You', kind: 'Ambiente especial, vista agradável', price: '$$$', usd: 'US$30–80' }
    ]},
    havana: { title: 'Little Havana — Almoço', list: [
      { name: 'El Rey de las Fritas', kind: 'Cubana · casual e tradicional', price: '$', usd: 'US$10–20', best: 'Melhor custo-benefício' },
      { name: 'Versailles Restaurant', kind: 'Cubano clássico, muito conhecido', price: '$', usd: 'US$10–20' },
      { name: "Old's Havana", kind: 'Cubano, charmoso e intimista', price: '$$', usd: 'US$20–60' }
    ]}
  },

  guide: {
    food: {
      rule: 'Lanchinhos ao longo do dia e uma refeição principal dentro do parque, priorizando quick service.',
      exceptions: [
        ['Islands', 'Three Broomsticks pela experiência de Harry Potter'],
        ['Magic Kingdom', 'jantar dentro do parque'],
        ['SeaWorld', 'jantar dentro do parque, por causa da programação noturna'],
        ['Busch Gardens', 'jantar dentro do parque se ficarmos para o Christmas Town'],
        ['Universal / Epic', 'quick service']
      ],
      note: 'Sem Disney Springs depois do Magic Kingdom ou do SeaWorld.'
    },
    access: [
      'Acessibilidade das atrações considerada em cada dia',
      'Acesso e transferência avaliados quando necessário',
      'Vaga para cadeira de rodas confirmada no Serengeti Safari',
      'O grupo permanece unido até o ponto permitido de embarque'
    ],
    queues: [
      ['Chegar antes da abertura', 'As duas primeiras horas rendem metade das atrações do dia. Por isso o roteiro coloca as estrelas logo cedo.'],
      ['Single Rider', 'Fila separada para quem aceita ir em assentos avulsos. Corta a espera pela metade ou mais nas atrações Universal.'],
      ['Express Pass (Universal)', 'Pago à parte. Pula a fila normal uma vez por atração. Não vale em Hagrid’s nem em algumas atrações do Epic.'],
      ['Lightning Lane (Disney)', 'Multi Pass para várias atrações com horário marcado; Single Pass para as mais disputadas, como TRON.'],
      ['Quick Queue (SeaWorld/Busch)', 'Versão do fura-fila nos parques SeaWorld e Busch Gardens. Vale em dias muito cheios.'],
      ['Acesso para cadeira de rodas', 'Disney (DAS) e Universal (IAC) têm programas de acessibilidade com retorno marcado. Vale perguntar no Guest Services ao chegar.']
    ],
    apps: [
      ['My Disney Experience', 'Ingressos, filas, Lightning Lane e mapa do Magic Kingdom'],
      ['Universal Orlando Resort', 'Filas ao vivo, Virtual Line, shows e mapas'],
      ['SeaWorld & Busch Gardens', 'Grade de shows, mapas e Quick Queue'],
      ['Google Maps / Waze', 'Trânsito em tempo real na I-4 e na Florida Turnpike']
    ],
    christmas: [
      ['SeaWorld Christmas Celebration', 'Datas selecionadas de nov a jan · ativo em 12/12', 'Incluso no ingresso'],
      ['Busch Gardens Christmas Town', 'Datas selecionadas de 13/11 a 04/01 · confirmar 18/12', 'Incluso no ingresso'],
      ['Mickey’s Very Merry Christmas Party', 'Noites de dezembro: 1, 3, 4, 6, 8, 10, 11, 13, 15, 17, 18, 20 e 22', '14/12 NÃO é noite de festa']
    ],
    todo: [
      'Conferir horário oficial do Islands of Adventure (11/12)',
      'Verificar se Jurassic Park River Adventure reabriu (fechada até 16/12)',
      'Ver a grade de shows do SeaWorld no app (12/12)',
      'Planejar TRON: fila virtual ou Lightning Lane (14/12)',
      'Conferir horário dos fogos do Magic Kingdom (14/12)',
      'Reservar Serengeti Safari com vaga acessível (18/12)',
      'Confirmar Christmas Town em 18/12',
      'Cadastro no VIP Shopper Club da Simon (outlets)',
      'Confirmar horário do Wynwood Walls (22/12)',
      'Separar documentos e itens do voo (22/12 à noite)'
    ]
  }
};
