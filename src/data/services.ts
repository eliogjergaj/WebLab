import type { Localized } from '../i18n'
import { servicesEn } from './services.en'

export type ServiceSlug = 'web-design' | 'e-commerce' | 'social-media' | 'digital-solutions'

export interface ServiceContent {
  /** Short name used in nav, footer, form */
  title: string
  /** Google title (≈50–60 chars) and description (≈140–160 chars) */
  seoTitle: string
  seoDescription: string
  /** One-line value statement (home cards) */
  short: string
  /** Large headline on the service pages */
  headline: string
  /** Paragraphs for the overview */
  description: string[]
  /** 4–6 short capability tags (home + overview) */
  capabilities: string[]
  included: string[]
  benefits: { title: string; text: string }[]
  suitable: string[]
  process: string[]
  faq: { q: string; a: string }[]
}

export interface Service {
  slug: ServiceSlug
  index: string
  content: Localized<ServiceContent>
}

export const services: Service[] = [
  {
    slug: 'web-design',
    index: '01',
    content: {
      sq: {
        title: 'Dizajn & Zhvillim Faqesh Interneti',
        seoTitle: 'Krijim Faqesh Interneti & Web Design | WebLab',
        seoDescription: 'Dizajn dhe zhvillim faqesh interneti për biznese: faqe korporative, prezantuese dhe landing pages, responsive, të shpejta dhe të optimizuara për Google.',
        short: 'Faqe interneti që e prezantojnë biznesin tuaj me besueshmëri dhe i kthejnë vizitorët në kontakte.',
        headline: 'Faqe interneti që punojnë për biznesin tuaj, edhe kur ju nuk jeni aty.',
        description: [
          'Faqja juaj e internetit është shpesh kontakti i parë që një klient ka me biznesin tuaj. Në pak sekonda ai vendos nëse ju beson. Ne dizajnojmë dhe ndërtojmë faqe që e fitojnë këtë besim: të qarta, të shpejta dhe të menduara për t’u dukur mirë në çdo ekran.',
          'Nga një faqe prezantuese me disa seksione te një faqe korporative me shumë nënfaqe, çdo projekt ndërtohet mbi strukturën, mesazhin dhe objektivat e biznesit tuaj — jo mbi një shabllon të gatshëm.',
        ],
        capabilities: ['Faqe korporative', 'Faqe prezantuese biznesi', 'Landing pages', 'Faqe të personalizuara', 'Zhvillim responsive'],
        included: [
          'Analizë e objektivave dhe e strukturës së faqes',
          'Dizajn UI/UX unik, i miratuar nga ju para zhvillimit',
          'Zhvillim responsive për telefon, tablet dhe desktop',
          'Formularë kontakti dhe thirrje për veprim të qarta',
          'Optimizim bazë SEO: tituj, përshkrime, strukturë semantike',
          'Optimizim i imazheve dhe i shpejtësisë së ngarkimit',
          'Lidhje me Google Maps, rrjetet sociale dhe mjete të tjera',
          'Udhëzim për përditësimin e përmbajtjes pas lançimit',
        ],
        benefits: [
          { title: 'Imazh profesional', text: 'Një faqe që e paraqet biznesin tuaj në nivelin e cilësisë që ofroni.' },
          { title: 'Më shumë kontakte', text: 'Struktura dhe thirrjet për veprim udhëheqin vizitorin drejt telefonatës, mesazhit ose kërkesës për ofertë.' },
          { title: 'Gjetje më e lehtë', text: 'Bazë teknike e pastër që i ndihmon motorët e kërkimit ta kuptojnë faqen tuaj.' },
          { title: 'Gati për rritje', text: 'Nënfaqe, gjuhë të reja ose funksione shtesë mund të shtohen pa e rindërtuar faqen.' },
        ],
        suitable: ['Biznese vendore & shërbime', 'Kompani & zyra profesionale', 'Klinika, studio & salone', 'Restorante & turizëm', 'Startup-e & projekte të reja', 'Profesionistë të pavarur'],
        process: ['Takim zbulimi & objektiva', 'Struktura e faqes & përmbajtja', 'Dizajni vizual për miratim', 'Zhvillimi & testimi', 'Lançimi & udhëzimi'],
        faq: [
          { q: 'Sa kohë duhet për një faqe interneti?', a: 'Varet nga madhësia dhe përmbajtja. Afatin e saktë jua japim në ofertë, pasi të kuptojmë projektin.' },
          { q: 'A mund ta përditësoj vetë përmbajtjen?', a: 'Po. Në varësi të nevojave, faqja mund të ndërtohet me një sistem menaxhimi përmbajtjeje dhe ju tregojmë si ta përdorni.' },
          { q: 'Po nëse nuk kam ende tekste dhe foto?', a: 'Ju ndihmojmë të strukturoni përmbajtjen dhe ju sugjerojmë si ta përgatitni, që faqja të mos vonohet.' },
        ],
      },
    },
  },
  {
    slug: 'e-commerce',
    index: '02',
    content: {
      sq: {
        title: 'Zgjidhje E-commerce',
        seoTitle: 'Krijim Dyqani Online (E-commerce) | WebLab',
        seoDescription: 'Dyqane online me katalog produktesh, shportë, checkout të thjeshtë dhe pagesa online. Të ndërtuara për të shitur, në telefon dhe në desktop.',
        short: 'Dyqane online të ndërtuara për të shitur: katalog i qartë, produkte bindëse dhe blerje pa pengesa.',
        headline: 'Dyqane online që e bëjnë blerjen të lehtë dhe shitjen të vazhdueshme.',
        description: [
          'Një dyqan online i suksesshëm nuk është vetëm një listë produktesh. Është një përvojë që e udhëheq klientin nga zbulimi te pagesa, pa hapa të panevojshëm dhe pa dyshime.',
          'Ndërtojmë dyqane me katalogë të organizuar mirë, faqe produktesh që shesin, shportë dhe proces pagese të thjeshtë. Kur shërbimet dhe kredencialet e nevojshme janë në dispozicion, integrojmë edhe pagesat online.',
        ],
        capabilities: ['Dyqane online', 'Katalogë produktesh', 'Shportë blerjeje', 'Faqe produktesh', 'Proces pagese', 'Integrim pagesash'],
        included: [
          'Strukturë e kategorive dhe e filtrave të produkteve',
          'Dizajn i faqeve të produkteve me fokus te konvertimi',
          'Shportë blerjeje dhe proces pagese i optimizuar',
          'Integrim i pagesave online (kur shërbimi dhe kredencialet janë në dispozicion)',
          'Opsione dërgese, pagesë në dorëzim dhe njoftime porosie',
          'Panel për menaxhimin e produkteve dhe porosive',
          'Optimizim për telefon, ku ndodhin shumica e blerjeve',
          'SEO bazë për kategori dhe produkte',
        ],
        benefits: [
          { title: 'Shitje 24/7', text: 'Dyqani juaj është i hapur edhe kur dyqani fizik është i mbyllur.' },
          { title: 'Blerje pa pengesa', text: 'Më pak hapa deri te pagesa do të thotë më pak shporta të braktisura.' },
          { title: 'Menaxhim i thjeshtë', text: 'Shtoni produkte, ndryshoni çmime dhe ndiqni porositë pa njohuri teknike.' },
          { title: 'Markë më e fortë', text: 'Një dyqan me identitet të qartë ndërton besim më shumë se një profil i thjeshtë në rrjete sociale.' },
        ],
        suitable: ['Dyqane me pakicë', 'Marka mode & aksesorësh', 'Kozmetikë & produkte natyrale', 'Ushqime & pije artizanale', 'Mobilje & dekor shtëpie', 'Biznese që shesin vetëm në rrjete sociale'],
        process: ['Analizë e produkteve & klientëve', 'Struktura e katalogut', 'Dizajni i dyqanit', 'Zhvillimi, pagesat & dërgesat', 'Testim porosish & lançim'],
        faq: [
          { q: 'Cilat metoda pagese mund të përdor?', a: 'Varet nga vendi dhe banka juaj. Mund të integrojmë pagesa me kartë përmes ofruesve të disponueshëm, si dhe pagesë në dorëzim.' },
          { q: 'A mund t’i menaxhoj vetë produktet?', a: 'Po. Dyqani vjen me panel administrimi ku shtoni produkte, foto, çmime dhe ndiqni porositë.' },
          { q: 'Kam shumë produkte. A mund t’i importojmë?', a: 'Po, në shumicën e rasteve produktet mund të importohen nga një skedar Excel ose CSV.' },
        ],
      },
    },
  },
  {
    slug: 'social-media',
    index: '03',
    content: {
      sq: {
        title: 'Menaxhim i Rrjeteve Sociale',
        seoTitle: 'Menaxhim i Rrjeteve Sociale (Instagram & Facebook) | WebLab',
        seoDescription: 'Menaxhim profesional i Instagram dhe Facebook: strategji, kalendar përmbajtjeje, dizajn postimesh dhe stories, si dhe raport mujor me rezultatet.',
        short: 'Prani e qëndrueshme në Instagram dhe Facebook, me përmbajtje që duket profesionale dhe flet me audiencën tuaj.',
        headline: 'Rrjete sociale me strategji, stil të qartë dhe ritëm të qëndrueshëm.',
        description: [
          'Rrjetet sociale janë vitrina juaj e përditshme. Kur postimet janë të rastësishme ose pa identitet, marka humbet besueshmëri. Kur janë të planifikuara dhe konsistente, ato ndërtojnë njohje dhe besim.',
          'Menaxhojmë Instagram-in dhe Facebook-un tuaj me një plan të qartë përmbajtjeje, dizajn kreativ për postime dhe stories dhe një gjuhë vizuale që lidhet me faqen tuaj të internetit.',
        ],
        capabilities: ['Instagram & Facebook', 'Planifikim përmbajtjeje', 'Dizajn postimesh & stories', 'Konsistencë vizuale', 'Strategji sociale', 'Angazhim audience'],
        included: [
          'Analizë e profileve aktuale dhe e konkurrencës',
          'Strategji përmbajtjeje dhe kalendar mujor',
          'Dizajn kreativ për postime, karusele dhe stories',
          'Shabllone vizuale në përputhje me identitetin e markës',
          'Shkrim i përshkrimeve (captions) dhe hashtag-eve',
          'Publikim dhe planifikim i postimeve',
          'Menaxhim i komenteve dhe mesazheve sipas marrëveshjes',
          'Raport mujor me performancën dhe sugjerime',
        ],
        benefits: [
          { title: 'Kohë e kursyer', text: 'Ju fokusoheni te biznesi, ne kujdesemi që profili të jetë aktiv dhe i rregullt.' },
          { title: 'Identitet i njohur', text: 'Ngjyra, tipografi dhe stil që e bëjnë markën tuaj të dallueshme në feed.' },
          { title: 'Audiencë më e angazhuar', text: 'Përmbajtje e menduar për njerëzit që doni të arrini, jo vetëm postime për të qenë aktivë.' },
          { title: 'Vendime me të dhëna', text: 'Raporte të thjeshta që tregojnë çfarë funksionon dhe çfarë duhet përmirësuar.' },
        ],
        suitable: ['Restorante, kafene & piceri', 'Salone bukurie & estetikë', 'Marka mode & kozmetike', 'Palestra & studio fitnesi', 'Hotele & turizëm', 'Biznese vendore në rritje'],
        process: ['Auditim i profileve', 'Strategji & identitet vizual', 'Kalendar përmbajtjeje', 'Krijim & publikim', 'Raportim & optimizim'],
        faq: [
          { q: 'Sa postime në muaj përfshihen?', a: 'Paketat përshtaten sipas nevojave. Numri i postimeve dhe stories përcaktohet bashkë me ju në ofertë.' },
          { q: 'A i miratoj postimet para publikimit?', a: 'Po. Kalendari mujor ndahet me ju për miratim përpara se postimet të publikohen.' },
          { q: 'A menaxhoni edhe reklamat me pagesë?', a: 'Mund t’ju ndihmojmë me fushata të thjeshta reklamuese, sipas objektivave dhe buxhetit tuaj.' },
        ],
      },
    },
  },
  {
    slug: 'digital-solutions',
    index: '04',
    content: {
      sq: {
        title: 'Zgjidhje Digjitale',
        seoTitle: 'Ridizajn, Mirëmbajtje & SEO për Faqe Interneti | WebLab',
        seoDescription: 'Ridizajn faqesh interneti, optimizim shpejtësie, mirëmbajtje e rregullt dhe SEO bazë, që faqja juaj të duket mirë dhe të gjendet në Google.',
        short: 'Ridizajn, mirëmbajtje, shpejtësi dhe SEO bazë për faqe që duhet të performojnë më mirë.',
        headline: 'Faqja juaj ekziston. Tani le ta bëjmë të performojë.',
        description: [
          'Shumë biznese kanë një faqe interneti që dikur funksiononte, por sot duket e vjetër, ngarkohet ngadalë ose nuk gjendet në Google. Nuk keni gjithmonë nevojë të nisni nga zero.',
          'Analizojmë faqen tuaj ekzistuese, gjejmë çfarë e pengon dhe e përmirësojmë: nga një ridizajn i plotë te optimizimi i shpejtësisë, mirëmbajtja e rregullt dhe bazat e SEO-së.',
        ],
        capabilities: ['Ridizajn faqesh', 'Mirëmbajtje', 'Optimizim performance', 'SEO bazë', 'Prani digjitale e markës'],
        included: [
          'Auditim i faqes ekzistuese: dizajn, shpejtësi, strukturë, SEO',
          'Ridizajn i plotë ose i pjesshëm i faqes',
          'Optimizim i shpejtësisë dhe i imazheve',
          'Përditësime sigurie, kopje rezervë dhe monitorim',
          'Konfigurim i Google Search Console dhe Google Business Profile',
          'Optimizim bazë i titujve, përshkrimeve dhe strukturës',
          'Ndryshime dhe përmirësime të vazhdueshme sipas nevojës',
          'Këshillim për praninë digjitale të markës',
        ],
        benefits: [
          { title: 'Faqe më e shpejtë', text: 'Vizitorët nuk presin. Një faqe e shpejtë mban më shumë njerëz dhe renditet më mirë.' },
          { title: 'Qetësi', text: 'Përditësime, kopje rezervë dhe kontrolle të rregullta, pa pasur nevojë të mendoni ju për to.' },
          { title: 'Dukshmëri më e mirë', text: 'Bazat e SEO-së dhe profili i biznesit në Google ju ndihmojnë të gjendeni nga klientët vendorë.' },
          { title: 'Investim i ruajtur', text: 'Përmirësojmë atë që keni, pa e hedhur poshtë punën e mëparshme kur nuk është e nevojshme.' },
        ],
        suitable: ['Biznese me faqe të vjetruar', 'Faqe që ngarkohen ngadalë', 'Biznese që nuk gjenden në Google', 'Kompani pa ekip teknik', 'Marka që po rinovojnë imazhin', 'Faqe që kanë nevojë për mirëmbajtje'],
        process: ['Auditim & diagnozë', 'Plan përmirësimi me prioritete', 'Zbatim i ndryshimeve', 'Matje & testim', 'Mirëmbajtje e vazhdueshme'],
        faq: [
          { q: 'A mund ta përmirësoni një faqe që nuk e keni ndërtuar ju?', a: 'Po. Fillimisht bëjmë një auditim dhe ju tregojmë nëse ia vlen ta përmirësojmë apo ta rindërtojmë.' },
          { q: 'Çfarë përfshin mirëmbajtja?', a: 'Përditësime, kopje rezervë, kontrolle sigurie dhe ndryshime të vogla përmbajtjeje, sipas paketës që zgjidhni.' },
          { q: 'A garantoni vendin e parë në Google?', a: 'Jo, dhe askush nuk mund ta garantojë me ndershmëri. Ne ndërtojmë bazën teknike dhe strukturën që e bëjnë faqen tuaj më të gjetshme.' },
        ],
      },
    },
  },
]

// Attach English content (kept in its own file for easier translation)
for (const s of services) s.content.en = servicesEn[s.slug]

export const getService = (slug: string | undefined) => services.find((s) => s.slug === slug)
