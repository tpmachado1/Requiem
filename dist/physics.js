const physicists = [
  {
    id: 'feynman', name: 'Richard Feynman', short: 'Feynman', years: '1918–1988',
    field: 'Mecânica quântica', tag: 'Quântica', symbol: 'ψ', icon: 'atom',
    pitch: 'Das trajetórias possíveis às interações entre luz e matéria.',
    intro: 'Feynman reformulou a mecânica quântica como uma soma de possibilidades. Seu trabalho em eletrodinâmica quântica rendeu o Nobel de Física de 1965, dividido com Julian Schwinger e Sin-Itiro Tomonaga.',
    topics: [
      ['Integrais de caminho', 'Cada trajetória possível contribui com uma amplitude complexa. Essas amplitudes se somam e podem se reforçar ou se cancelar.'],
      ['Diagramas de Feynman', 'Linhas e vértices organizam os termos de um cálculo de interação entre partículas. Na eletrodinâmica quântica, eles ajudam a representar interações entre elétrons e fótons.'],
      ['Eletrodinâmica quântica', 'A teoria descreve como a luz interage com partículas carregadas e permite calcular efeitos como o deslocamento de Lamb no hidrogênio.']
    ],
    equations: [
      ['Amplitude de propagação', 'K(b, a) = ∫ e<sup>iS[x]/ℏ</sup> 𝒟x', 'K é a amplitude de ir de a a b. S é a ação de cada trajetória x(t), ℏ é a constante de Planck reduzida e 𝒟x indica a soma sobre os caminhos.']
    ],
    example: ['Experimento da dupla fenda', 'Quando não se mede por qual fenda um elétron passa, as amplitudes associadas às duas fendas interferem. Muitos elétrons, enviados um de cada vez, formam um padrão de franjas no detector.'],
    reference: ['Nobel Prize · Richard Feynman', 'https://www.nobelprize.org/prizes/physics/1965/feynman/facts/'],
    credit: ['The Big T, Caltech (1959) · Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Richard_Feynman_1959_(cropped).png']
  },
  {
    id: 'rayleigh', name: 'Lord Rayleigh', short: 'Rayleigh', years: '1842–1919',
    field: 'Óptica e ondas', tag: 'Ondas', symbol: 'λ', icon: 'wave',
    pitch: 'O espalhamento da luz e a física por trás do céu azul.',
    intro: 'John William Strutt, o terceiro Barão Rayleigh, estudou a propagação de ondas e explicou por que a atmosfera espalha mais luz azul do que vermelha. Recebeu o Nobel de Física em 1904 por estudos da densidade dos gases e pela descoberta do argônio, isolado com William Ramsay.',
    topics: [
      ['Espalhamento da luz', 'Moléculas do ar, muito menores que os comprimentos de onda da luz visível, espalham com maior intensidade os comprimentos de onda mais curtos.'],
      ['Ondas de Rayleigh', 'Ondas mecânicas se propagam perto da superfície de um sólido. Em um terremoto, essas ondas podem mover o solo em trajetórias elípticas.'],
      ['Descoberta do argônio', 'Diferenças entre as densidades de amostras de nitrogênio levaram Rayleigh e Ramsay a identificar um gás até então desconhecido no ar.']
    ],
    equations: [
      ['Espalhamento de Rayleigh', 'I ∝ 1/λ<sup>4</sup>', 'I é a intensidade espalhada, e λ é o comprimento de onda. A relação vale no regime em que os espalhadores são muito menores que λ, com os demais fatores fixos.'],
      ['Critério de Rayleigh', 'θ ≈ 1,22 λ/D', 'θ é a separação angular mínima, em radianos, entre duas fontes segundo o critério de Rayleigh para uma abertura circular de diâmetro D.']
    ],
    example: ['Por que o pôr do sol é avermelhado?', 'Quando o Sol está perto do horizonte, sua luz percorre um trecho maior da atmosfera. Parte da luz azul é espalhada para fora do feixe direto, que chega aos olhos com mais tons de vermelho e laranja.'],
    reference: ['Nobel Prize · Lord Rayleigh', 'https://www.nobelprize.org/prizes/physics/1904/strutt/facts/'],
    credit: ['Retrato histórico · Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Lord_Rayleigh.jpg']
  },
  {
    id: 'newton', name: 'Isaac Newton', short: 'Newton', years: '1643–1727',
    field: 'Mecânica clássica', tag: 'Mecânica', symbol: 'F', icon: 'orbit',
    pitch: 'As mesmas leis explicam a queda de um corpo e a órbita da Lua.',
    intro: 'Newton reuniu três leis do movimento e a lei da gravitação universal nos Principia, publicados em 1687. A mesma teoria passou a explicar fenômenos na Terra e no céu.',
    topics: [
      ['Três leis do movimento', 'Um corpo mantém seu movimento na ausência de força resultante. Uma força resultante muda seu momento. Forças de ação e reação atuam em corpos diferentes e têm sentidos opostos.'],
      ['Gravitação universal', 'Dois corpos com massa se atraem. Para massas pontuais, a força é proporcional ao produto das massas e cai com o quadrado da distância entre elas.'],
      ['Óptica e prismas', 'Newton usou prismas para separar a luz branca em cores e mostrar que a luz colorida já selecionada mantém sua cor ao atravessar outro prisma.']
    ],
    equations: [
      ['Segunda lei de Newton', 'ΣF⃗ = m a⃗', 'Para massa constante, a força resultante ΣF⃗ é o produto da massa m pela aceleração a⃗. A aceleração aponta na direção da força resultante.'],
      ['Gravitação universal', 'F = G m₁m₂/r<sup>2</sup>', 'G é a constante gravitacional, m₁ e m₂ são as massas e r é a distância entre seus centros para corpos esféricos com simetria radial.']
    ],
    example: ['A Lua está sempre caindo', 'A gravidade acelera a Lua em direção à Terra. Como ela também possui velocidade lateral, segue uma trajetória orbital em vez de cair diretamente na superfície.'],
    reference: ['Cambridge Digital Library · Principia', 'https://cudl.lib.cam.ac.uk/view/PR-ADV-B-00039-00001/1'],
    credit: ['Godfrey Kneller · Hunterian Museum · Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Godfrey_Kneller_(1646-1723)_-_Sir_Isaac_Newton_(1642%E2%80%931727)_-_GLAHA_43742_-_Hunterian_Museum_and_Art_Gallery.jpg']
  },
  {
    id: 'maxwell', name: 'James Clerk Maxwell', short: 'Maxwell', years: '1831–1879',
    field: 'Eletromagnetismo', tag: 'Campos', symbol: '∇', icon: 'bolt',
    pitch: 'Eletricidade, magnetismo e luz em uma única teoria.',
    intro: 'Maxwell reuniu as leis da eletricidade e do magnetismo. A teoria previu ondas eletromagnéticas com velocidade compatível com a da luz, estabelecendo a ligação entre a óptica e o eletromagnetismo.',
    topics: [
      ['Campos elétricos e magnéticos', 'As equações relacionam os campos a cargas e correntes e mostram como variações desses campos se conectam.'],
      ['Luz como onda', 'No vácuo, os campos elétrico e magnético podem se propagar como uma onda. A luz visível e as ondas de rádio são exemplos.'],
      ['Teoria cinética dos gases', 'A distribuição de Maxwell descreve como as velocidades das partículas de um gás ideal em equilíbrio variam com a massa e a temperatura.']
    ],
    equations: [
      ['Leis de Gauss', '∇ · E⃗ = ρ/ε₀<br>∇ · B⃗ = 0', 'Cargas elétricas são fontes do campo elétrico. O fluxo magnético líquido por uma superfície fechada é zero.'],
      ['Faraday e Ampère–Maxwell', '∇ × E⃗ = −∂B⃗/∂t<br>∇ × B⃗ = μ₀J⃗ + μ₀ε₀ ∂E⃗/∂t', 'As equações relacionam o rotacional de E⃗ à variação de B⃗, e o de B⃗ à corrente e à variação de E⃗. A forma usa unidades do SI.'],
      ['Velocidade das ondas no vácuo', 'c = 1/√(μ₀ε₀)', 'μ₀ é a permeabilidade magnética do vácuo e ε₀ é a permissividade elétrica do vácuo.']
    ],
    example: ['Como uma antena transmite um sinal?', 'Uma corrente oscilante na antena produz campos elétricos e magnéticos variáveis. Parte dessa energia se propaga como uma onda eletromagnética, que pode induzir uma corrente em outra antena.'],
    reference: ['Royal Society · A Dynamical Theory of the Electromagnetic Field', 'https://doi.org/10.1098/rstl.1865.0008'],
    credit: ['Retrato histórico · Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:James_Clerk_Maxwell_big.jpg']
  },
  {
    id: 'tesla', name: 'Nikola Tesla', short: 'Tesla', years: '1856–1943',
    field: 'Corrente alternada', tag: 'Eletricidade', symbol: 'ω', icon: 'wave',
    pitch: 'Campos magnéticos girantes, motores e correntes de alta frequência.',
    intro: 'Tesla foi um inventor e engenheiro que desenvolveu motores de indução e sistemas polifásicos de corrente alternada. Em 1888, obteve patentes para motores que usavam correntes defasadas para produzir um campo magnético girante.',
    topics: [
      ['Corrente alternada polifásica', 'Correntes alternadas com fases diferentes alimentam bobinas em posições distintas. Juntas, elas podem criar um campo magnético que gira.'],
      ['Motor de indução', 'O campo que gira no estator induz correntes no rotor. A interação entre essas correntes e o campo produz o torque que faz o rotor girar.'],
      ['Bobina de Tesla', 'Dois circuitos acoplados podem operar em ressonância para produzir tensões elevadas e oscilações de alta frequência.']
    ],
    equations: [
      ['Velocidade síncrona', 'n<sub>s</sub> = 120 f/P', 'O campo magnético gira a nₛ rotações por minuto quando a alimentação tem frequência f em hertz e o motor tem P polos. Em operação como motor de indução, o rotor gira abaixo dessa velocidade.'],
      ['Ressonância de um circuito LC', 'f₀ = 1/(2π√(LC))', 'No modelo ideal de um circuito com indutância L e capacitância C, f₀ é a frequência natural de oscilação. A relação ajuda a entender a sintonia dos circuitos de uma bobina de Tesla.']
    ],
    example: ['Um motor de quatro polos', 'Ligado a uma rede de 60 Hz, um motor de quatro polos cria um campo magnético que gira a 1.800 rotações por minuto. O rotor gira um pouco mais devagar enquanto entrega torque.'],
    reference: ['Patente US381968A · Electro-magnetic motor', 'https://patents.google.com/patent/US381968A/en'],
    credit: ['Napoleon Sarony · Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Tesla_circa_1890.jpeg']
  },
  {
    id: 'faraday', name: 'Michael Faraday', short: 'Faraday', years: '1791–1867',
    field: 'Indução eletromagnética', tag: 'Indução', symbol: 'Φ', icon: 'bolt',
    pitch: 'Da mudança no fluxo magnético à geração de eletricidade.',
    intro: 'Faraday demonstrou a indução eletromagnética em 1831. Seus experimentos mostraram que uma mudança no fluxo magnético através de um circuito pode produzir uma tensão, princípio usado em geradores e transformadores.',
    topics: [
      ['Indução eletromagnética', 'Ao mudar a corrente em uma bobina, Faraday observou uma resposta momentânea em outra bobina ligada ao mesmo núcleo de ferro.'],
      ['Leis da eletrólise', 'Faraday relacionou a quantidade de matéria transformada em um eletrodo à carga elétrica que atravessa a solução.'],
      ['Efeito Faraday', 'Em certos materiais transparentes, um campo magnético na direção de propagação da luz pode girar seu plano de polarização.']
    ],
    equations: [
      ['Lei de Faraday–Lenz', 'ℰ = −N dΦ<sub>B</sub>/dt', 'ℰ é a força eletromotriz induzida, N é o número de espiras e Φᵦ é o fluxo magnético por espira, quando todas têm o mesmo fluxo. O sinal negativo indica que o efeito da corrente induzida se opõe à variação do fluxo.'],
      ['Massa depositada na eletrólise', 'm = MQ/(zF)', 'm é a massa depositada, M é a massa molar, Q é a carga que atravessa o circuito, z é o número de elétrons transferidos por íon e F é a constante de Faraday. A expressão assume que toda a carga contribui para a reação considerada.']
    ],
    example: ['Como um gerador produz tensão?', 'Ao girar uma bobina em um campo magnético, muda-se o ângulo entre ela e o campo. O fluxo magnético varia e induz uma tensão alternada na bobina.'],
    reference: ['Royal Institution · Anel de indução de Faraday', 'https://www.rigb.org/explore-science/explore/collection/michael-faradays-ring-coil-apparatus'],
    credit: ['Thomas Phillips · Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Faraday.jpg']
  }
];
