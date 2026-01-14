import 'dotenv/config'
import { prisma } from '../src/lib/prisma'

async function main() {
  console.log('🌱 Starting seed...')

  // Clear existing data
  console.log('🗑️  Clearing existing data...')
  await prisma.shop.deleteMany()
  await prisma.blog.deleteMany()
  await prisma.portfolio.deleteMany()

  // Portfolio data
  const portfolios = [
    {
      title: 'Apple',
      slug: 'apple',
      image: '/src/assets/01bccdba6b364aaed5f22f442c4b0001b5cdf84f.png',
      description: 'Brand identity and digital design for Apple',
      fullDescription: 'A comprehensive brand identity project for Apple, focusing on modern design principles and user experience. This project involved creating a cohesive visual language across multiple digital platforms, ensuring consistency and brand recognition.',
      category: 'Brand Identity',
      tags: ['Branding', 'Digital Design', 'UI/UX'],
      date: new Date('2024-01-15'),
      client: 'Apple Inc.',
      services: ['Brand Identity', 'UI/UX Design', 'Digital Strategy'],
      gallery: [],
      link: 'https://apple.com',
    },
    {
      title: 'Humanrace™',
      slug: 'humanrace',
      image: '/src/assets/9cc92a06fb7d3eba59790c8b57e09a8a250e4136.png',
      description: 'Creative direction and brand development for Humanrace',
      fullDescription: 'Leading the creative direction for Humanrace, a lifestyle brand focused on wellness and sustainability. The project encompassed brand strategy, visual identity, and digital presence, creating a distinctive brand voice in the competitive wellness market.',
      category: 'Brand Identity',
      tags: ['Branding', 'Creative Direction', 'Wellness'],
      date: new Date('2024-03-20'),
      client: 'Humanrace',
      services: ['Brand Strategy', 'Creative Direction', 'Visual Identity'],
      gallery: [],
      link: 'https://humanrace.com',
    },
    {
      title: 'Tesla',
      slug: 'tesla',
      image: '/src/assets/b820338c98c5e2b9ee37dce90c61a86f1209a5b5.png',
      description: 'Digital experience design for Tesla',
      fullDescription: 'Designing the digital experience for Tesla, focusing on innovation and user engagement. This project involved creating intuitive interfaces for electric vehicle management, charging networks, and customer engagement platforms.',
      category: 'Digital Design',
      tags: ['UI/UX', 'Electric Vehicles', 'Innovation'],
      date: new Date('2024-05-10'),
      client: 'Tesla Inc.',
      services: ['UI/UX Design', 'Digital Strategy', 'User Experience'],
      gallery: [],
      link: 'https://tesla.com',
    },
    {
      title: 'NBA',
      slug: 'nba',
      image: '/src/assets/796eda22829513053fbb08dee0214bc84e1688bd.png',
      description: 'Sports branding and digital platform design for NBA',
      fullDescription: 'Creating a comprehensive digital platform for the NBA, including mobile applications, web experiences, and interactive content. The project focused on engaging basketball fans worldwide through innovative design and seamless user experiences.',
      category: 'Digital Design',
      tags: ['Sports', 'Mobile Design', 'Interactive'],
      date: new Date('2024-07-05'),
      client: 'National Basketball Association',
      services: ['Mobile Design', 'Web Development', 'Brand Strategy'],
      gallery: [],
      link: 'https://nba.com',
    },
  ]

  // Blog data
  const blogs = [
    {
      title: 'The Art of Minimalist Design',
      slug: 'the-art-of-minimalist-design',
      excerpt: 'Exploring how less can truly be more in modern digital design...',
      content: `In the world of digital design, minimalism has become more than just a trend—it's a philosophy that guides how we create meaningful user experiences. The art of minimalist design isn't about removing elements for the sake of simplicity; it's about intentional reduction that amplifies what truly matters.

## The Core Principles

Minimalist design is built on several key principles:

1. **Purposeful Reduction**: Every element serves a specific function. If it doesn't contribute to the user's goal, it shouldn't be there.

2. **Visual Hierarchy**: With fewer elements, the ones that remain become more powerful. This creates a clear path for the user's eye and attention.

3. **Whitespace as a Tool**: Negative space isn't empty—it's a design element that provides breathing room and emphasizes content.

4. **Typography as Hero**: When you strip away decorative elements, typography becomes the primary visual language.

## Why It Works

Minimalist design works because it respects the user's cognitive load. In an age of information overload, clean interfaces provide a sense of calm and clarity. Users can focus on what they came to do, rather than being distracted by unnecessary visual noise.

## Implementation in Practice

When implementing minimalist design, start with the user's primary goal. What is the one thing they need to accomplish? Build around that, and remove everything else. This doesn't mean your design has to be boring—it means every element should earn its place.

The result? Interfaces that feel effortless, timeless, and deeply focused on user needs.`,
      author: 'Brandmaker',
      date: new Date('2026-01-10'),
      tags: ['Design', 'Minimalism', 'UI/UX'],
      readTime: 5,
      featuredImage: null,
    },
    {
      title: 'Building a Design System from Scratch',
      slug: 'building-a-design-system-from-scratch',
      excerpt: 'A comprehensive guide to creating scalable design systems...',
      content: `Creating a design system from scratch can seem daunting, but it's one of the most valuable investments you can make for your product and team. A well-built design system ensures consistency, speeds up development, and scales with your organization.

## What is a Design System?

A design system is a collection of reusable components, guided by clear standards, that can be assembled to build any number of applications. It's more than just a style guide—it's a living document that evolves with your product.

## The Foundation

Start with your design tokens:

- **Colors**: Define your palette with purpose. Primary, secondary, neutral, and semantic colors.
- **Typography**: Establish a type scale that creates clear hierarchy.
- **Spacing**: Use a consistent spacing scale (4px, 8px, 16px, etc.).
- **Shadows and Effects**: Standardize elevation and depth.

## Building Components

Components should be:

1. **Modular**: Each component should work independently.
2. **Composable**: Components should work together seamlessly.
3. **Documented**: Clear usage guidelines and examples.
4. **Accessible**: Built with WCAG standards in mind.

## The Process

1. **Audit**: Review existing designs and identify patterns.
2. **Design**: Create components that solve real problems.
3. **Build**: Implement in code with proper documentation.
4. **Test**: Ensure components work across devices and use cases.
5. **Iterate**: Continuously improve based on usage and feedback.

## Benefits

A good design system:

- Reduces design and development time by up to 50%
- Ensures visual and functional consistency
- Makes onboarding new team members easier
- Scales with your organization
- Improves accessibility across the board

Remember, a design system is never "done." It's a living, breathing part of your product that grows and evolves. Start small, iterate often, and always keep the user at the center of your decisions.`,
      author: 'Brandmaker',
      date: new Date('2025-12-28'),
      tags: ['Design Systems', 'Development', 'Process'],
      readTime: 8,
      featuredImage: null,
    },
    {
      title: 'My Journey as a Solopreneur',
      slug: 'my-journey-as-a-solopreneur',
      excerpt: 'Lessons learned from building a creative business independently...',
      content: `Starting a creative business on your own is both exhilarating and terrifying. There's no safety net, no team to fall back on, and every decision—good or bad—is yours alone. But it's also one of the most rewarding experiences you can have as a creative professional.

## The Beginning

I started BMD ONE STUDIO with nothing but a laptop, a vision, and a lot of determination. The first year was about survival: taking any project that came my way, learning to say no to bad clients, and figuring out how to price my work fairly.

## Key Lessons

### 1. Your Network is Your Net Worth

The relationships you build are your most valuable asset. Every project, every client interaction, every collaboration is an opportunity to build something meaningful. I've found that the best projects come from referrals, not from cold outreach.

### 2. Pricing is a Skill

Learning to price your work correctly is crucial. Too low, and you're undervaluing yourself. Too high, and you're pricing yourself out of opportunities. The sweet spot comes from understanding your value and the market.

### 3. Systems Save Sanity

As a solopreneur, you wear many hats. Having systems in place—for project management, invoicing, client communication—frees up mental space for the creative work that actually matters.

### 4. Rest is Productive

Burnout is real, and it's the enemy of creativity. Taking time off isn't lazy—it's necessary for long-term sustainability. Some of my best ideas come when I'm not actively working.

### 5. Say No More Often

Not every opportunity is a good opportunity. Learning to say no to projects that don't align with your values or goals is one of the hardest but most important skills to develop.

## The Reality

Being a solopreneur isn't always glamorous. There are late nights, difficult clients, and moments of doubt. But there's also freedom, creative control, and the satisfaction of building something that's truly yours.

## Looking Forward

The journey continues, and I'm still learning every day. The creative industry is constantly evolving, and staying relevant means staying curious, staying humble, and staying true to your vision.

If you're thinking about going solo, my advice is simple: start before you're ready, learn as you go, and never stop creating.`,
      author: 'Brandmaker',
      date: new Date('2025-12-15'),
      tags: ['Business', 'Solopreneur', 'Lessons'],
      readTime: 6,
      featuredImage: null,
    },
  ]

  // Shop data
  const shopItems = [
    {
      title: 'Design System Template',
      slug: 'design-system-template',
      description: 'A comprehensive Figma template for building design systems',
      price: 49,
      currency: 'USD',
      category: 'Templates',
      image: '📦',
      type: 'product',
      features: [
        'Complete component library',
        'Design tokens included',
        'Documentation templates',
        'Figma auto-layout components',
        'Dark and light themes',
        'Responsive breakpoints',
        'Accessibility guidelines',
      ],
      link: null,
      inStock: true,
    },
    {
      title: 'Portfolio Template',
      slug: 'portfolio-template',
      description: 'Modern portfolio website template for creatives',
      price: 39,
      currency: 'USD',
      category: 'Templates',
      image: '🎨',
      type: 'product',
      features: [
        'Fully responsive design',
        'Multiple layout options',
        'Easy customization',
        'SEO optimized',
        'Fast loading times',
        'Contact form included',
        'Project showcase templates',
      ],
      link: null,
      inStock: true,
    },
    {
      title: 'Icon Collection',
      slug: 'icon-collection',
      description: '500+ premium icons for web and mobile design',
      price: 29,
      currency: 'USD',
      category: 'Assets',
      image: '✨',
      type: 'product',
      features: [
        '500+ unique icons',
        'SVG and PNG formats',
        'Multiple sizes included',
        'Consistent style',
        'Commercial license',
        'Regular updates',
        'Organized by category',
      ],
      link: null,
      inStock: true,
    },
    {
      title: 'Design Course',
      slug: 'design-course',
      description: 'Master modern web design in 8 comprehensive modules',
      price: 99,
      currency: 'USD',
      category: 'Education',
      image: '📚',
      type: 'service',
      features: [
        '8 comprehensive modules',
        'Video tutorials',
        'Practical exercises',
        'Design files included',
        'Community access',
        'Certificate of completion',
        'Lifetime updates',
      ],
      link: null,
      inStock: true,
    },
  ]

  // Seed Portfolios
  console.log('📁 Seeding portfolios...')
  for (const item of portfolios) {
    await prisma.portfolio.create({ data: item })
  }
  console.log(`✅ Created ${portfolios.length} portfolio items`)

  // Seed Blogs
  console.log('📝 Seeding blogs...')
  for (const post of blogs) {
    await prisma.blog.create({ data: post })
  }
  console.log(`✅ Created ${blogs.length} blog posts`)

  // Seed Shop Items
  console.log('🛍️  Seeding shop items...')
  for (const item of shopItems) {
    await prisma.shop.create({ data: item })
  }
  console.log(`✅ Created ${shopItems.length} shop items`)

  console.log('✨ Seed completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
