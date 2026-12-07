import type { Dictionary } from './sq'

/** English UI dictionary. Must match the shape of the Albanian one (`Dictionary`). */
export const en: Dictionary = {
  meta: {
    defaultTitle: 'WebLab — Your ideas. Our digital expertise.',
    defaultDescription:
      'WebLab is a digital studio that builds websites and online stores and manages social media for businesses that want to grow.',
    home: {
      title: 'Web Design & Website Development in {region} | WebLab',
      description:
        'WebLab builds professional websites and online stores and manages social media for businesses in {region}. Modern, fast and built to be found on Google.',
    },
    services: {
      title: 'Web Design, E-commerce & Social Media Services | WebLab',
      description:
        'Website design and development, online stores, social media management, redesign, maintenance and SEO — digital solutions tailored to your business.',
    },
    about: {
      title: 'About WebLab — Web Design Studio in {region}',
      description: 'WebLab is a digital studio in {region} that helps businesses grow with well-crafted websites, online stores and social media.',
    },
    contact: {
      title: 'Contact — Get a Quote for Your Website | WebLab',
      description: 'Tell us about your project — a website, an online store or social media. We will reply with the next steps and a clear quote.',
    },
    privacy: { title: 'Privacy Policy | WebLab', description: 'How WebLab collects, uses and protects the information you share with us through the contact form.' },
    terms: { title: 'Terms of Use | WebLab', description: 'Terms of use for the WebLab website: content, intellectual property and limitation of liability.' },
    notFound: { title: 'Page Not Found | WebLab', description: 'The page you are looking for does not exist or has been moved.' },
  },

  common: {
    skipToContent: 'Skip to content',
    learnMore: 'Learn more',
    viewAllServices: 'All services',
    requestQuote: 'Get a quote',
    letsTalk: 'Let’s talk',
    close: 'Close',
    menu: 'Menu',
    language: 'Language',
    homeAria: 'WebLab — Home',
    breadcrumb: 'Breadcrumb',
    taglineA: 'Your ideas.',
    taglineB: 'Our digital expertise.',
  },

  nav: {
    home: 'Home',
    services: 'Services',
    about: 'About us',
    contact: 'Contact',
    cta: 'Get a quote',
    mainLabel: 'Main navigation',
    mobileTagline: 'Your ideas. Our digital expertise.',
  },

  hero: {
    eyebrow: 'Web design · Websites · E-commerce',
    note: 'Websites, online stores and social media for businesses that want to grow.',
    titleLead: 'We build digital experiences',
    titleAccent: 'that grow businesses.',
    text: 'From websites that represent your business with confidence, to online stores that sell and strategic social media management — we help you build a stronger digital presence.',
    primary: 'Start your project',
    secondary: 'Explore our services',
    pillars: ['Websites', 'Online stores', 'Social media', 'Maintenance & SEO'],
  },

  intro: {
    label: 'Why WebLab exists',
    title: 'More than just a website.',
    titleAccent: 'A digital advantage.',
    lead: 'Your customers look you up online before they call. What they find there decides whether they choose you.',
    body: 'WebLab helps businesses establish, improve and grow their online presence. We bring design, technology and communication together into one system, where every part has a purpose: turning visitors into customers.',
    pillars: [
      { k: 'We establish', v: 'A professional digital foundation for businesses starting from scratch, or that want to do it properly from day one.' },
      { k: 'We improve', v: 'Redesign, speed and a clearer structure for websites that are no longer delivering the results they should.' },
      { k: 'We grow', v: 'Social media, content and ongoing optimization that keep your brand visible.' },
    ],
  },

  servicesSection: {
    label: 'Services',
    title: 'What we do',
    text: 'Four areas, one goal: a digital presence that works for your business every day.',
    capabilities: 'Includes',
  },

  whySection: {
    label: 'Why WebLab',
    title: 'Why businesses choose WebLab',
    text: 'We don’t sell templates. We build solutions that fit your business and can grow along with it.',
    items: [
      { title: 'Tailored solutions', text: 'Every project starts from your goals, not from a ready-made template. Structure, features and style are built for you.' },
      { title: 'Modern, responsive design', text: 'Websites that look and work equally well on phones, tablets and desktops — because that is where your customers are.' },
      { title: 'User-focused experiences', text: 'Clear navigation, well-organized content and calls to action placed exactly where visitors look for them.' },
      { title: 'Professional communication', text: 'Clear timelines, regular updates and one point of contact who knows your project closely.' },
      { title: 'Performance-oriented development', text: 'Clean code, optimized images and fast loading — for your visitors and for search engines.' },
      { title: 'Ongoing support', text: 'We don’t disappear after launch. Maintenance, updates and improvements whenever your business needs them.' },
    ],
  },

  processSection: {
    label: 'Process',
    title: 'From idea to launch, step by step.',
    text: 'A clear process means fewer surprises, faster decisions and a result you know well before it goes live.',
    steps: [
      { n: '01', title: 'Discovery', text: 'Understanding your business, your customers and the goals the project needs to reach.' },
      { n: '02', title: 'Strategy', text: 'Planning the structure, functionality and visual direction.' },
      { n: '03', title: 'Design', text: 'Creating the website’s UI/UX and visual identity, ready for your approval.' },
      { n: '04', title: 'Development', text: 'Turning the approved design into a working website.' },
      { n: '05', title: 'Testing & launch', text: 'Testing responsiveness, performance and functionality before going live.' },
      { n: '06', title: 'Support', text: 'Providing maintenance and improvements whenever needed.' },
    ],
  },

  faqSection: {
    label: 'Questions',
    title: 'Before you write to us',
    items: [
      { q: 'How much does a website cost?', a: 'We don’t have a fixed price list. A presentation site with a few sections and an online store with hundreds of products are not the same job. Once you tell us about your project, we send you a clear quote.' },
      { q: 'How long does it take?', a: 'It depends on the size of the project and on how ready the content is. We give you an exact timeline in the quote, before we start.' },
      { q: 'What happens after I send the form?', a: 'We read your request, ask the questions we need answered and send you a proposal with the structure, timeline and cost. No obligation.' },
      { q: 'Do I need to replace my current website?', a: 'Not always. Often a redesign, or improving speed and structure, is enough. We look at your site first and tell you honestly what is worth doing.' },
      { q: 'Can I update the website myself later?', a: 'Yes. We can build it with a simple content panel and show you how to use it. If you prefer, we take care of maintenance for you.' },
    ],
  },

  cta: {
    label: 'Next step',
    title: 'Ready to build something great?',
    text: 'Let’s turn your idea into a powerful digital experience.',
    button: 'Let’s talk',
    note: 'We reply with the next steps and a clear quote, with no obligation.',
  },

  footer: {
    description: 'A digital studio for websites, online stores and social media management. We build digital presences that help businesses grow.',
    navTitle: 'Navigation',
    servicesTitle: 'Services',
    contactTitle: 'Contact',
    contactFallback: 'Write to us through the contact form.',
    contactLink: 'Open the form',
    socialTitle: 'Follow us',
    socialFallback: 'Our social profiles are coming soon.',
    rights: 'All rights reserved.',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    backToTop: 'Back to top',
  },

  servicesPage: {
    label: 'Services',
    title: 'Digital solutions built',
    titleAccent: 'around your business.',
    text: 'From your first business website to a complete online store or a monthly social media strategy — choose one service or combine several.',
    included: 'What’s included',
    benefits: 'Benefits for you',
    suitable: 'Suitable for',
    explore: 'View service details',
    quote: 'Get a quote for this service',
    combineTitle: 'Not sure what you need?',
    combineText: 'Tell us where you are today and where you want to be. We’ll suggest the right combination of services, with no obligation.',
  },

  serviceDetail: {
    breadcrumb: 'Services',
    overview: 'Overview',
    included: 'What’s included',
    benefits: 'What you get',
    suitable: 'Who it’s for',
    process: 'How we deliver it',
    faq: 'Frequently asked questions',
    other: 'Other services',
    ctaTitle: 'Let’s build it together.',
    ctaText: 'Describe your project and we’ll reply with the next steps and a clear quote.',
  },

  about: {
    label: 'About us',
    title: 'A digital studio for businesses',
    titleAccent: 'that want to grow.',
    text: 'WebLab was born from a simple idea: every business deserves an online presence that truly represents it and works for it — not just a website that exists.',
    storyLabel: 'Our story',
    storyTitle: 'Why “Lab”?',
    story: [
      'A laboratory is where ideas are tested, refined and turned into something that works. That is how we see our work, too.',
      'We don’t start from templates. We start from questions: who your customers are, what they are looking for and what should happen when they find you online. The answers become structure, design and code.',
      'The result is a digital presence designed as a system — your website, your store and your social media speak the same visual language and work towards the same goal.',
    ],
    missionLabel: 'Mission',
    mission: 'To give businesses the digital tools they need to look professional, be easy to find and win more customers.',
    visionLabel: 'Vision',
    vision: 'To be the digital partner businesses choose when they want international quality with close, understandable communication.',
    valuesLabel: 'Values',
    valuesTitle: 'The principles behind every project.',
    values: [
      { title: 'Clarity', text: 'We speak plainly, without jargon. You always know where the project stands and why each decision is made.' },
      { title: 'Craft', text: 'We care about the details many overlook: spacing, speed, accessibility and clean code.' },
      { title: 'Honesty', text: 'We only promise what we can deliver. Timelines and costs are clear from the start.' },
      { title: 'Curiosity', text: 'Technology moves fast. We test, learn and bring to your project only what has real value.' },
    ],
    approachLabel: 'Approach',
    approachTitle: 'How we approach digital projects.',
    approach: [
      { title: 'Business before pixels', text: 'Every visual choice is tied to a goal: trust, contact, sales or bookings.' },
      { title: 'Mobile first', text: 'We design for the small screen first, because that is where most visits begin.' },
      { title: 'Built to last', text: 'A solid structure and maintainable code, so the website can grow without being rebuilt from scratch.' },
      { title: 'Open collaboration', text: 'You are involved at the key moments, so the final result is not a surprise but something we built together.' },
    ],
  },

  contact: {
    label: 'Contact',
    title: 'Tell us about',
    titleAccent: 'your project.',
    text: 'Fill in the form with a few details. We’ll get back to you with the right questions, the next steps and a clear quote.',
    detailsTitle: 'Contact details',
    email: 'Email',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    location: 'Location',
    hours: 'Hours',
    detailsFallback: 'The fastest way to reach us is the form. Every request is read by our team.',
    nextTitle: 'What happens next?',
    next: [
      'We read your request and, if needed, ask a few clarifying questions.',
      'We schedule a short call to understand your goals.',
      'We send you a proposal with the structure, timeline and cost.',
    ],
    form: {
      title: 'Project form',
      name: 'Full name',
      namePh: 'e.g. Arta Hoxha',
      email: 'Email address',
      emailPh: 'name@company.com',
      company: 'Company name',
      companyPh: 'Your business name',
      optional: 'optional',
      service: 'Service you need',
      servicePh: 'Choose a service',
      serviceOther: 'Something else / not sure',
      budget: 'Estimated budget',
      budgetPh: 'Choose a range',
      budgets: ['Under €500', '€500 – €1,500', '€1,500 – €3,000', '€3,000 – €6,000', 'Over €6,000', 'Not sure yet'],
      message: 'Project description',
      messagePh: 'Tell us about your business, what you want to achieve and whether you have a deadline in mind.',
      consent: 'Your details are only used to reply to your request. See our',
      consentLink: 'privacy policy',
      submit: 'Send request',
      sending: 'Sending…',
      required: 'Required',
      errors: {
        name: 'Please enter your full name.',
        email: 'Please enter a valid email address.',
        service: 'Please choose a service.',
        message: 'Please describe your project in at least 20 characters.',
        summary: 'Some fields need your attention.',
      },
      successTitle: 'Thank you! Your request has been sent.',
      successText: 'We received your message and will reply as soon as possible to the email address you gave us.',
      successAgain: 'Send another request',
      errorTitle: 'Your message was not sent.',
      errorText: 'Something went wrong while sending. Please try again in a moment.',
      retry: 'Try again',
      unconfiguredTitle: 'Online sending is not active yet.',
      unconfiguredText: 'The form is ready but not yet connected to a sending service. Your message was not sent.',
      unconfiguredEmail: 'Send the same message by email',
    },
  },

  legal: {
    updated: 'Last updated',
    privacy: {
      title: 'Privacy policy',
      sections: [
        {
          h: 'Who we are',
          p: ['This website is operated by WebLab, a digital studio offering website design and development, e-commerce and social media management services.'],
        },
        {
          h: 'What information we collect',
          p: [
            'We only collect the information you voluntarily give us through the contact form: your name, email address, company name (optional), the service you are interested in, your estimated budget (optional) and your project description.',
            'This website does not use advertising cookies or third-party tracking tools.',
          ],
        },
        {
          h: 'How we use your information',
          p: ['Your information is only used to reply to your request, prepare a quote and communicate with you directly about your project. We do not sell it or share it with third parties for marketing purposes.'],
        },
        {
          h: 'Data processors',
          p: ['Form messages may be processed by a trusted form-delivery or email service, solely so that they can be delivered to us.'],
        },
        {
          h: 'Data retention',
          p: ['We keep your information for as long as needed to communicate about your request, or as required by law.'],
        },
        {
          h: 'Your rights',
          p: ['You can request access to, correction of or deletion of your information at any time by contacting us through the form or the contact channels published on this website.'],
        },
      ],
    },
    terms: {
      title: 'Terms of use',
      sections: [
        {
          h: 'Acceptance of terms',
          p: ['By using this website, you accept these terms of use. If you do not agree, please do not use the website.'],
        },
        {
          h: 'Website content',
          p: ['The content of this website is for information and presentation of WebLab’s services. Final offers, timelines and prices are only defined in a written agreement.'],
        },
        {
          h: 'Intellectual property',
          p: ['The logo, design, texts and visual elements of this website are the property of WebLab and may not be used without prior written permission.'],
        },
        {
          h: 'Limitation of liability',
          p: ['We make every effort to keep the information on this website accurate and up to date, but we do not guarantee that it is always complete or free of errors.'],
        },
        {
          h: 'Changes',
          p: ['WebLab may update these terms from time to time. The version in force is always the one published on this website.'],
        },
      ],
    },
  },

  notFound: {
    code: '404',
    title: 'This experiment didn’t work out.',
    text: 'The page you are looking for doesn’t exist or has been moved. Let’s get you back on track.',
    home: 'Back to home',
    contact: 'Contact us',
  },
}
