# mytCreative Tier 3 Boilerplate

A production-ready boilerplate for Tier 3 projects at mytCreative, featuring modern React development with TypeScript, Tailwind CSS, and enterprise-grade tooling.

## 🎯 Guiding Principles

This boilerplate embodies the **MTE - Standard for AI-assisted Development** principles:

### 1. **Education First**
Every piece of code includes educational comments explaining the "why" behind implementation decisions. This repository serves as both a starter kit and a learning resource for our Digital GAP Program participants.

### 2. **Best Practices by Default**
We've pre-configured industry-standard tools and patterns, ensuring every project starts with a solid foundation of quality and maintainability.

### 3. **Scalability in Mind**
The architecture is designed to grow with your project, from MVP to enterprise-scale applications.

### 4. **Developer Experience**
Fast build times, hot module replacement, and comprehensive tooling ensure developers can focus on building features, not fighting configuration.

For complete standards and guidelines, refer to our [MTE - Standard for AI-assisted Development](link-to-standards-doc).

## 🚀 Features

- ⚡️ **Vite** - Lightning fast HMR and build times
- ⚛️ **React 18** with TypeScript for type-safe development
- 🎨 **Tailwind CSS** + **Shadcn UI** for beautiful, consistent UI
- 🔄 **Zustand** for simple and scalable state management
- 🎭 **Framer Motion** for smooth animations
- 🔍 **React Helmet Async** for SEO management
- 🔌 **Pre-configured API Services** for GHL, Supabase, and WordPress
- 📦 **Organized folder structure** for scalability
- 🔧 **ESLint + Prettier** for code quality
- 📱 **Responsive design** out of the box
- 📚 **Educational comments** throughout the codebase

## 📋 Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git
- Basic understanding of React and TypeScript

## 🛠️ Installation

1. **Clone this repository:**
   \`\`\`bash
   git clone https://github.com/mytcreative/tier3-boilerplate.git my-project
   cd my-project
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Copy environment variables:**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

4. **Configure your environment variables in \`.env.local\`**
   
   Open \`.env.local\` and fill in your API credentials:
   - GoHighLevel API key and location ID
   - Supabase project URL and anon key
   - WordPress site URL and application password

5. **Start the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

   Your app will be available at [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

\`\`\`
src/
├── components/     # Reusable UI components
│   ├── common/    # Shared components (Header, Footer, Layout)
│   ├── ui/        # Shadcn UI components
│   └── features/  # Feature-specific components
├── pages/         # Page components (routes)
├── services/      # API services and configurations
│   ├── api/       # External API integrations
│   └── config/    # Service configurations
├── store/         # Zustand state management
│   └── slices/    # State slices for different features
├── hooks/         # Custom React hooks
├── utils/         # Utility functions and helpers
├── types/         # TypeScript type definitions
└── styles/        # Global styles and Tailwind config
\`\`\`

### Understanding the Architecture

- **Components**: Follow the "Atomic Design" principle - small, reusable pieces
- **Services**: Centralize API logic using the Singleton pattern
- **Store**: Global state management using Zustand's slice pattern
- **Hooks**: Custom hooks for reusable stateful logic
- **Types**: Centralized TypeScript definitions for type safety

## 🔧 Available Scripts

- \`npm run dev\` - Start development server with hot reload
- \`npm run build\` - Build for production (type-check + bundle)
- \`npm run preview\` - Preview production build locally
- \`npm run lint\` - Run ESLint to catch code issues
- \`npm run lint:fix\` - Auto-fix ESLint issues
- \`npm run format\` - Format code with Prettier
- \`npm run type-check\` - Run TypeScript compiler checks

## 🎨 Adding Shadcn UI Components

Shadcn UI provides beautiful, accessible components. To add new ones:

\`\`\`bash
npx shadcn-ui@latest add [component-name]
\`\`\`

Example:
\`\`\`bash
npx shadcn-ui@latest add form
npx shadcn-ui@latest add input
npx shadcn-ui@latest add select
\`\`\`

Components are added to \`src/components/ui/\` and can be imported directly.

## 🔌 API Integration Guide

### GoHighLevel
Configure your GHL credentials in \`.env.local\` and use the pre-configured service:

\`\`\`typescript
import { ghlService } from '@/services/api/ghl.service';

// Fetch contacts
const contacts = await ghlService.getContacts();

// Create a new contact
const newContact = await ghlService.createContact({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com'
});
\`\`\`

### Supabase
\`\`\`typescript
import { supabaseClient } from '@/services/api/supabase.service';

// Query data
const { data, error } = await supabaseClient
  .from('your_table')
  .select('*')
  .order('created_at', { ascending: false });

// Real-time subscriptions
const subscription = supabaseClient
  .from('your_table')
  .on('INSERT', (payload) => {
    console.log('New record:', payload.new);
  })
  .subscribe();
\`\`\`

### WordPress
\`\`\`typescript
import { wpService } from '@/services/api/wordpress.service';

// Fetch posts
const posts = await wpService.getPosts();

```typescript
// Create a new post
const newPost = await wpService.createPost({
  title: 'New Blog Post',
  content: 'Post content here',
  status: 'draft'
});
```

## 🔍 SEO Management

This boilerplate includes `react-helmet-async` for managing meta tags and SEO:

```typescript
import { Helmet } from 'react-helmet-async';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>Home | mytCreative</title>
        <meta name="description" content="Advancing digital creative minds" />
        <meta property="og:title" content="mytCreative - Digital Solutions" />
        <meta property="og:image" content="/og-image.jpg" />
      </Helmet>
      {/* Page content */}
    </>
  );
}
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder, ready for deployment.

