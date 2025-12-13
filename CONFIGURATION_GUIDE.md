# Content Configuration Guide

This guide explains how to update all text content on your Brandvisor website without writing any code.

## Quick Reference

**Configuration File Location**: `config/site-content.ts`

## Step-by-Step Instructions

### 1. Update Company Name and Contact Info

\`\`\`typescript
company: {
  name: "YOUR COMPANY NAME",           // Appears in header and footer
  tagline: "Your Brand's Advisor",     // Appears below company name
  email: "youremail@example.com",      // Contact email
  phone: "+1 234 567 8900",            // Contact phone
  website: "https://www.yoursite.com", // Company website
}
\`\`\`

### 2. Change Hero Section

\`\`\`typescript
hero: {
  badge: "YOUR BADGE TEXT",            // Small badge above headline
  headline: "Your Main",               // First part of headline
  headlineHighlight: "Headline",       // Highlighted part (orange)
  description: "Your description...",  // Paragraph below headline
  primaryButton: "Button Text",        // Main CTA button
  secondaryButton: "Second Button",    // Secondary button
  stats: [
    { value: "150+", label: "Your\nLabel" },  // \n creates line break
    // Add or remove stats as needed
  ],
}
\`\`\`

### 3. Modify About Section

\`\`\`typescript
about: {
  heading: "About Your Company",
  subheading: "Your intro paragraph...",
  mission: {
    title: "Our Mission",
    description: "Mission statement...",
  },
  vision: {
    title: "Our Vision",
    description: "Vision statement...",
  },
  closingStatement: "Closing paragraph...",
}
\`\`\`

### 4. Update Services

\`\`\`typescript
services: {
  badge: "What We Do",
  heading: "Our Services",
  subheading: "Services description...",
  items: [
    {
      title: "Service Name",
      description: "Service description...",
      features: [
        "Feature 1",
        "Feature 2",
        "Feature 3",
        "Feature 4",
        "Feature 5",
      ],
      icon: "Palette",  // Choose: Palette, Megaphone, or TrendingUp
    },
    // Copy and paste to add more services
  ],
}
\`\`\`

### 5. Edit Values

\`\`\`typescript
values: {
  heading: "Our Values",
  subheading: "Values description...",
  items: [
    {
      title: "Value Name",
      description: "Value description...",
      icon: "Lightbulb",  // Options: Lightbulb, Shield, Users, Award, Target
    },
    // Add more values as needed
  ],
}
\`\`\`

### 6. Update Statistics

\`\`\`typescript
stats: [
  { 
    value: "500+",              // The number
    label: "Your Label",        // Description
    icon: "Users"               // Options: Users, Award, Target, TrendingUp
  },
  // Add up to 4 stats for best layout
]
\`\`\`

### 7. Manage Testimonials

\`\`\`typescript
testimonials: {
  badge: "Testimonials",
  heading: "What Clients Say",
  subheading: "Testimonials intro...",
  items: [
    {
      quote: "The testimonial text...",
      author: "Client Name",
      role: "Job Title",
      company: "Company Name",
    },
    // Add as many testimonials as you want
  ],
}
\`\`\`

### 8. Customize Contact Form

\`\`\`typescript
contact: {
  heading: "Contact Us",
  subheading: "Contact description...",
  form: {
    // Field Labels
    nameLabel: "Name",
    emailLabel: "Email",
    phoneLabel: "Phone (Optional)",
    messageLabel: "Message",
    
    // Buttons
    submitButton: "Send Message",
    submittingButton: "Sending...",
    successButton: "Sent!",
    
    // Placeholders
    namePlaceholder: "Your full name",
    emailPlaceholder: "your.email@example.com",
    phonePlaceholder: "+1 234 567 8900",
    messagePlaceholder: "Tell us about your project...",
    
    // Messages
    successMessage: "Thank you! We'll get back to you soon.",
    
    // Validation Messages
    validation: {
      nameRequired: "Name must be at least 2 characters",
      emailInvalid: "Please enter a valid email address",
      phoneInvalid: "Please enter a valid phone number",
      messageRequired: "Message must be at least 10 characters",
      messageTooLong: "Message must be less than 1000 characters",
      rateLimited: "Too many submissions. Please wait before trying again.",
      error: "An error occurred. Please try again.",
    },
  },
  // Contact methods
  methods: [
    { type: "email", title: "Email Us", value: "youremail@example.com", icon: "Mail" },
    { type: "phone", title: "Call Us", value: "+1 234 567 8900", icon: "Phone" },
    { type: "website", title: "Visit Website", value: "www.yoursite.com", icon: "Globe" },
  ],
  ctaButton: "Start Your Project",
}
\`\`\`

### 9. Configure AI Chatbot

\`\`\`typescript
chatbot: {
  title: "Your Company AI",
  subtitle: "Always here to help",
  welcomeMessage: "Hi! I'm your AI assistant. How can I help?",
  placeholder: "Type your message...",
  disclaimer: "AI responses may vary. For detailed inquiries, please contact us.",
  errorMessage: "I'm sorry, I encountered an error. Please try again.",
  
  // This controls how the AI responds
  systemPrompt: `You are a helpful AI assistant for [Your Company].
  
  About [Your Company]:
  - Service 1 description
  - Service 2 description
  - Service 3 description
  
  Your role:
  - Answer questions professionally
  - Be friendly and helpful
  - Keep responses 2-3 sentences
  - Direct detailed inquiries to contact form
  - Never make up information
  `,
}
\`\`\`

### 10. Update Footer

\`\`\`typescript
footer: {
  copyright: "Your Company. All rights reserved.",
  tagline: "Your footer tagline",
}
\`\`\`

## Tips for Best Results

### Writing Effective Copy

1. **Be Concise**: Shorter text is easier to read
2. **Use Active Voice**: "We help you grow" vs "You will be helped to grow"
3. **Include Benefits**: Focus on what the customer gains
4. **Stay Consistent**: Use the same tone throughout

### Headlines

- Keep under 10 words
- Make it action-oriented
- Use power words: Transform, Unlock, Achieve, Elevate

### Descriptions

- 1-2 sentences maximum
- Lead with the benefit
- End with a call to action

### Testimonials

- Use real quotes when possible
- Include specific results or metrics
- Keep under 30 words for readability

## Common Tasks

### Add a New Service

1. Find the `services.items` array
2. Copy an existing service object
3. Paste it at the end of the array
4. Update all the fields
5. Add a comma after the previous service

\`\`\`typescript
services: {
  items: [
    // ... existing services ...
    {
      title: "New Service Name",
      description: "Service description...",
      features: [
        "Feature 1",
        "Feature 2",
        "Feature 3",
      ],
      icon: "TrendingUp",
    },
  ],
}
\`\`\`

### Remove a Service

1. Find the service you want to remove
2. Delete the entire object including the curly braces
3. Make sure commas are correct (no comma after the last item)

### Update All Contact Information

1. Search for `company: {`
2. Update email, phone, and website
3. The changes will automatically appear in:
   - Header
   - Footer
   - Contact section
   - Contact methods

### Change Navigation Menu

\`\`\`typescript
header: {
  navigation: [
    { label: "About", id: "about" },       // Links to #about section
    { label: "Services", id: "services" }, // Links to #services section
    { label: "Portfolio", id: "portfolio" },// Add new menu item
  ],
}
\`\`\`

**Note**: The `id` must match a section ID on the page.

## Troubleshooting

### Text Not Updating?

1. Save the file (`Ctrl+S` or `Cmd+S`)
2. Check the browser refreshed
3. Make sure there are no syntax errors (missing commas, quotes)

### Syntax Errors?

- Every string must be in quotes: `"text"`
- Objects need commas between properties
- Arrays need commas between items
- Match opening and closing brackets: `{ }` and `[ ]`

### Need to Restore Original?

Keep a backup copy of the original `site-content.ts` file before making changes.

## Questions?

Contact: Askbrandvisor@gmail.com

---

**Pro Tip**: Make small changes first and test before making many updates at once!
