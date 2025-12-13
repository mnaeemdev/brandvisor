# Brandvisor Website

A professional marketing agency website built with Next.js 16, featuring dynamic content management, AI-powered chatbot, and comprehensive security measures.

## Features

- **Configurable Content**: All text content is centralized in a single configuration file
- **AI Chatbot**: Powered by Groq API with Llama 3.3 70B model
- **Security**: Built-in XSS protection, rate limiting, and honeypot spam detection
- **Responsive Design**: Mobile-first design with smooth animations
- **Professional Components**: Hero, Services, Testimonials, Contact Form, and more

## Quick Start

### 1. Installation

\`\`\`bash
npm install
\`\`\`

### 2. Environment Setup

Ensure your `GROQ_API_KEY` is configured in your Vercel project environment variables.

### 3. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Content Configuration

All website content can be edited without touching any code! Simply modify the configuration file:

### Location
\`\`\`
config/site-content.ts
\`\`\`

### What You Can Configure

#### Company Information
\`\`\`typescript
company: {
  name: "BRANDVISOR",
  tagline: "Your Brand's Advisor",
  description: "Transforming businesses into iconic brands",
  email: "Askbrandvisor@gmail.com",
  phone: "+92 327 0558778",
  website: "https://www.Askbrandvisor.com",
}
\`\`\`

#### Navigation Menu
\`\`\`typescript
header: {
  navigation: [
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    // Add or remove menu items
  ],
  ctaButton: "Contact Us",
}
\`\`\`

#### Hero Section
Edit headline, description, button text, and statistics:
\`\`\`typescript
hero: {
  badge: "AWARD-WINNING MARKETING AGENCY",
  headline: "Transform Your Business Into An",
  headlineHighlight: "Iconic Brand",
  description: "We craft compelling brand stories...",
  primaryButton: "Start Your Journey",
  secondaryButton: "View Our Work",
  stats: [
    { value: "150+", label: "Brands\nTransformed" },
    // Edit or add more stats
  ],
}
\`\`\`

#### Services
Add, remove, or modify services:
\`\`\`typescript
services: {
  items: [
    {
      title: "Brand Development",
      description: "Comprehensive brand strategy...",
      features: [
        "Brand Strategy & Positioning",
        "Logo & Visual Identity Design",
        // Add more features
      ],
      icon: "Palette", // Options: Palette, Megaphone, TrendingUp
    },
    // Add more services
  ],
}
\`\`\`

#### Testimonials
\`\`\`typescript
testimonials: {
  items: [
    {
      quote: "Brandvisor transformed our entire brand...",
      author: "Sarah Johnson",
      role: "CEO",
      company: "TechFlow Inc.",
    },
    // Add more testimonials
  ],
}
\`\`\`

#### Contact Form
Customize labels, placeholders, and validation messages:
\`\`\`typescript
contact: {
  heading: "Let's Work Together",
  form: {
    nameLabel: "Name",
    emailLabel: "Email",
    submitButton: "Send Message",
    validation: {
      nameRequired: "Name must be at least 2 characters",
      // Customize all validation messages
    },
  },
}
\`\`\`

#### AI Chatbot
\`\`\`typescript
chatbot: {
  title: "Brandvisor AI",
  welcomeMessage: "Hi! I'm your Brandvisor AI assistant...",
  systemPrompt: "You are a helpful AI assistant for Brandvisor...",
  // Customize chatbot behavior and responses
}
\`\`\`

## How to Update Content

1. Open `config/site-content.ts`
2. Find the section you want to modify
3. Edit the text values
4. Save the file
5. Changes appear immediately (no code changes needed!)

## Available Icons

When configuring services and values, you can use these icons:

**Services**: `Palette`, `Megaphone`, `TrendingUp`

**Values**: `Lightbulb`, `Shield`, `Users`, `Award`, `Target`

**Stats**: `Users`, `Award`, `Target`, `TrendingUp`

**Contact**: `Mail`, `Phone`, `Globe`

## Security Features

### XSS Protection
- All form inputs are automatically sanitized
- HTML characters are stripped from user input

### Spam Prevention
- Honeypot field detects bots
- Rate limiting: max 3 submissions per minute
- Email validation
- Character length limits

### Form Validation
- Real-time validation feedback
- Character counter for message field
- Required field indicators
- Clear error messages

## Chatbot Configuration

The AI chatbot uses Groq API with Llama 3.3 70B. Customize its behavior by editing the `systemPrompt` in the configuration file.

### Example Customization
\`\`\`typescript
chatbot: {
  systemPrompt: `You are a helpful AI assistant for [Your Company].
  
  Your role:
  - Answer questions about our services
  - Be professional and friendly
  - Keep responses concise (2-3 sentences)
  - Direct detailed inquiries to contact form
  
  Our services include:
  - Service 1: Description
  - Service 2: Description
  `,
}
\`\`\`

## Design Customization

Colors are defined in `app/globals.css` using CSS variables:

\`\`\`css
--primary: #197ACF;      /* French Blue */
--secondary: #2F2F67;    /* Delft Blue */
--accent: #D74F02;       /* Orange */
\`\`\`

Font is configured in `app/layout.tsx` (currently Montserrat).

## Deployment

### Deploy to Vercel

1. Click the "Publish" button in v0
2. Or push to GitHub and import in Vercel
3. Ensure `GROQ_API_KEY` environment variable is set

### Environment Variables Required

- `GROQ_API_KEY`: Your Groq API key for the chatbot

## Support

For questions or issues, contact: Askbrandvisor@gmail.com

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **AI**: Groq API (Llama 3.3 70B)
- **Font**: Montserrat
- **Analytics**: Vercel Analytics

## Best Practices

1. **Always backup** the `site-content.ts` file before making changes
2. **Test changes** in development before deploying
3. **Keep text concise** for better user experience
4. **Update chatbot prompt** when adding new services
5. **Maintain consistent tone** across all sections

## Need Help?

- Check the configuration file comments for guidance
- All sections have example values
- Contact support for custom modifications

---

Built with ❤️ using v0.app
