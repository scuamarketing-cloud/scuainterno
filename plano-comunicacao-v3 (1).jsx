import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const personas = [
  {
    id: "carlos",
    nome: "Carlos Eduardo",
    cargo: "CFO — Diretor Financeiro",
    papel: "Decisor Final",
    cor: "#B45309",
    corBg: "#FFFBF5",
    corBorder: "#FDE68A",
    sigla: "CFO",
    resumo: "Decide com dados. Quer saber quanto custa o problema, não como a solução funciona.",

    tom: "Direto, executivo, orientado a números. Sem jargão técnico. Fale a língua do resultado: ROI, custo evitado, previsibilidade orçamentária. Ele não tem tempo para rodeios — se você não chegou ao número em 2 frases, perdeu a atenção.",
    desejavel: [
      "Dados financeiros e estimativas de impacto (ex: custo médio de um processo trabalhista)",
      "Linguagem de risco e mitigação — 'passivo evitado', 'exposição reduzida'",
      "Comparação custo do problema vs. investimento na solução",
      "Relatórios como prova de controle e rastreabilidade",
      "Referências à CLT e LGPD sem entrar em juridiquês",
    ],
    indesejavel: [
      "Excesso de detalhes técnicos de TI ou de implementação",
      "Argumentos centrados em 'facilitar a vida do RH'",
      "Promessas vagas sem números que as sustentem",
      "Linguagem motivacional ou emocional excessiva",
    ],
    valoriza: [
      "Previsibilidade e controle orçamentário",
      "Segurança jurídica comprovável",
      "ROI claro e mensurável no curto prazo",
      "Solução que não sobrecarrega equipes enxutas",
    ],
    deixarDeLado: [
      "Argumentos sobre experiência do colaborador",
      "Benefícios de longo prazo sem âncora no curto prazo",
      "Detalhes da implementação técnica",
    ],
    comoConvencer: "Carlos decide com a cabeça, não com o coração. Mostre o custo do problema antes de apresentar a solução. A pergunta que ele faz internamente é: 'Quanto eu perco se não resolver isso?' Responda com dados, depois posicione o Scua Logon como a resposta mais econômica e segura. Cases com ROI demonstrado e simulações de passivo trabalhista evitado são seus gatilhos mais fortes.",
    doresChave: [
      "Passivo trabalhista silencioso: processos que surgem sem aviso e drenam capital de giro porque não há registro formal de jornada",
      "Custo real das horas extras: colaboradores ultrapassando o horário sem aprovação prévia, gerando despesas que não estavam no orçamento e que o financeiro só descobre no fechamento do mês",
      "Exposição jurídica por não conformidade com CLT e LGPD: sem um sistema que comprove jornada real, a empresa não tem como se defender em auditoria ou processo trabalhista — e as multas podem ser altíssimas",
    ],
    objections: [
      { obj: "Já temos um sistema de ponto.", resp: "O Scua Logon não substitui — ele garante que o dado do ponto seja confiável e auditável. A maioria das empresas tem ponto, mas não tem como provar a jornada real em caso de processo." },
      { obj: "É mais um custo para justificar.", resp: "Um processo trabalhista custa em média R$ 12.000 entre acordo e honorários. O Scua se paga evitando um único caso. Posso mostrar a simulação?" },
      { obj: "A implementação vai sobrecarregar o RH e TI.", resp: "A implementação é conduzida pela nossa equipe. O RH recebe o sistema funcionando, sem precisar configurar nada do zero." },
    ],

    pilarConteudo: "Risco financeiro e segurança jurídica",
    angulos: [
      "Quanto custa para uma empresa de médio porte não controlar horas extras? (post com dado/estatística)",
      "Os passivos trabalhistas mais comuns em fintechs — e como evitar antes que apareçam",
      "CLT + LGPD: o que o CFO precisa saber sobre jornada e conformidade",
      "Por que horas extras sem aprovação são um risco silencioso no balanço",
      "O que o sistema de ponto não te conta — e o que o financeiro precisa saber",
    ],
    blogIdeia: {
      titulo: "O custo invisível da falta de controle de jornada para empresas de médio porte",
      descricao: "Artigo denso orientado a SEO com dados reais sobre passivos trabalhistas, custo médio de horas extras não controladas e o que a CLT exige em termos de rastreabilidade.",
      palavrasChave: ["controle de jornada", "passivo trabalhista", "horas extras indevidas", "conformidade CLT", "gestão de jornada empresas médio porte"],
      estrutura: "Intro com dado de impacto → por que a maioria das empresas não percebe → o que acontece quando vira processo → como o controle automatizado muda esse cenário → CTA para demo",
    },
    linkedinFormato: "Texto longo com dado de abertura impactante. Ex: 'Um processo trabalhista custa, em média, R$ 12.000. Agora multiplique pelo número de colaboradores sem controle de jornada formalizado...'",
    reelIdea: "Mateus apresentando: 'O erro que CFOs de fintechs cometem sem saber' — direto ao ponto, sem jargão, CTA para o blog ou para conversar",

    abordagemInicial: "Abrir identificando a dor financeira de forma específica, não genérica. Exemplo: 'Oi Carlos, trabalhamos com CFOs de fintechs que só descobriram que estavam acumulando passivo trabalhista quando o processo chegou — sem nenhum registro de jornada para se defender. Você tem 15 min para ver como estamos evitando isso?'",
    perguntasQualificacao: [
      "Hoje vocês têm visibilidade sobre quais colaboradores estão gerando horas extras mensalmente — ou só descobrem no fechamento?",
      "Como funciona a aprovação de horas extras hoje — existe um fluxo formal ou é informal?",
      "Já tiveram algum questionamento trabalhista relacionado a jornada ou registro de ponto?",
    ],
    momentoIdeal: "Quando o lead menciona aumento de headcount, reestruturação, auditoria ou qualquer menção a risco jurídico trabalhista.",

    copies: [
      {
        canal: "LinkedIn — Post Orgânico",
        texto: "Um processo trabalhista custa, em média, R$ 12.000 — sem contar honorários e tempo da equipe.\n\nAgora imagine que você tem 180 colaboradores e nenhum controle formal sobre quem está fazendo hora extra, quando e por quê.\n\nEssa é a realidade de boa parte das fintechs brasileiras.\n\nO passivo não aparece no balanço até o dia que aparece no tribunal.\n\nControle de jornada não é custo. É proteção de capital.",
      },
      {
        canal: "LinkedIn Ads — Anúncio",
        texto: "Headline: Sua empresa sabe exatamente quanto está gastando com horas extras?\n\nDescrição: A maioria das fintechs descobre tarde — quando o custo já está no balanço ou o processo já chegou. O Scua Logon automatiza o controle de jornada e bloqueia horas extras não aprovadas antes que virem passivo.\n\nCTA: Ver como funciona →",
      },
      {
        canal: "Instagram do CEO — @mateushortaa",
        texto: "Roteiro/ideia de vídeo:\n\n[Gancho] 'A maioria das fintechs que conheço tem sistema de ponto. Mas não tem controle de jornada.'\n\n[Desenvolvimento] Explicar a diferença: ponto registra entrada e saída. Controle de jornada é o que acontece no meio — quem ficou além do horário, se havia aprovação, se existe registro.\n\n[Ponto central] Sem isso, o passivo cresce em silêncio. E o CFO só descobre quando o processo chega.\n\n[CTA] 'Se você é CFO ou trabalha com financeiro em fintech, vale a pena entender esse risco.' (link na bio)",
      },
      {
        canal: "E-mail — Cold Outreach SDR",
        texto: "Assunto: Quanto custa para vocês não ter controle de jornada?\n\nOlá, Carlos.\n\nCFOs do setor financeiro que conversei relatam um padrão recorrente: horas extras acumulando sem aprovação formal + RH sem tempo para acompanhar = passivo trabalhista crescendo em silêncio.\n\nO Scua Logon automatiza o controle de jornada e gera evidências auditáveis antes que o problema apareça.\n\nPosso mostrar como funciona em 20 minutos?",
      },
      {
        canal: "WhatsApp — Primeiro Contato SDR",
        texto: "Oi Carlos, tudo bem? Trabalhamos com CFOs de fintechs que estavam acumulando passivo trabalhista sem perceber — sem registro de jornada para se defender quando precisaram. Automatizamos esse controle e bloqueamos horas extras não aprovadas antes que virem custo. Faz sentido conversarmos?",
      },
      {
        canal: "Blog — Artigo SEO",
        texto: "Título sugerido: 'Horas extras sem controle: quanto isso realmente custa para a sua empresa'\n\nPalavras-chave alvo: controle de jornada, passivo trabalhista, horas extras indevidas, conformidade CLT\n\nEstrutura:\n→ Intro: dado de abertura sobre custo médio de processo trabalhista\n→ Por que a maioria das empresas não percebe o acúmulo\n→ O que a CLT exige em termos de registro e rastreabilidade\n→ O que acontece quando não há evidência de jornada real\n→ Como o controle automatizado muda esse cenário\n→ CTA: falar com especialista / agendar demo",
      },
    ],
  },

  {
    id: "helena",
    nome: "Helena Costa",
    cargo: "Gerente de RH",
    papel: "Influenciadora Chave",
    cor: "#6D28D9",
    corBg: "#FAFAFE",
    corBorder: "#DDD6FE",
    sigla: "RH",
    resumo: "Vive o problema no dia a dia. Quer controle real da jornada, não mais um processo manual para gerenciar.",

    tom: "Consultivo, empático e prático. Helena já sabe que o problema existe — ela não precisa ser convencida disso. O que ela precisa é confiar que o Scua Logon vai tirar peso das costas dela, não adicionar. Fale sobre controle de jornada, redução de horas extras e como a solução a ajuda a apresentar resultados para os superiores.",
    desejavel: [
      "Foco em gestão da jornada: quem está fazendo hora extra, quando, por quê",
      "Ênfase em automação que não substitui o RH, mas libera o RH",
      "Casos de uso práticos: regras de acesso, alertas de jornada, relatórios automáticos",
      "Validação de que ela terá rastreabilidade e respaldo nas decisões",
      "Posicioná-la como quem trouxe a solução certa para a empresa",
      "Argumento financeiro acessível: redução de horas extras = menos custo = argumento sólido para apresentar ao superior",
    ],
    indesejavel: [
      "Focar em 'fechamento de folha' como benefício central — isso não é o foco",
      "Linguagem muito técnica de TI ou segurança",
      "Ignorar que ela provavelmente já tem um sistema de ponto",
    ],
    valoriza: [
      "Visibilidade real sobre a jornada dos colaboradores em tempo real",
      "Redução de horas extras desnecessárias — o que melhora o clima e reduz custo",
      "Controle sem depender de processo manual ou aprovação informal",
      "Capacidade de crescer o time sem perder governança sobre a jornada — o que funciona para 100 pessoas, funciona para 300",
      "Um argumento financeiro sólido para apresentar ao CFO e justificar o investimento na plataforma",
    ],
    deixarDeLado: [
      "Argumentos de segurança de TI profundos (papel do Rafael)",
      "Detalhes técnicos da integração",
    ],
    comoConvencer: "Helena já vive o problema — o que ela precisa ver é o 'depois'. Como fica a gestão de jornada com o Scua? Quanto deixa de ser reativo e vira proativo? Ela também é a defensora interna — ajude-a a montar o argumento que vai levar ao Carlos. Se ela conseguir ver valor, ela vende internamente. Um ponto importante: ela também pensa no custo da plataforma. Se achar caro, pode nem levar a conversa adiante. Mostre o ROI de forma simples: horas extras evitadas pagam a solução.",
    doresChave: [
      "Colaboradores fazendo horas extras sem controle ou aprovação formal — e o RH só descobre depois",
      "Falta de visibilidade em tempo real sobre quem está trabalhando além do horário",
      "Risco crescente de passivos trabalhistas por falta de rastreabilidade na jornada",
      "Processos que dependem de validação manual e são facilmente falhos quando a equipe cresce",
      "Preocupação com o custo da plataforma e dificuldade de justificar o investimento para os superiores",
    ],
    objections: [
      { obj: "Já temos controle de ponto, qual o diferencial?", resp: "O Scua Logon vai além do ponto: ele bloqueia o acesso à máquina quando o horário termina, impedindo que a hora extra aconteça — não apenas registrando que ela ocorreu. É prevenção, não só rastreamento." },
      { obj: "Como garantir que não gera mais trabalho para o RH?", resp: "O RH define a política uma vez — quem pode trabalhar além das 18h, quem precisa de aprovação, etc. — e o Scua aplica automaticamente, sem intervenção manual a cada caso." },
      { obj: "O custo da plataforma vai valer a pena?", resp: "A conta é simples: quantas horas extras desnecessárias sua empresa paga por mês? O Scua bloqueia o acesso fora do horário e exige aprovação para exceções. Em média, nossos clientes reduzem esse custo em 30% nos primeiros meses — o que geralmente já cobre o investimento na plataforma." },
      { obj: "Até que ponto isso melhora o que já funciona hoje?", resp: "Depende: hoje, quando um colaborador faz hora extra sem aprovação, você descobre quando? Se a resposta for 'no fim do mês', já é tarde para evitar o custo." },
    ],

    pilarConteudo: "Gestão de jornada e controle sem retrabalho",
    angulos: [
      "Por que 'ter ponto' não é o mesmo que 'controlar jornada' — e o que isso significa na prática",
      "O que acontece quando um colaborador faz hora extra sem aprovação — e ninguém percebe no momento",
      "Como RHs de empresas em crescimento mantêm controle de jornada sem aumentar a equipe",
      "Jornada híbrida: os riscos que o RH não está vendo (mas deveria)",
      "Da reatividade ao controle: o que muda quando a gestão de jornada é automática",
    ],
    blogIdeia: {
      titulo: "Gestão de jornada em empresas em crescimento: como evitar horas extras desnecessárias sem travar a operação",
      descricao: "Artigo prático orientado a SEO mostrando a diferença entre registro de ponto e controle de jornada, com foco em como o RH pode ter visibilidade real sem depender de processos manuais.",
      palavrasChave: ["gestão de jornada", "controle de horas extras", "horas extras desnecessárias", "sistema de controle de jornada", "RH empresas médio porte"],
      estrutura: "Intro com situação reconhecível do RH → diferença entre ponto e controle de jornada → o que acontece sem visibilidade → como a automação muda o processo → impacto no custo da empresa → CTA",
    },
    linkedinFormato: "Post narrativo com situação do dia a dia. Ex: 'O RH só descobre a hora extra quando já foi feita. E aí já é custo.' — texto com identificação imediata da dor, sem ser técnico.",
    reelIdea: "Mateus apresentando: 'O problema que o RH não consegue resolver só com sistema de ponto' — explicação simples, exemplo concreto, sem jargão.",

    abordagemInicial: "Abrir reconhecendo a situação dela antes de falar da solução — ela precisa se sentir ouvida. Exemplo: 'Oi Helena, muitos RHs que converso sabem que horas extras estão acontecendo, mas só ficam sabendo quando o mês fecha. Quando já é tarde para agir. É essa a situação aí também?'",
    perguntasQualificacao: [
      "Hoje você tem visibilidade em tempo real de quem está trabalhando além do horário — ou só descobre no fechamento?",
      "Quando um colaborador faz hora extra sem aprovação, como vocês ficam sabendo?",
      "Qual é o maior ponto de atrito na gestão de jornada hoje para o time de RH?",
    ],
    momentoIdeal: "Quando ela menciona dificuldade de controle em home office/híbrido, crescimento da equipe, pressão de auditoria ou reclamação sobre volume de horas extras.",

    copies: [
      {
        canal: "LinkedIn — Post Orgânico",
        texto: "O RH sabe que hora extra está acontecendo.\n\nO que falta não é o sistema de ponto — é saber quando está acontecendo, quem está gerando e se tem aprovação.\n\nA diferença entre 'registrar' e 'controlar' é exatamente essa visibilidade.\n\nEmpresa que controla jornada em tempo real não elimina hora extra. Ela elimina hora extra desnecessária.\n\nIsso protege o colaborador, o RH e o caixa da empresa.",
      },
      {
        canal: "LinkedIn Ads — Anúncio",
        texto: "Headline: Seu RH ainda descobre as horas extras depois que elas aconteceram?\n\nDescrição: Ter sistema de ponto não é o mesmo que controlar jornada. O Scua Logon bloqueia o acesso à máquina quando o horário termina e exige aprovação para qualquer exceção — antes que a hora extra vire custo.\n\nCTA: Entender como funciona →",
      },
      {
        canal: "Instagram do CEO — @mateushortaa",
        texto: "Roteiro/ideia de vídeo:\n\n[Gancho] 'Ter sistema de ponto não significa controlar jornada. Essa confusão custa caro.'\n\n[Desenvolvimento] Ponto registra entrada e saída. Mas quem ficou além do horário sem aprovação? Quem fez hora extra que não estava no orçamento? Sem controle ativo, o RH só descobre quando já aconteceu.\n\n[Ponto central] Controlar jornada é agir antes — não registrar depois.\n\n[CTA] 'Isso é o que a gente resolve.' (link na bio)",
      },
      {
        canal: "E-mail — Cold Outreach SDR",
        texto: "Assunto: Gestão de jornada: o que o sistema de ponto não resolve\n\nOlá, Helena.\n\nA maioria das empresas de médio porte tem sistema de ponto. Mas o ponto registra — não controla.\n\nO Scua Logon atua na camada que falta: bloqueia o acesso à máquina fora do horário, exige aprovação para exceções e gera relatórios automáticos de jornada.\n\nO resultado prático: menos horas extras não planejadas, menos retrabalho para o RH e um argumento financeiro sólido para apresentar ao seu gestor.\n\nPosso mostrar como funciona em 20 minutos?",
      },
      {
        canal: "WhatsApp — Primeiro Contato SDR",
        texto: "Oi Helena! Sei que controlar jornada em empresa em crescimento vira um desafio — e que muitas vezes o RH só descobre a hora extra depois que ela aconteceu. A gente resolve exatamente isso: visibilidade em tempo real e bloqueio automático fora do horário. Tem 15 minutos para eu mostrar como?",
      },
      {
        canal: "Blog — Artigo SEO",
        texto: "Título sugerido: 'Controle de jornada vs. sistema de ponto: qual a diferença e por que isso importa para o RH'\n\nPalavras-chave alvo: gestão de jornada, controle de horas extras, sistema de ponto, horas extras desnecessárias\n\nEstrutura:\n→ Intro: situação reconhecível — o RH que só descobre a hora extra depois\n→ A diferença real entre registrar e controlar\n→ O que acontece na prática quando não há controle ativo\n→ Como a automação da jornada muda o trabalho do RH\n→ Impacto financeiro: horas extras evitadas como argumento para o CFO\n→ CTA: ver demonstração",
      },
    ],
  },

  {
    id: "rafael",
    nome: "Rafael Almeida",
    cargo: "Coordenador de TI / Seg. da Informação",
    papel: "Validador Técnico",
    cor: "#0369A1",
    corBg: "#F5FBFF",
    corBorder: "#BAE6FD",
    sigla: "TI",
    resumo: "Avalia riscos técnicos. Quer saber o que ele não vai precisar manter, e se os dados ficam seguros.",

    tom: "Técnico, objetivo e transparente. Rafael não quer pitch — quer especificação. Mostre arquitetura, segurança de dados, integrações e o que ele não vai precisar manter. Seja honesto sobre limitações — ele vai testar o que você afirmar.",
    desejavel: [
      "Detalhes de arquitetura e segurança (onde ficam os dados, criptografia, acesso)",
      "Informações sobre integração com Active Directory / Azure AD",
      "Esforço real de implementação: horas estimadas, fases, responsáveis",
      "Comparativo honesto: solução interna vs. Scua Logon (manutenção, escala, robustez)",
      "SLA de suporte, processo de atualizações e quem resolve o quê",
    ],
    indesejavel: [
      "Linguagem de marketing vaga ('solução robusta e escalável' sem evidência)",
      "Evitar perguntas difíceis sobre segurança ou privacidade",
      "Prometer integrações sem validar a stack do cliente",
      "Comparar com soluções que ele não conhece",
    ],
    valoriza: [
      "Não precisar manter mais uma solução internamente",
      "Logs e rastreabilidade completos",
      "Parametrização avançada sem complexidade operacional contínua",
      "Garantia de que os dados da empresa não ficam expostos",
    ],
    deixarDeLado: [
      "Argumentos sobre gestão de jornada de RH (papel da Helena)",
      "ROI financeiro como argumento principal",
      "Impacto para o colaborador final",
    ],
    comoConvencer: "Rafael pensa em risco técnico. Ele já tentou resolver internamente e falhou — isso o deixa cético, mas também receptivo a uma solução melhor. O gatilho é a prova técnica: documentação de segurança, arquitetura clara, e a evidência de que o Scua faz o que nenhuma solução interna consegue com a mesma robustez sem custo de manutenção contínua. Deixe-o descobrir as vantagens — não venda para ele, mostre e deixe ele concluir.",
    doresChave: [
      "Solução interna de bloqueio que gerou fricção, manutenção constante e não escalou conforme a empresa cresceu",
      "Falta de rastreabilidade e governança sobre acesso às máquinas fora do horário — sem logs confiáveis para auditoria",
      "Preocupação com segurança dos dados ao adotar uma ferramenta externa com acesso profundo ao ambiente",
      "Risco de exposição a ataques cibernéticos: sistemas acessados fora do horário e sem supervisão aumentam a janela de vulnerabilidade da empresa",
    ],
    objections: [
      { obj: "Já tentamos resolver internamente. Qual o diferencial real?", resp: "A diferença está na parametrização e na manutenção zero. O Scua cobre exceções por usuário, departamento e projeto — algo que soluções internas não conseguem escalar sem virar um projeto paralelo permanente." },
      { obj: "Como funciona a integração com o que já temos?", resp: "Integração nativa com AD/Azure AD. A configuração inicial é feita pela nossa equipe técnica. Posso enviar a documentação de integração para você avaliar antes de qualquer decisão?" },
      { obj: "Os dados da empresa ficam mais expostos?", resp: "O Scua não armazena conteúdo de trabalho — apenas metadados de jornada e acesso. Os dados ficam no ambiente do cliente. Posso detalhar a arquitetura se quiser." },
      { obj: "Qual o esforço de implementação e manutenção?", resp: "A implementação é conduzida pela equipe Scua, com estimativa definida antes de começar. Após isso, a manutenção é nossa — o time de TI do cliente não precisa sustentar a solução." },
    ],

    pilarConteudo: "Governança de acesso, segurança e controle técnico",
    angulos: [
      "Por que soluções internas de controle de jornada não escalam — e o que acontece quando não escalam",
      "Active Directory não é controle de jornada: o que está faltando na sua stack",
      "Acesso a sistemas fora do horário: o risco de segurança que ninguém está monitorando",
      "Rastreabilidade de acesso: o que você precisa ter antes de uma auditoria",
      "O custo oculto de manter uma solução in-house que 'quase funciona'",
    ],
    blogIdeia: {
      titulo: "Controle de acesso e jornada: por que a integração com Active Directory não é suficiente",
      descricao: "Artigo técnico orientado a SEO sobre a diferença entre autenticação via AD e controle ativo de jornada, com foco em segurança, rastreabilidade e governança de acessos fora do horário.",
      palavrasChave: ["controle de acesso jornada", "Active Directory jornada trabalho", "governança acesso máquinas", "segurança acesso fora horário", "rastreabilidade acesso TI"],
      estrutura: "Intro com limitação do AD para controle de jornada → o que acontece quando sistemas ficam acessíveis fora do horário → risco de segurança + risco trabalhista → o que uma solução estruturada oferece → CTA técnico",
    },
    linkedinFormato: "Post técnico com situação reconhecível. Ex: 'Desenvolvemos internamente um bloqueio de máquinas. Funcionou por 2 semanas.' — narrativa de tentativa e limitação, sem ser vendedor.",
    reelIdea: "Mateus apresentando: 'O que acontece quando alguém acessa os sistemas da empresa às 2h da manhã — e ninguém sabe' — tom educativo sobre risco de segurança, sem atacar TI.",

    abordagemInicial: "Validar a tentativa interna antes de apresentar a alternativa — ele já sabe que o problema é complexo. Exemplo: 'Oi Rafael, muitas equipes de TI que converso já tentaram resolver o controle de jornada internamente. O desafio costuma ser a manutenção e as exceções — cada regra nova vira um projeto. É esse o cenário aí também?'",
    perguntasQualificacao: [
      "Hoje vocês têm algum controle sobre o uso de máquinas fora do horário de trabalho?",
      "Se alguém acessasse um sistema interno às 23h, vocês saberiam — e teriam log disso?",
      "Qual foi a maior limitação quando tentaram resolver isso internamente?",
    ],
    momentoIdeal: "Quando ele menciona manutenção de solução interna, demanda do RH por controle, preocupação com auditoria de acessos ou risco de segurança em acessos fora do horário.",

    copies: [
      {
        canal: "LinkedIn — Post Orgânico",
        texto: "Desenvolvemos internamente um sistema de bloqueio de máquinas após o expediente.\n\nFuncionou bem. Até precisarmos da primeira exceção.\n\nAí virou: exceção por usuário. Exceção por projeto. Exceção por departamento.\n\nCada regra nova era uma hora de manutenção que a equipe não tinha.\n\nSoluções caseiras não escalam — não porque são ruins, mas porque o problema é mais complexo do que parece no início.",
      },
      {
        canal: "LinkedIn Ads — Anúncio",
        texto: "Headline: Sua solução interna de controle de acesso ainda está de pé?\n\nDescrição: Bloqueios in-house funcionam até a primeira exceção. Depois viram manutenção constante. O Scua Logon oferece parametrização avançada por usuário, departamento e projeto — sem gerar trabalho extra para o TI.\n\nCTA: Ver documentação técnica →",
      },
      {
        canal: "Instagram do CEO — @mateushortaa",
        texto: "Roteiro/ideia de vídeo:\n\n[Gancho] 'Você sabe quem está acessando os sistemas da sua empresa às 23h?'\n\n[Desenvolvimento] Sistemas acessíveis fora do horário sem supervisão são uma janela aberta para riscos — tanto de segurança quanto trabalhistas. E a maioria das empresas não tem log disso.\n\n[Ponto central] Controlar quem acessa, quando e por quê, não é paranoia. É governança.\n\n[CTA] 'A gente resolve isso.' (link na bio)",
      },
      {
        canal: "E-mail — Abordagem Técnica SDR",
        texto: "Assunto: Documentação técnica do Scua Logon — integração e arquitetura\n\nRafael,\n\nEquipes de TI que já tentaram resolver controle de jornada internamente chegam ao mesmo obstáculo: manutenção contínua consome tempo que o time não tem.\n\nO Scua Logon integra com AD/Azure AD, mantém logs completos e não armazena dados sensíveis fora do seu ambiente. A implementação é conduzida pela nossa equipe — sem gerar trabalho para o seu time.\n\nPosso enviar a documentação técnica para você avaliar, ou prefere uma call de arquitetura de 30 minutos?",
      },
      {
        canal: "WhatsApp — Primeiro Contato SDR",
        texto: "Oi Rafael! Sei que você provavelmente já tentou resolver o controle de acesso internamente — o desafio costuma ser manutenção e exceções. A gente substitui essa complexidade por uma solução que o time de TI não precisa sustentar. Posso mandar a documentação técnica para você avaliar?",
      },
      {
        canal: "Blog — Artigo SEO",
        texto: "Título sugerido: 'Acesso a sistemas fora do horário: o risco de segurança que TI precisa monitorar'\n\nPalavras-chave alvo: controle de acesso sistemas, governança TI jornada, acesso fora horário, rastreabilidade acesso\n\nEstrutura:\n→ Intro: cenário de acesso não supervisionado fora do horário\n→ Por que isso é um risco de segurança real (não só trabalhista)\n→ O que o Active Directory não resolve nesse cenário\n→ O que uma solução de controle de jornada oferece além do bloqueio\n→ Como implementar sem gerar fricção ou sobrecarga para o TI\n→ CTA: documentação técnica ou call de arquitetura",
      },
    ],
  },
];

