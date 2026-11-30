import type { ServiceContent, ServiceSlug } from './services'

/** English content for each service. Albanian (in services.ts) stays the primary version. */
export const servicesEn: Record<ServiceSlug, ServiceContent> = {
  'web-design': {
    title: 'Website Design & Development',
    short: 'Websites that present your business with credibility and turn visitors into enquiries.',
    headline: 'Websites that work for your business, even when you’re not there.',
    description: [
      'Your website is often the first contact a customer has with your business. Within seconds they decide whether to trust you. We design and build websites that earn that trust: clear, fast and made to look good on every screen.',
      'From a presentation site with a few sections to a corporate website with many pages, every project is built on your business’s structure, message and goals — not on a ready-made template.',
    ],
    capabilities: ['Corporate websites', 'Business presentation sites', 'Landing pages', 'Custom websites', 'Responsive development'],
    included: [
      'Analysis of goals and site structure',
      'Unique UI/UX design, approved by you before development',
      'Responsive development for phone, tablet and desktop',
      'Contact forms and clear calls to action',
      'Basic SEO: titles, descriptions, semantic structure',
      'Image and loading-speed optimization',
      'Integration with Google Maps, social media and other tools',
      'Guidance on updating content after launch',
    ],
    benefits: [
      { title: 'A professional image', text: 'A website that presents your business at the level of quality you deliver.' },
      { title: 'More enquiries', text: 'Structure and calls to action that guide visitors towards a call, a message or a quote request.' },
      { title: 'Easier to find', text: 'A clean technical foundation that helps search engines understand your site.' },
      { title: 'Ready to grow', text: 'New pages, languages or features can be added without rebuilding the site.' },
    ],
    suitable: ['Local businesses & services', 'Companies & professional offices', 'Clinics, studios & salons', 'Restaurants & tourism', 'Startups & new ventures', 'Independent professionals'],
    process: ['Discovery meeting & goals', 'Site structure & content', 'Visual design for approval', 'Development & testing', 'Launch & handover'],
    faq: [
      { q: 'How long does a website take?', a: 'It depends on the size and the content. We give you the exact timeline in the quote, once we understand the project.' },
      { q: 'Can I update the content myself?', a: 'Yes. Depending on your needs, the site can be built with a content management system and we show you how to use it.' },
      { q: 'What if I don’t have texts and photos yet?', a: 'We help you structure the content and suggest how to prepare it, so the website isn’t delayed.' },
    ],
  },

  'e-commerce': {
    title: 'E-commerce Solutions',
    short: 'Online stores built to sell: a clear catalog, convincing products and a smooth checkout.',
    headline: 'Online stores that make buying easy and selling consistent.',
    description: [
      'A successful online store is not just a list of products. It is an experience that guides the customer from discovery to payment, without unnecessary steps and without doubts.',
      'We build stores with well-organized catalogs, product pages that sell, and a simple cart and checkout. When the required services and credentials are available, we also integrate online payments.',
    ],
    capabilities: ['Online stores', 'Product catalogs', 'Shopping cart', 'Product pages', 'Checkout', 'Payment integration'],
    included: [
      'Category and product filter structure',
      'Product page design focused on conversion',
      'Optimized shopping cart and checkout',
      'Online payment integration (when the service and credentials are available)',
      'Delivery options, cash on delivery and order notifications',
      'Panel for managing products and orders',
      'Optimization for phones, where most purchases happen',
      'Basic SEO for categories and products',
    ],
    benefits: [
      { title: 'Sell 24/7', text: 'Your store stays open even when your physical shop is closed.' },
      { title: 'Friction-free buying', text: 'Fewer steps to payment means fewer abandoned carts.' },
      { title: 'Simple management', text: 'Add products, change prices and track orders without technical knowledge.' },
      { title: 'A stronger brand', text: 'A store with a clear identity builds more trust than a simple social media profile.' },
    ],
    suitable: ['Retail shops', 'Fashion & accessories brands', 'Cosmetics & natural products', 'Artisan food & drinks', 'Furniture & home decor', 'Businesses selling only on social media'],
    process: ['Product & customer analysis', 'Catalog structure', 'Store design', 'Development, payments & delivery', 'Order testing & launch'],
    faq: [
      { q: 'Which payment methods can I use?', a: 'It depends on your country and bank. We can integrate card payments through the available providers, as well as cash on delivery.' },
      { q: 'Can I manage the products myself?', a: 'Yes. The store comes with an admin panel where you add products, photos and prices and track orders.' },
      { q: 'I have many products. Can we import them?', a: 'Yes, in most cases products can be imported from an Excel or CSV file.' },
    ],
  },

  'social-media': {
    title: 'Social Media Management',
    short: 'A consistent presence on Instagram and Facebook, with content that looks professional and speaks to your audience.',
    headline: 'Social media with a strategy, a clear style and a steady rhythm.',
    description: [
      'Social media is your everyday shop window. When posts are random or lack identity, the brand loses credibility. When they are planned and consistent, they build recognition and trust.',
      'We manage your Instagram and Facebook with a clear content plan, creative design for posts and stories, and a visual language that connects with your website.',
    ],
    capabilities: ['Instagram & Facebook', 'Content planning', 'Post & story design', 'Visual consistency', 'Social strategy', 'Audience engagement'],
    included: [
      'Analysis of current profiles and competitors',
      'Content strategy and monthly calendar',
      'Creative design for posts, carousels and stories',
      'Visual templates aligned with your brand identity',
      'Captions and hashtags',
      'Publishing and scheduling posts',
      'Comment and message management, as agreed',
      'Monthly performance report with recommendations',
    ],
    benefits: [
      { title: 'Time saved', text: 'You focus on your business; we make sure your profile stays active and consistent.' },
      { title: 'A recognizable identity', text: 'Colors, typography and style that make your brand stand out in the feed.' },
      { title: 'A more engaged audience', text: 'Content designed for the people you want to reach, not just posting to stay active.' },
      { title: 'Data-driven decisions', text: 'Simple reports that show what works and what to improve.' },
    ],
    suitable: ['Restaurants, cafés & pizzerias', 'Beauty & aesthetics salons', 'Fashion & cosmetics brands', 'Gyms & fitness studios', 'Hotels & tourism', 'Growing local businesses'],
    process: ['Profile audit', 'Strategy & visual identity', 'Content calendar', 'Creation & publishing', 'Reporting & optimization'],
    faq: [
      { q: 'How many posts per month are included?', a: 'Packages are tailored to your needs. The number of posts and stories is agreed with you in the quote.' },
      { q: 'Do I approve posts before they go live?', a: 'Yes. The monthly calendar is shared with you for approval before anything is published.' },
      { q: 'Do you also manage paid ads?', a: 'We can help with simple ad campaigns, based on your goals and budget.' },
    ],
  },

  'digital-solutions': {
    title: 'Digital Solutions',
    short: 'Redesign, maintenance, speed and basic SEO for websites that need to perform better.',
    headline: 'Your website exists. Now let’s make it perform.',
    description: [
      'Many businesses have a website that once worked, but today looks dated, loads slowly or can’t be found on Google. You don’t always need to start from scratch.',
      'We analyze your existing website, find what is holding it back and improve it: from a full redesign to speed optimization, regular maintenance and SEO basics.',
    ],
    capabilities: ['Website redesign', 'Maintenance', 'Performance optimization', 'Basic SEO', 'Digital brand presence'],
    included: [
      'Audit of the existing site: design, speed, structure, SEO',
      'Full or partial website redesign',
      'Speed and image optimization',
      'Security updates, backups and monitoring',
      'Google Search Console and Google Business Profile setup',
      'Basic optimization of titles, descriptions and structure',
      'Ongoing changes and improvements as needed',
      'Advice on your brand’s digital presence',
    ],
    benefits: [
      { title: 'A faster website', text: 'Visitors don’t wait. A fast website keeps more people and ranks better.' },
      { title: 'Peace of mind', text: 'Updates, backups and regular checks, without you having to think about them.' },
      { title: 'Better visibility', text: 'SEO basics and a Google business profile help local customers find you.' },
      { title: 'Investment protected', text: 'We improve what you have, without throwing away previous work when it isn’t necessary.' },
    ],
    suitable: ['Businesses with a dated website', 'Websites that load slowly', 'Businesses not found on Google', 'Companies without a technical team', 'Brands refreshing their image', 'Websites that need maintenance'],
    process: ['Audit & diagnosis', 'Prioritized improvement plan', 'Implementing changes', 'Measuring & testing', 'Ongoing maintenance'],
    faq: [
      { q: 'Can you improve a website you didn’t build?', a: 'Yes. We start with an audit and tell you whether it is worth improving or rebuilding.' },
      { q: 'What does maintenance include?', a: 'Updates, backups, security checks and small content changes, depending on the package you choose.' },
      { q: 'Do you guarantee first place on Google?', a: 'No — and nobody can honestly guarantee it. We build the technical foundation and structure that make your website easier to find.' },
    ],
  },
}