### Deployment Options

1. **Vercel** (Recommended for React apps)
   ```bash
   npx vercel
   ```

2. **Netlify**
   - Drag and drop the `dist` folder to Netlify
   - Or use Netlify CLI: `netlify deploy --prod --dir=dist`

3. **Traditional Hosting**
   - Upload the `dist` folder contents to your web server
   - Ensure your server redirects all routes to `index.html` for SPA routing

## 📚 Learning Resources

### For Digital GAP Program Participants

This boilerplate includes extensive inline documentation. Look for:
- `LEARNING NOTE:` - Explains concepts and patterns
- `TODO(TRAINING):` - Exercises to complete for learning
- `BEST PRACTICE:` - Industry standards to follow
- `PATTERN:` - Design patterns being demonstrated

### Recommended Learning Path

1. **Start with Components**: Explore `src/components/ui/` to understand component structure
2. **Study State Management**: Review `src/store/` to learn Zustand patterns
3. **API Integration**: Examine `src/services/api/` for service architecture
4. **Build a Feature**: Create a new page that uses all these concepts

## 🤝 Contributing

We encourage contributions from all team members! Here's how:

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes with clear, educational comments
3. Test thoroughly: `npm run lint && npm run type-check`
4. Submit a PR with a clear description of changes

### Code Standards

- Use TypeScript for all new code
- Include JSDoc comments for functions
- Follow the existing folder structure
- Add educational comments for complex logic
- Write responsive, accessible UI components

## 🐛 Troubleshooting

### Common Issues

**Environment Variables Not Loading**
- Ensure `.env.local` exists (not just `.env.example`)
- Restart the dev server after changing env variables
- All client-side env vars must start with `VITE_`

**TypeScript Errors**
- Run `npm run type-check` to see all errors
- Check that all imports have proper type definitions
- Install `@types/` packages for libraries without built-in types

**Tailwind Classes Not Working**
- Ensure the class is included in `tailwind.config.ts` content paths
- Check for typos in class names
- Restart dev server if you've modified Tailwind config

## 📄 License

MIT © mytCreative

---

**Built with ❤️ by mytCreative**  
*Advancing future generations of digital creative minds*

**Questions?** Contact the development team or refer to our [MTE Standards Documentation](https://docs.google.com/document/d/1MR_DIB1WSQ6GJEhDLDlE6IcSyoTo6SCunk1WQnT7xJU/edit?usp=sharing).