const canais = [
  {
    id: "linkedin",
    nome: "LinkedIn",
    cor: "#0A66C2",
    minimo: "2 posts por semana",
    foco: "Canal principal de conteúdo. Textos densos, educativos e com ponto de vista claro.",
    instrucoes: [
      "Priorizar textos longos (600–1.200 caracteres) com dado ou provocação na abertura",
      "Cada post deve ser escrito para UMA persona — não tente falar com os três ao mesmo tempo",
      "Alterne entre os pilares: risco financeiro (CFO), gestão de jornada (RH), governança técnica (TI)",
      "Use os ângulos de conteúdo de cada persona como fonte de pauta",
      "Evite carrossel como formato principal — o algoritmo favorece texto, e a persona lê",
    ],
    semana: [
      { dia: "Terça", tipo: "Post de dor/insight", persona: "CFO ou RH", exemplo: "Dado impactante de abertura + desenvolvimento de contexto + CTA para comentar ou acessar blog" },
      { dia: "Quinta", tipo: "Post educativo ou narrativo", persona: "TI ou RH", exemplo: "Situação reconhecível + o que está por trás + o que a empresa deveria fazer diferente" },
    ],
  },
  {
    id: "instagram",
    nome: "Instagram (perfil da empresa)",
    cor: "#E1306C",
    minimo: "Mínimo operacional — reaproveitamento",
    foco: "Canal secundário. Reaproveitamento do LinkedIn. Sem pauta própria — o conteúdo vem dos outros canais.",
    instrucoes: [
      "Adaptar posts do LinkedIn para formato visual (carrossel ou quote card) — não repostar texto direto",
      "Não criar pauta específica para Instagram: o conteúdo vem do LinkedIn",
      "Quando houver conteúdo específico, focar em formato visual simples: dado + contexto em 3 slides",
      "Manter coerência visual e de voz com o LinkedIn",
    ],
    semana: [
      { dia: "Frequência livre", tipo: "Reaproveitamento de LinkedIn", persona: "Qualquer", exemplo: "Transformar o melhor post da semana em carrossel de 3–5 slides" },
    ],
  },
  {
    id: "blog",
    nome: "Blog",
    cor: "#059669",
    minimo: "1 artigo por semana",
    foco: "SEO e profundidade. Conteúdo que o lead encontra quando está pesquisando ativamente o problema.",
    instrucoes: [
      "Usar os 'Blog ideas' de cada persona como fonte de pauta — rotar entre CFO, RH e TI",
      "Artigos devem ser densos (1.200–2.000 palavras) e resolver uma dúvida real da persona",
      "Estrutura sugerida: problema → contexto → o que está errado hoje → como resolver → próximo passo",
      "Incluir CTA ao final conectado ao canal de conversão (demo, contato comercial)",
      "Cada artigo vira a base de 1–2 posts de LinkedIn na mesma semana",
      "Sempre trabalhar com palavras-chave intencionais — cada artigo tem um termo principal e 2–3 secundários",
    ],
    semana: [
      { dia: "Segunda (publicar)", tipo: "Artigo por persona", persona: "Rotar CFO → RH → TI", exemplo: "Semana 1: CFO | Semana 2: RH | Semana 3: TI | Semana 4: CFO" },
    ],
  },
  {
    id: "ceo",
    nome: "Instagram do CEO — @mateushortaa",
    cor: "#7C3AED",
    minimo: "4 vídeos por semana",
    foco: "Canal de autoridade do Mateus. A ideia não é fazer propaganda da Scua — é construir credibilidade como especialista. A Scua aparece quando faz sentido, não como pauta obrigatória.",
    instrucoes: [
      "Tom pessoal e direto — Mateus fala como quem entende o problema, não como quem vende produto",
      "A Scua pode aparecer como exemplo, mas não precisa ser o foco de todo vídeo",
      "Conteúdo válido: reflexões de mercado, bastidores da empresa, perspectivas sobre RH/TI/gestão, dia a dia",
      "Quando falar de Scua: usar os ângulos de persona como gancho — nunca pitch direto",
      "Não buscar viralização forçada — o objetivo é consistência e autoridade, não volume de views",
      "Pauta sugerida: 2 vídeos sobre temas do mercado (RH, gestão, tecnologia) + 1 com conexão à Scua + 1 de bastidores/dia a dia",
    ],
    semana: [
      { dia: "Segunda ou Terça", tipo: "Tema de mercado / reflexão", persona: "Geral", exemplo: "Reflexão sobre gestão, RH, tecnologia ou empreendedorismo — sem mencionar Scua necessariamente" },
      { dia: "Quarta", tipo: "Vídeo com conexão à Scua", persona: "CFO, RH ou TI", exemplo: "Usar um ângulo de persona como gancho — ex: 'Por que ter ponto não é o mesmo que controlar jornada'" },
      { dia: "Sexta", tipo: "Bastidores / dia a dia", persona: "Geral", exemplo: "Processo interno, decisões da empresa, aprendizados recentes — humaniza o CEO e a marca" },
      { dia: "Livre", tipo: "Tema livre ou oportunidade", persona: "Qualquer", exemplo: "Tendência do momento, comentário sobre algo relevante no mercado, resposta a pergunta frequente" },
    ],
  },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Section({ label, cor, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{
        fontFamily: "monospace", fontSize: 10, letterSpacing: 3,
        color: cor, textTransform: "uppercase", marginBottom: 12,
        display: "flex", alignItems: "center", gap: 8
      }}>
        <span style={{ display: "inline-block", width: 24, height: 1, background: cor }} />
        {label}
      </div>
      {children}
    </div>
  );
}

