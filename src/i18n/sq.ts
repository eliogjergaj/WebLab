/**
 * Albanian (primary) UI dictionary.
 * The English version is `en.ts`; the `Dictionary` type keeps both in sync.
 * Service content lives in `src/data/services.ts` (sq) and `services.en.ts` (en).
 */
export const sq = {
  meta: {
    /* Full page titles (≈50–60 characters) and descriptions (≈140–160) for Google.
       {region} is replaced with siteConfig.business.region. */
    defaultTitle: 'WebLab — Ideja juaj. Ekspertiza jonë digjitale.',
    defaultDescription:
      'WebLab është studio digjitale që ndërton faqe interneti, dyqane online dhe menaxhon rrjetet sociale për biznese që duan të rriten.',
    home: {
      title: 'Web Design & Krijim Faqesh Interneti në {region} | WebLab',
      description:
        'WebLab krijon faqe interneti profesionale, dyqane online dhe menaxhon rrjetet sociale për biznese në {region}. Dizajn modern, i shpejtë dhe gati për Google.',
    },
    services: {
      title: 'Shërbime Web Design, E-commerce & Social Media | WebLab',
      description:
        'Krijim faqesh interneti, dyqane online, menaxhim i rrjeteve sociale, ridizajn, mirëmbajtje dhe SEO. Zgjidhje digjitale të përshtatura për biznesin tuaj.',
    },
    about: {
      title: 'Rreth WebLab — Studio Web Design në {region}',
      description:
        'WebLab është studio digjitale në {region} që i ndihmon bizneset të rriten me faqe interneti, dyqane online dhe rrjete sociale të menduara mirë.',
    },
    contact: {
      title: 'Kontakt — Kërkoni Ofertë për Faqe Interneti | WebLab',
      description: 'Na tregoni për projektin tuaj: faqe interneti, dyqan online ose rrjete sociale. Ju kthejmë përgjigje me hapat e ardhshëm dhe një ofertë të qartë.',
    },
    privacy: { title: 'Politika e privatësisë | WebLab', description: 'Si i mbledh, i përdor dhe i mbron WebLab të dhënat që ndani me ne përmes formularit të kontaktit.' },
    terms: { title: 'Kushtet e përdorimit | WebLab', description: 'Kushtet e përdorimit të faqes së WebLab: përmbajtja, pronësia intelektuale dhe kufizimi i përgjegjësisë.' },
    notFound: { title: 'Faqja nuk u gjet | WebLab', description: 'Faqja që kërkuat nuk ekziston ose është zhvendosur.' },
  },

  common: {
    skipToContent: 'Kalo te përmbajtja',
    learnMore: 'Mëso më shumë',
    viewAllServices: 'Të gjitha shërbimet',
    requestQuote: 'Kërkoni ofertë',
    letsTalk: 'Le të flasim',
    close: 'Mbyll',
    menu: 'Menu',
    language: 'Gjuha',
    homeAria: 'WebLab — Kryefaqja',
    breadcrumb: 'Shtegu i navigimit',
    taglineA: 'Ideja juaj.',
    taglineB: 'Ekspertiza jonë digjitale.',
  },

  nav: {
    home: 'Kryefaqja',
    services: 'Shërbimet',
    about: 'Rreth nesh',
    contact: 'Kontakt',
    cta: 'Kërkoni ofertë',
    mainLabel: 'Navigimi kryesor',
    mobileTagline: 'Ideja juaj. Ekspertiza jonë digjitale.',
  },

  hero: {
    eyebrow: 'Web design · Faqe interneti · E-commerce',
    note: 'Faqe interneti, dyqane online dhe rrjete sociale për biznese që duan të rriten.',
    titleLead: 'Ndërtojmë përvoja digjitale',
    titleAccent: 'që rritin bizneset.',
    text: 'Nga faqe interneti që e përfaqësojnë biznesin tuaj me forcë, te dyqane online që shesin dhe menaxhim strategjik i rrjeteve sociale — ju ndihmojmë të ndërtoni një prani digjitale më të fortë.',
    primary: 'Nisni projektin tuaj',
    secondary: 'Shikoni shërbimet',
    pillars: ['Faqe interneti', 'Dyqane online', 'Rrjete sociale', 'Mirëmbajtje & SEO'],
  },

  intro: {
    label: 'Pse ekziston WebLab',
    title: 'Më shumë se një faqe interneti.',
    titleAccent: 'Një avantazh digjital.',
    lead: 'Klientët tuaj ju kërkojnë online përpara se t’ju telefonojnë. Ajo që gjejnë atje vendos nëse do t’ju zgjedhin.',
    body: 'WebLab i ndihmon bizneset të krijojnë, të përmirësojnë dhe të rritin praninë e tyre online. Bashkojmë dizajnin, teknologjinë dhe komunikimin në një sistem të vetëm, ku çdo pjesë ka një qëllim: t’i kthejë vizitorët në klientë.',
    pillars: [
      { k: 'Krijojmë', v: 'Një bazë digjitale profesionale për biznese që nisin nga zero ose që duan të ndërtojnë siç duhet që në fillim.' },
      { k: 'Përmirësojmë', v: 'Ridizajn, shpejtësi dhe strukturë më e qartë për faqe që nuk po japin më rezultatin që duhet.' },
      { k: 'Rritim', v: 'Rrjete sociale, përmbajtje dhe optimizim i vazhdueshëm që e mbajnë markën tuaj të dukshme.' },
    ],
  },

  servicesSection: {
    label: 'Shërbimet',
    title: 'Çfarë bëjmë',
    text: 'Katër fusha, një qëllim: një prani digjitale që punon për biznesin tuaj çdo ditë.',
    capabilities: 'Përfshin',
  },

  whySection: {
    label: 'Pse WebLab',
    title: 'Pse bizneset zgjedhin WebLab',
    text: 'Nuk shesim shabllone. Ndërtojmë zgjidhje që i përshtaten biznesit tuaj dhe që mund të rriten bashkë me të.',
    items: [
      { title: 'Zgjidhje të përshtatura', text: 'Çdo projekt nis nga objektivat tuaja, jo nga një shabllon i gatshëm. Struktura, funksionet dhe stili ndërtohen për ju.' },
      { title: 'Dizajn modern & responsive', text: 'Faqe që duken dhe funksionojnë njësoj mirë në telefon, tablet dhe desktop — sepse aty janë klientët tuaj.' },
      { title: 'Përvoja me fokus te përdoruesi', text: 'Navigim i qartë, përmbajtje e organizuar dhe thirrje për veprim të vendosura aty ku vizitori i kërkon.' },
      { title: 'Komunikim profesional', text: 'Afate të qarta, përditësime të rregullta dhe një pikë kontakti që e njeh projektin tuaj nga afër.' },
      { title: 'Zhvillim me fokus te performanca', text: 'Kod i pastër, imazhe të optimizuara dhe ngarkim i shpejtë — për përdoruesit dhe për motorët e kërkimit.' },
      { title: 'Mbështetje e vazhdueshme', text: 'Pas lançimit nuk zhdukemi. Mirëmbajtje, përditësime dhe përmirësime kur biznesi juaj ka nevojë.' },
    ],
  },

  processSection: {
    label: 'Procesi',
    title: 'Nga ideja te lançimi, hap pas hapi.',
    text: 'Një proces i qartë do të thotë më pak surpriza, vendime më të shpejta dhe një rezultat që e njihni përpara se të publikohet.',
    steps: [
      { n: '01', title: 'Zbulimi', text: 'Njohim biznesin tuaj, klientët dhe objektivat që duhet të arrijë projekti.' },
      { n: '02', title: 'Strategjia', text: 'Planifikojmë strukturën, funksionalitetin dhe drejtimin vizual.' },
      { n: '03', title: 'Dizajni', text: 'Krijojmë UI/UX-in dhe identitetin vizual të faqes, gati për t’u miratuar nga ju.' },
      { n: '04', title: 'Zhvillimi', text: 'E kthejmë dizajnin e miratuar në një faqe interneti funksionale.' },
      { n: '05', title: 'Testimi & Lançimi', text: 'Testojmë responsivitetin, performancën dhe funksionalitetin përpara publikimit.' },
      { n: '06', title: 'Mbështetja', text: 'Ofrojmë mirëmbajtje dhe përmirësime sa herë që nevojitet.' },
    ],
  },

  faqSection: {
    label: 'Pyetje',
    title: 'Para se të na shkruani',
    items: [
      { q: 'Sa kushton një faqe interneti?', a: 'Nuk kemi një listë të fiksuar çmimesh. Një faqe prezantuese me pak seksione dhe një dyqan online me qindra produkte nuk janë e njëjta punë. Pasi na tregoni për projektin, ju dërgojmë një ofertë të qartë.' },
      { q: 'Sa kohë duhet për ta përfunduar?', a: 'Varet nga madhësia e projektit dhe nga gatishmëria e përmbajtjes. Afatin e saktë jua japim në ofertë, përpara se të nisim.' },
      { q: 'Çfarë ndodh pasi dërgoj formularin?', a: 'E lexojmë kërkesën, ju bëjmë pyetjet që na duhen dhe ju dërgojmë një propozim me strukturën, afatet dhe koston. Pa detyrime.' },
      { q: 'A duhet ta zëvendësoj faqen që kam?', a: 'Jo gjithmonë. Shpesh mjafton një ridizajn ose përmirësim i shpejtësisë dhe i strukturës. Fillimisht e shohim faqen tuaj dhe ju themi sinqerisht çfarë ia vlen.' },
      { q: 'A mund ta përditësoj vetë faqen më vonë?', a: 'Po. Mund ta ndërtojmë me një panel të thjeshtë për përmbajtjen dhe ju tregojmë si ta përdorni. Nëse preferoni, kujdesemi ne për mirëmbajtjen.' },
    ],
  },

  cta: {
    label: 'Hapi i ardhshëm',
    title: 'Gati të ndërtojmë diçka të shkëlqyer?',
    text: 'Le ta kthejmë idenë tuaj në një përvojë digjitale të fuqishme.',
    button: 'Le të flasim',
    note: 'Përgjigjemi me hapat e ardhshëm dhe një ofertë të qartë, pa detyrime.',
  },

  footer: {
    description:
      'Studio digjitale për faqe interneti, dyqane online dhe menaxhim të rrjeteve sociale. Ndërtojmë prani digjitale që i rrit bizneset.',
    navTitle: 'Navigimi',
    servicesTitle: 'Shërbimet',
    contactTitle: 'Kontakt',
    contactFallback: 'Na shkruani përmes formularit të kontaktit.',
    contactLink: 'Hap formularin',
    socialTitle: 'Na ndiqni',
    socialFallback: 'Profilet sociale do të publikohen së shpejti.',
    rights: 'Të gjitha të drejtat e rezervuara.',
    privacy: 'Politika e privatësisë',
    terms: 'Kushtet e përdorimit',
    backToTop: 'Kthehu lart',
  },

  servicesPage: {
    label: 'Shërbimet',
    title: 'Zgjidhje digjitale të ndërtuara',
    titleAccent: 'rreth biznesit tuaj.',
    text: 'Nga faqja e parë e biznesit te një dyqan online i plotë ose një strategji mujore për rrjetet sociale — zgjidhni një shërbim ose kombinoni disa prej tyre.',
    included: 'Çfarë përfshihet',
    benefits: 'Përfitimet për ju',
    suitable: 'I përshtatshëm për',
    explore: 'Shiko detajet e shërbimit',
    quote: 'Kërko ofertë për këtë shërbim',
    combineTitle: 'Nuk jeni të sigurt çfarë ju duhet?',
    combineText: 'Na tregoni ku jeni sot dhe ku doni të jeni. Ju sugjerojmë kombinimin e duhur të shërbimeve, pa detyrime.',
  },

  serviceDetail: {
    breadcrumb: 'Shërbimet',
    overview: 'Përmbledhje',
    included: 'Çfarë përfshihet',
    benefits: 'Çfarë fitoni',
    suitable: 'Për kë është',
    process: 'Si e realizojmë',
    faq: 'Pyetje të shpeshta',
    other: 'Shërbime të tjera',
    ctaTitle: 'Le ta ndërtojmë bashkë.',
    ctaText: 'Përshkruani projektin tuaj dhe ju kthejmë përgjigje me hapat e ardhshëm dhe një ofertë të qartë.',
  },

  about: {
    label: 'Rreth nesh',
    title: 'Një studio digjitale për biznese',
    titleAccent: 'që duan të rriten.',
    text: 'WebLab lindi nga një ide e thjeshtë: çdo biznes meriton një prani online që e përfaqëson me të vërtetë dhe që punon për të, jo vetëm një faqe që ekziston.',
    storyLabel: 'Historia',
    storyTitle: 'Pse “Lab”?',
    story: [
      'Një laborator është vendi ku idetë testohen, përmirësohen dhe kthehen në diçka që funksionon. Kështu e shohim edhe punën tonë.',
      'Nuk nisim nga shabllone. Nisim nga pyetjet: kush janë klientët tuaj, çfarë kërkojnë dhe çfarë duhet të ndodhë kur ju gjejnë online. Përgjigjet bëhen strukturë, dizajn dhe kod.',
      'Rezultati është një prani digjitale e menduar si një sistem — faqja, dyqani dhe rrjetet sociale flasin të njëjtën gjuhë vizuale dhe punojnë drejt të njëjtit objektiv.',
    ],
    missionLabel: 'Misioni',
    mission: 'T’u japim bizneseve mjetet digjitale që u nevojiten për t’u dukur profesionale, për t’u gjetur lehtë dhe për të fituar më shumë klientë.',
    visionLabel: 'Vizioni',
    vision: 'Të jemi partneri digjital që bizneset e zgjedhin kur duan cilësi ndërkombëtare, me komunikim të afërt dhe të kuptueshëm.',
    valuesLabel: 'Vlerat',
    valuesTitle: 'Parimet që udhëheqin çdo projekt.',
    values: [
      { title: 'Qartësi', text: 'Flasim thjesht, pa zhargon. Ju e dini gjithmonë ku është projekti dhe pse po merret çdo vendim.' },
      { title: 'Mjeshtëri', text: 'Kujdesemi për detajet që shumë i anashkalojnë: hapësirat, shpejtësinë, aksesueshmërinë dhe kodin e pastër.' },
      { title: 'Ndershmëri', text: 'Premtojmë vetëm atë që mund ta realizojmë. Afatet dhe kostot janë të qarta që në fillim.' },
      { title: 'Kuriozitet', text: 'Teknologjia ndryshon shpejt. Ne testojmë, mësojmë dhe sjellim në projektet tuaja vetëm atë që ka vlerë reale.' },
    ],
    approachLabel: 'Qasja',
    approachTitle: 'Si i qasemi projekteve digjitale.',
    approach: [
      { title: 'Biznesi para pikselëve', text: 'Çdo zgjedhje vizuale lidhet me një objektiv: besim, kontakt, shitje ose rezervim.' },
      { title: 'Mobile në radhë të parë', text: 'Dizajnojmë fillimisht për ekranin e vogël, sepse aty fillojnë shumica e vizitave.' },
      { title: 'Ndërtuar për të zgjatur', text: 'Strukturë e rregullt dhe kod i mirëmbajtshëm, që faqja të rritet pa u rindërtuar nga e para.' },
      { title: 'Bashkëpunim i hapur', text: 'Ju përfshini në momentet kyçe, që rezultati final të mos jetë surprizë, por diçka që e keni ndërtuar bashkë me ne.' },
    ],
  },

  contact: {
    label: 'Kontakt',
    title: 'Na tregoni për',
    titleAccent: 'projektin tuaj.',
    text: 'Plotësoni formularin me pak detaje. Ju kthejmë përgjigje me pyetjet e duhura, hapat e ardhshëm dhe një ofertë të qartë.',
    detailsTitle: 'Detajet e kontaktit',
    email: 'Email',
    phone: 'Telefon',
    whatsapp: 'WhatsApp',
    location: 'Vendndodhja',
    hours: 'Orari',
    detailsFallback: 'Mënyra më e shpejtë për të na kontaktuar është formulari. Çdo kërkesë lexohet nga ekipi ynë.',
    nextTitle: 'Çfarë ndodh më pas?',
    next: [
      'Lexojmë kërkesën tuaj dhe, nëse duhet, ju bëjmë disa pyetje sqaruese.',
      'Caktojmë një bisedë të shkurtër për të kuptuar objektivat.',
      'Ju dërgojmë një propozim me strukturën, afatet dhe koston.',
    ],
    form: {
      title: 'Formulari i projektit',
      name: 'Emri i plotë',
      namePh: 'p.sh. Arta Hoxha',
      email: 'Adresa email',
      emailPh: 'emri@kompania.al',
      company: 'Emri i kompanisë',
      companyPh: 'Emri i biznesit tuaj',
      optional: 'opsionale',
      service: 'Shërbimi që ju nevojitet',
      servicePh: 'Zgjidhni një shërbim',
      serviceOther: 'Diçka tjetër / nuk jam i sigurt',
      budget: 'Buxheti i parashikuar',
      budgetPh: 'Zgjidhni një gamë',
      budgets: ['Nën 500 €', '500 € – 1.500 €', '1.500 € – 3.000 €', '3.000 € – 6.000 €', 'Mbi 6.000 €', 'Ende nuk e di'],
      message: 'Përshkrimi i projektit',
      messagePh: 'Na tregoni për biznesin tuaj, çfarë doni të arrini dhe nëse keni një afat në mendje.',
      consent: 'Të dhënat përdoren vetëm për t’iu përgjigjur kërkesës suaj. Shihni',
      consentLink: 'politikën e privatësisë',
      submit: 'Dërgo kërkesën',
      sending: 'Duke dërguar…',
      required: 'E detyrueshme',
      errors: {
        name: 'Ju lutem shkruani emrin tuaj të plotë.',
        email: 'Ju lutem shkruani një adresë email të vlefshme.',
        service: 'Ju lutem zgjidhni një shërbim.',
        message: 'Ju lutem përshkruani projektin me të paktën 20 karaktere.',
        summary: 'Disa fusha kanë nevojë për vëmendje.',
      },
      successTitle: 'Faleminderit! Kërkesa juaj u dërgua.',
      successText: 'E morëm mesazhin tuaj dhe do t’ju kthejmë përgjigje sa më shpejt në adresën email që na dhatë.',
      successAgain: 'Dërgo një kërkesë tjetër',
      errorTitle: 'Mesazhi nuk u dërgua.',
      errorText: 'Ndodhi një problem gjatë dërgimit. Ju lutem provoni përsëri pas pak.',
      retry: 'Provo përsëri',
      unconfiguredTitle: 'Dërgimi online nuk është aktivizuar ende.',
      unconfiguredText: 'Formulari është gati, por ende nuk është lidhur me shërbimin e dërgimit. Mesazhi juaj nuk u dërgua.',
      unconfiguredEmail: 'Dërgoni të njëjtin mesazh me email',
    },
  },

  legal: {
    updated: 'Përditësuar së fundi',
    privacy: {
      title: 'Politika e privatësisë',
      sections: [
        {
          h: 'Kush jemi',
          p: ['Kjo faqe interneti operohet nga WebLab, studio digjitale që ofron shërbime dizajni dhe zhvillimi të faqeve të internetit, e-commerce dhe menaxhimi të rrjeteve sociale.'],
        },
        {
          h: 'Çfarë të dhënash mbledhim',
          p: [
            'Mbledhim vetëm të dhënat që na i jepni vullnetarisht përmes formularit të kontaktit: emrin, adresën email, emrin e kompanisë (opsionale), shërbimin që ju intereson, buxhetin e parashikuar (opsional) dhe përshkrimin e projektit.',
            'Kjo faqe nuk përdor cookies reklamuese apo mjete gjurmimi të palëve të treta.',
          ],
        },
        {
          h: 'Si i përdorim të dhënat',
          p: ['Të dhënat përdoren vetëm për t’iu përgjigjur kërkesës suaj, për të përgatitur një ofertë dhe për komunikimin që lidhet drejtpërdrejt me projektin tuaj. Nuk i shesim dhe nuk i ndajmë për qëllime marketingu me palë të treta.'],
        },
        {
          h: 'Përpunuesit e të dhënave',
          p: ['Mesazhet e formularit mund të përpunohen nga një shërbim i besueshëm dërgimi formularësh ose email-i, vetëm me qëllim që ato të na dorëzohen.'],
        },
        {
          h: 'Ruajtja e të dhënave',
          p: ['I ruajmë të dhënat për aq kohë sa është e nevojshme për komunikimin rreth kërkesës suaj ose sa kërkohet nga ligji.'],
        },
        {
          h: 'Të drejtat tuaja',
          p: ['Mund të kërkoni në çdo kohë qasje, korrigjim ose fshirje të të dhënave tuaja duke na kontaktuar përmes formularit ose kanaleve të kontaktit të publikuara në këtë faqe.'],
        },
      ],
    },
    terms: {
      title: 'Kushtet e përdorimit',
      sections: [
        {
          h: 'Pranimi i kushteve',
          p: ['Duke përdorur këtë faqe interneti, ju pranoni këto kushte përdorimi. Nëse nuk jeni dakord, ju lutem mos e përdorni faqen.'],
        },
        {
          h: 'Përmbajtja e faqes',
          p: [
            'Përmbajtja e kësaj faqeje ka qëllim informues dhe prezantues për shërbimet e WebLab. Ofertat, afatet dhe çmimet përfundimtare përcaktohen vetëm me marrëveshje të shkruar.',
          ],
        },
        {
          h: 'Pronësia intelektuale',
          p: ['Logoja, dizajni, tekstet dhe elementet vizuale të kësaj faqeje janë pronë e WebLab dhe nuk mund të përdoren pa leje paraprake me shkrim.'],
        },
        {
          h: 'Kufizimi i përgjegjësisë',
          p: ['Përpiqemi që informacioni në këtë faqe të jetë i saktë dhe i përditësuar, por nuk garantojmë që ai do të jetë gjithmonë i plotë apo pa gabime.'],
        },
        {
          h: 'Ndryshimet',
          p: ['WebLab mund t’i përditësojë këto kushte herë pas here. Versioni në fuqi është gjithmonë ai i publikuar në këtë faqe.'],
        },
      ],
    },
  },

  notFound: {
    code: '404',
    title: 'Ky eksperiment nuk dha rezultat.',
    text: 'Faqja që kërkuat nuk ekziston ose është zhvendosur. Le t’ju kthejmë në rrugën e duhur.',
    home: 'Kthehu në kryefaqe',
    contact: 'Na kontaktoni',
  },
}

export type Dictionary = typeof sq