function Card({ children, accent }) {
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #E8E4DC",
      borderLeft: accent ? `3px solid ${accent}` : undefined,
      borderRadius: accent ? "0 6px 6px 0" : 6,
      padding: 20,
    }}>{children}</div>
  );
}

function TwoCol({ children }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>
  );
}

function ListItems({ items, cor, strikethrough }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ color: cor, marginTop: 3, flexShrink: 0, fontSize: 10 }}>◆</span>
          <span style={{
            fontSize: 14, lineHeight: 1.6, color: strikethrough ? "#999" : "#333",
            textDecoration: strikethrough ? "line-through" : "none"
          }}>{item}</span>
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────

export default function PlanoComunicacaoV3() {
  const [view, setView] = useState("personas");
  const [personaAtiva, setPersonaAtiva] = useState("carlos");
  const [subAba, setSubAba] = useState("guia");

  const persona = personas.find((p) => p.id === personaAtiva);

  const navItems = [
    { id: "personas", label: "Personas" },
    { id: "marketing", label: "Guia de Conteúdo" },
    { id: "sales", label: "Guia de Sales" },
    { id: "canais", label: "Canais & Volume" },
  ];

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#F7F4EF", minHeight: "100vh", color: "#1A1A1A" }}>

      {/* HEADER */}
      <div style={{ background: "#1C1917", borderBottom: "3px solid #B45309" }}>
        <div style={{ maxWidth: 1020, margin: "0 auto", padding: "28px 40px 20px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 6 }}>
            <span style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 3, color: "#B45309", textTransform: "uppercase" }}>Scua Logon</span>
            <span style={{ color: "#555", fontSize: 11 }}>·</span>
            <span style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 2, color: "#666", textTransform: "uppercase" }}>Plano de Comunicação</span>
          </div>
          <h1 style={{ fontSize: 30, fontWeight: 400, color: "#FAF7F2", margin: 0, letterSpacing: -0.5 }}>
            Guia Prático de Comunicação por Persona
          </h1>
        </div>

        {/* NAV */}
        <div style={{ maxWidth: 1020, margin: "0 auto", padding: "0 40px", display: "flex" }}>
          {navItems.map((n) => (
            <button key={n.id} onClick={() => setView(n.id)} style={{
              padding: "12px 24px", border: "none", background: "transparent",
              borderBottom: view === n.id ? "2px solid #B45309" : "2px solid transparent",
              cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 14,
              color: view === n.id ? "#FAF7F2" : "#78716C",
              transition: "all 0.15s",
            }}>{n.label}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1020, margin: "0 auto", padding: "36px 40px" }}>

        {/* ── PERSONAS VIEW ── */}
        {view === "personas" && (
          <>
            <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
              {personas.map((p) => (
                <button key={p.id} onClick={() => { setPersonaAtiva(p.id); setSubAba("guia"); }} style={{
                  padding: "12px 20px", border: `1px solid ${personaAtiva === p.id ? p.cor : "#DDD9D0"}`,
                  borderRadius: 6, background: personaAtiva === p.id ? p.cor : "#fff",
                  cursor: "pointer", flex: 1, textAlign: "left", transition: "all 0.15s",
                }}>
                  <div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 2, color: personaAtiva === p.id ? "rgba(255,255,255,0.7)" : p.cor, textTransform: "uppercase", marginBottom: 4 }}>{p.sigla}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: personaAtiva === p.id ? "#fff" : "#1A1A1A" }}>{p.nome.split(" ")[0]}</div>
                  <div style={{ fontSize: 12, color: personaAtiva === p.id ? "rgba(255,255,255,0.7)" : "#888", marginTop: 2 }}>{p.papel}</div>
                </button>
              ))}
            </div>

            {/* Persona header */}
            <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 28 }}>
              <div style={{ width: 56, height: 56, background: persona.cor, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "monospace", fontSize: 13, color: "#fff", letterSpacing: 1 }}>{persona.sigla}</span>
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: 24, fontWeight: 400, letterSpacing: -0.5 }}>{persona.nome}</h2>
                <p style={{ margin: "3px 0 6px", color: "#666", fontSize: 14 }}>{persona.cargo} · {persona.papel}</p>
                <p style={{ margin: 0, fontSize: 14, color: "#555", fontStyle: "italic" }}>{persona.resumo}</p>
              </div>
            </div>

            {/* Sub-tabs */}
            <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #DDD9D0", marginBottom: 28 }}>
              {[["guia", "Guia de Comunicação"], ["copies", "Copies por Canal"]].map(([id, label]) => (
                <button key={id} onClick={() => setSubAba(id)} style={{
                  padding: "9px 18px", border: "none", background: "transparent",
                  borderBottom: subAba === id ? `2px solid ${persona.cor}` : "2px solid transparent",
                  cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 14,
                  color: subAba === id ? persona.cor : "#888", marginBottom: -1,
                }}>{label}</button>
              ))}
            </div>

            {subAba === "guia" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <Card accent={persona.cor}>
                  <Section label="Tom de Voz" cor={persona.cor}>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: "#333" }}>{persona.tom}</p>
                  </Section>
                </Card>

                <TwoCol>
                  <Card>
                    <Section label="✓ O que é desejável" cor="#16A34A">
                      <ListItems items={persona.desejavel} cor="#16A34A" />
                    </Section>
                  </Card>
                  <Card>
                    <Section label="✕ O que evitar" cor="#DC2626">
                      <ListItems items={persona.indesejavel} cor="#DC2626" />
                    </Section>
                  </Card>
                </TwoCol>

                <TwoCol>
                  <Card>
                    <Section label="◈ O que valoriza" cor={persona.cor}>
                      <ListItems items={persona.valoriza} cor={persona.cor} />
                    </Section>
                  </Card>
                  <Card>
                    <Section label="○ Pode deixar de lado" cor="#AAA">
                      <ListItems items={persona.deixarDeLado} cor="#CCC" strikethrough />
                    </Section>
                  </Card>
                </TwoCol>

                <Card>
                  <Section label="Como essa pessoa é convencida" cor={persona.cor}>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: "#333" }}>{persona.comoConvencer}</p>
                  </Section>
                </Card>

                <Card>
                  <Section label="Dores centrais" cor={persona.cor}>
                    <ListItems items={persona.doresChave} cor={persona.cor} />
                  </Section>
                </Card>

                <Card>
                  <Section label="Objeções e como respondê-las" cor={persona.cor}>
                    {persona.objections.map((o, i) => (
                      <div key={i} style={{ marginBottom: i < persona.objections.length - 1 ? 20 : 0, paddingBottom: i < persona.objections.length - 1 ? 20 : 0, borderBottom: i < persona.objections.length - 1 ? "1px solid #F0ECE4" : "none" }}>
                        <div style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                          <span style={{ fontFamily: "monospace", fontSize: 11, color: "#DC2626", background: "#FEF2F2", padding: "1px 8px", borderRadius: 3, flexShrink: 0, marginTop: 2 }}>OBJEÇÃO</span>
                          <span style={{ fontSize: 14, color: "#555", fontStyle: "italic" }}>"{o.obj}"</span>
                        </div>
                        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                          <span style={{ fontFamily: "monospace", fontSize: 11, color: "#16A34A", background: "#F0FDF4", padding: "1px 8px", borderRadius: 3, flexShrink: 0, marginTop: 2 }}>RESPOSTA</span>
                          <span style={{ fontSize: 14, color: "#333", lineHeight: 1.6 }}>{o.resp}</span>
                        </div>
                      </div>
                    ))}
                  </Section>
                </Card>
              </div>
            )}

            {subAba === "copies" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {persona.copies.map((copy, i) => (
                  <div key={i} style={{ background: "#fff", border: "1px solid #E8E4DC", borderRadius: 6, overflow: "hidden" }}>
                    <div style={{ background: persona.cor, padding: "8px 20px" }}>
                      <span style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 2, color: "#fff", textTransform: "uppercase" }}>{copy.canal}</span>
                    </div>
                    <div style={{ padding: 24 }}>
                      <pre style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 15, lineHeight: 1.8, color: "#333", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{copy.texto}</pre>
                    </div>
                  </div>
                ))}
                <div style={{ background: "#F7F4EF", border: "1px dashed #C4B89A", borderRadius: 6, padding: 16, textAlign: "center" }}>
                  <p style={{ margin: 0, fontFamily: "monospace", fontSize: 11, color: "#888", letterSpacing: 1 }}>SEMPRE ADAPTAR: nome · segmento · tamanho · gatilho específico da empresa</p>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── MARKETING VIEW ── */}
        {view === "marketing" && (
          <>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 3, color: "#888", textTransform: "uppercase", marginBottom: 6 }}>Para o time de marketing</div>
              <h2 style={{ margin: 0, fontSize: 26, fontWeight: 400 }}>Como transformar esse guia em conteúdo</h2>
              <p style={{ color: "#666", marginTop: 8, fontSize: 15 }}>Para cada peça de conteúdo que você for criar, comece escolhendo a persona — depois siga o guia dela.</p>
            </div>

            <Card>
              <Section label="Fluxo de produção de conteúdo" cor="#B45309">
                <div style={{ display: "flex", gap: 0, alignItems: "stretch" }}>
                  {[
                    { n: "1", label: "Escolha a persona", desc: "CFO, RH ou TI. Cada peça fala com UM perfil." },
                    { n: "2", label: "Escolha o ângulo", desc: "Use os ângulos de conteúdo da persona como pauta." },
                    { n: "3", label: "Defina o canal", desc: "Blog → LinkedIn → Instagram. Nessa ordem de prioridade." },
                    { n: "4", label: "Aplique o tom", desc: "Consulte o tom de voz da persona antes de escrever." },
                    { n: "5", label: "Verifique o que evitar", desc: "Releia a lista do que não é desejável antes de publicar." },
                  ].map((step, i, arr) => (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
                      {i < arr.length - 1 && (
                        <div style={{ position: "absolute", right: 0, top: 20, width: 1, height: "100%", background: "#E8E4DC", zIndex: 0 }} />
                      )}
                      <div style={{ width: 36, height: 36, background: "#B45309", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 13, color: "#fff", flexShrink: 0, zIndex: 1 }}>{step.n}</div>
                      <div style={{ textAlign: "center", padding: "10px 12px 0" }}>
                        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{step.label}</div>
                        <div style={{ fontSize: 12, color: "#777", lineHeight: 1.5 }}>{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            </Card>

            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 20 }}>
              {personas.map((p) => (
                <div key={p.id} style={{ background: "#fff", border: "1px solid #E8E4DC", borderRadius: 6, overflow: "hidden" }}>
                  <div style={{ background: p.corBg, borderBottom: `1px solid ${p.corBorder}`, padding: "14px 24px", display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ fontFamily: "monospace", fontSize: 11, color: p.cor, background: "#fff", border: `1px solid ${p.cor}`, padding: "2px 10px", borderRadius: 3, letterSpacing: 1 }}>{p.sigla}</span>
                    <span style={{ fontSize: 16, fontWeight: 500 }}>{p.nome}</span>
                    <span style={{ fontSize: 13, color: "#888", marginLeft: "auto", fontStyle: "italic" }}>{p.pilarConteudo}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0 }}>
                    {/* Ângulos */}
                    <div style={{ padding: 20, borderRight: "1px solid #F0ECE4" }}>
                      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: p.cor, textTransform: "uppercase", marginBottom: 12 }}>Ângulos de pauta</div>
                      {p.angulos.map((item, ii) => (
                        <div key={ii} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start" }}>
                          <span style={{ color: p.cor, fontSize: 9, marginTop: 4 }}>◆</span>
                          <span style={{ fontSize: 13, color: "#444", lineHeight: 1.5 }}>{item}</span>
                        </div>
                      ))}
                    </div>
                    {/* Blog */}
                    <div style={{ padding: 20, borderRight: "1px solid #F0ECE4" }}>
                      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: "#059669", textTransform: "uppercase", marginBottom: 12 }}>Ideia de blog (SEO)</div>
                      <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 4, padding: 12, marginBottom: 12 }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: "#166534", marginBottom: 6 }}>{p.blogIdeia.titulo}</div>
                        <div style={{ fontSize: 12, color: "#444", lineHeight: 1.5, marginBottom: 8 }}>{p.blogIdeia.descricao}</div>
                        <div style={{ fontFamily: "monospace", fontSize: 9, color: "#059669", marginBottom: 4, letterSpacing: 1 }}>PALAVRAS-CHAVE</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                          {p.blogIdeia.palavrasChave.map((kw, ki) => (
                            <span key={ki} style={{ fontSize: 10, background: "#dcfce7", color: "#166534", padding: "1px 6px", borderRadius: 3, fontFamily: "monospace" }}>{kw}</span>
                          ))}
                        </div>
                      </div>
                      <div style={{ fontFamily: "monospace", fontSize: 9, color: "#888", marginBottom: 4, letterSpacing: 1 }}>ESTRUTURA SUGERIDA</div>
                      <div style={{ fontSize: 12, color: "#555", lineHeight: 1.6 }}>{p.blogIdeia.estrutura}</div>
                    </div>
                    {/* LinkedIn + CEO */}
                    <div style={{ padding: 20 }}>
                      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: "#0A66C2", textTransform: "uppercase", marginBottom: 8 }}>LinkedIn — Formato ideal</div>
                      <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 4, padding: 12, marginBottom: 14 }}>
                        <p style={{ margin: 0, fontSize: 13, color: "#444", lineHeight: 1.6 }}>{p.linkedinFormato}</p>
                      </div>
                      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: "#7C3AED", textTransform: "uppercase", marginBottom: 8 }}>CEO @mateushortaa</div>
                      <div style={{ background: "#FAFAFE", border: "1px solid #DDD6FE", borderRadius: 4, padding: 12 }}>
                        <p style={{ margin: 0, fontSize: 13, color: "#444", lineHeight: 1.6 }}>{p.reelIdea}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, background: "#1C1917", borderRadius: 6, padding: 24 }}>
              <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 3, color: "#B45309", textTransform: "uppercase", marginBottom: 10 }}>Regra de ouro para o time de marketing</div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#D6D3D1" }}>
                Antes de escrever qualquer peça, responda: <strong style={{ color: "#FAF7F2" }}>quem vai ler isso?</strong> Se a resposta não for clara, a peça não está pronta para ser escrita. Cada persona tem um problema, um vocabulário e um ponto de entrada diferente. Conteúdo que tenta falar com todo mundo não fala com ninguém.
              </p>
            </div>
          </>
        )}

        {/* ── SALES VIEW ── */}
        {view === "sales" && (
          <>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 3, color: "#888", textTransform: "uppercase", marginBottom: 6 }}>Para o time de sales</div>
              <h2 style={{ margin: 0, fontSize: 26, fontWeight: 400 }}>Como usar as personas nas abordagens comerciais</h2>
              <p style={{ color: "#666", marginTop: 8, fontSize: 15 }}>Entenda com quem você está falando antes de abrir a boca — ou a conversa.</p>
            </div>

            <Card>
              <Section label="Passo 1 — Identifique com quem você está falando" cor="#B45309">
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                  {personas.map((p) => (
                    <div key={p.id} style={{ background: p.corBg, border: `1px solid ${p.corBorder}`, borderRadius: 6, padding: 16 }}>
                      <div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 2, color: p.cor, textTransform: "uppercase", marginBottom: 8 }}>{p.sigla}</div>
                      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{p.cargo}</div>
                      <div style={{ fontSize: 13, color: "#555", lineHeight: 1.5, fontStyle: "italic" }}>{p.resumo}</div>
                    </div>
                  ))}
                </div>
              </Section>
            </Card>

            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 20 }}>
              {personas.map((p) => (
                <div key={p.id} style={{ background: "#fff", border: "1px solid #E8E4DC", borderRadius: 6, overflow: "hidden" }}>
                  <div style={{ background: p.cor, padding: "12px 24px", display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontFamily: "monospace", fontSize: 12, color: "#fff", letterSpacing: 1 }}>{p.sigla}</span>
                    <span style={{ fontSize: 15, color: "#fff", fontWeight: 500 }}>{p.nome} — {p.papel}</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
                    <div style={{ padding: 22, borderRight: "1px solid #F0ECE4" }}>
                      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: p.cor, textTransform: "uppercase", marginBottom: 12 }}>Abordagem inicial</div>
                      <div style={{ background: p.corBg, border: `1px solid ${p.corBorder}`, borderRadius: 4, padding: 14, marginBottom: 16 }}>
                        <p style={{ margin: 0, fontSize: 14, color: "#333", lineHeight: 1.7 }}>{p.abordagemInicial}</p>
                      </div>
                      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: "#666", textTransform: "uppercase", marginBottom: 10 }}>Momento ideal para abordar</div>
                      <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <span style={{ color: p.cor, fontSize: 10, marginTop: 3 }}>◆</span>
                        <span style={{ fontSize: 13, color: "#555", lineHeight: 1.5 }}>{p.momentoIdeal}</span>
                      </div>
                    </div>
                    <div style={{ padding: 22 }}>
                      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: p.cor, textTransform: "uppercase", marginBottom: 12 }}>Perguntas de qualificação</div>
                      {p.perguntasQualificacao.map((q, qi) => (
                        <div key={qi} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
                          <span style={{ fontFamily: "monospace", fontSize: 10, color: "#fff", background: p.cor, padding: "1px 7px", borderRadius: 3, flexShrink: 0, marginTop: 2 }}>P{qi + 1}</span>
                          <span style={{ fontSize: 14, color: "#333", lineHeight: 1.6 }}>{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ borderTop: "1px solid #F0ECE4", padding: "18px 22px", background: "#FAFAF8" }}>
                    <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: "#888", textTransform: "uppercase", marginBottom: 12 }}>Objeções frequentes — respostas rápidas</div>
                    <div style={{ display: "grid", gridTemplateColumns: `repeat(${p.objections.length}, 1fr)`, gap: 12 }}>
                      {p.objections.map((o, oi) => (
                        <div key={oi} style={{ background: "#fff", border: "1px solid #E8E4DC", borderRadius: 4, padding: 12 }}>
                          <div style={{ fontSize: 12, color: "#DC2626", fontStyle: "italic", marginBottom: 6, lineHeight: 1.4 }}>"{o.obj}"</div>
                          <div style={{ fontSize: 12, color: "#333", lineHeight: 1.5 }}>{o.resp}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, background: "#1C1917", borderRadius: 6, padding: 24 }}>
              <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 3, color: "#B45309", textTransform: "uppercase", marginBottom: 10 }}>Regra de ouro para o time de sales</div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#D6D3D1" }}>
                <strong style={{ color: "#FAF7F2" }}>Carlos quer o custo do problema — específico, não genérico.</strong> <strong style={{ color: "#FAF7F2" }}>Helena quer ver o depois — e um argumento para levar ao superior.</strong> <strong style={{ color: "#FAF7F2" }}>Rafael quer ver a arquitetura — não o pitch.</strong> Nunca use o mesmo script para os três. Helena abre a porta. Carlos fecha. Rafael pode travar — ou acelerar.
              </p>
            </div>
          </>
        )}

        {/* ── CANAIS VIEW ── */}
        {view === "canais" && (
          <>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 3, color: "#888", textTransform: "uppercase", marginBottom: 6 }}>Mínimos operacionais</div>
              <h2 style={{ margin: 0, fontSize: 26, fontWeight: 400 }}>Canais, Volume e Cadência</h2>
              <p style={{ color: "#666", marginTop: 8, fontSize: 15 }}>O mínimo para manter presença ativa e gerar pipeline de forma consistente.</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {canais.map((canal) => (
                <div key={canal.id} style={{ background: "#fff", border: "1px solid #E8E4DC", borderRadius: 6, overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "stretch" }}>
                    <div style={{ background: canal.cor, width: 72, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: "#fff", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>{canal.nome}</span>
                    </div>
                    <div style={{ flex: 1, padding: "20px 24px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                        <span style={{ fontFamily: "monospace", fontSize: 12, color: canal.cor, background: canal.cor + "18", padding: "3px 12px", borderRadius: 20 }}>{canal.minimo}</span>
                      </div>
                      <p style={{ margin: "0 0 16px", fontSize: 14, color: "#555", lineHeight: 1.5 }}>{canal.foco}</p>
                      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: "#888", textTransform: "uppercase", marginBottom: 10 }}>Como usar na prática</div>
                      {canal.instrucoes.map((inst, ii) => (
                        <div key={ii} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start" }}>
                          <span style={{ color: canal.cor, fontSize: 9, marginTop: 4, flexShrink: 0 }}>◆</span>
                          <span style={{ fontSize: 13, color: "#444", lineHeight: 1.5 }}>{inst}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ borderTop: "1px solid #F0ECE4", padding: "16px 24px 16px 96px", background: "#FAFAF8" }}>
                    <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 2, color: "#888", textTransform: "uppercase", marginBottom: 12 }}>Cadência semanal</div>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                      {canal.semana.map((s, si) => (
                        <div key={si} style={{ background: "#fff", border: "1px solid #E8E4DC", borderRadius: 4, padding: "10px 14px", flex: 1, minWidth: 200 }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                            <span style={{ fontFamily: "monospace", fontSize: 10, color: canal.cor, background: canal.cor + "18", padding: "1px 8px", borderRadius: 3 }}>{s.dia}</span>
                            <span style={{ fontSize: 12, fontWeight: 600, color: "#333" }}>{s.tipo}</span>
                          </div>
                          <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>Persona: {s.persona}</div>
                          <div style={{ fontSize: 12, color: "#555", lineHeight: 1.4, fontStyle: "italic" }}>{s.exemplo}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, background: "#1C1917", borderRadius: 6, padding: 28 }}>
              <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 3, color: "#B45309", textTransform: "uppercase", marginBottom: 20 }}>Volume mensal mínimo</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
                {[
                  { n: "8–10", l: "Posts LinkedIn", s: "2/semana mínimo" },
                  { n: "4+", l: "Artigos de Blog", s: "1/semana, com SEO" },
                  { n: "16+", l: "Vídeos CEO", s: "4/semana — autoridade" },
                  { n: "∞", l: "Instagram empresa", s: "Reaproveitamento" },
                ].map((item, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 32, fontWeight: 300, color: "#FAF7F2", lineHeight: 1 }}>{item.n}</div>
                    <div style={{ fontFamily: "monospace", fontSize: 11, color: "#B45309", marginTop: 4 }}>{item.l}</div>
                    <div style={{ fontSize: 12, color: "#78716C", marginTop: 3 }}>{item.s}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
