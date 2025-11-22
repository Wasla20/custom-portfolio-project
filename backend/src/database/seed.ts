import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SkillsService } from '../skills/skills.service';
import { ProjectsService } from '../projects/project.service';
import { CategoriesService } from '../categories/categories.service';
import { BlogService } from '../blog/blog.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const skillsService = app.get(SkillsService);
  const projectsService = app.get(ProjectsService);
  const categoriesService = app.get(CategoriesService);
  const blogService = app.get(BlogService);

  console.log('🌱 Starting database seeding...');

  try {
    // Seed Skills
    console.log('Adding skills...');
    const skills = [
      { name: 'JavaScript', proficiency: 95, icon: 'javascript' },
      { name: 'TypeScript', proficiency: 90, icon: 'typescript' },
      { name: 'React', proficiency: 92, icon: 'react' },
      { name: 'Node.js', proficiency: 88, icon: 'nodejs' },
      { name: 'NestJS', proficiency: 85, icon: 'nestjs' },
      { name: 'Next.js', proficiency: 87, icon: 'nextjs' },
      { name: 'Python', proficiency: 80, icon: 'python' },
      { name: 'PostgreSQL', proficiency: 82, icon: 'postgresql' },
      { name: 'MongoDB', proficiency: 85, icon: 'mongodb' },
      { name: 'Docker', proficiency: 78, icon: 'docker' },
      { name: 'AWS', proficiency: 75, icon: 'aws' },
      { name: 'Git', proficiency: 90, icon: 'git' },
      { name: 'REST APIs', proficiency: 93, icon: 'api' },
      { name: 'GraphQL', proficiency: 80, icon: 'graphql' },
      { name: 'HTML/CSS', proficiency: 95, icon: 'html' },
      { name: 'Tailwind CSS', proficiency: 90, icon: 'tailwind' },
    ];

    for (const skill of skills) {
      await skillsService.create(skill);
    }

    // Seed Categories
    console.log('Adding categories...');
    const webDev = await categoriesService.create({
      name: 'Web Development',
      slug: 'web-development',
    });
    const mobile = await categoriesService.create({
      name: 'Mobile Development',
      slug: 'mobile-development',
    });
    const tutorials = await categoriesService.create({
      name: 'Tutorials',
      slug: 'tutorials',
    });
    const career = await categoriesService.create({
      name: 'Career',
      slug: 'career',
    });

    // Seed Projects
    console.log('Adding projects...');
    const projects = [
      {
        title: 'E-Commerce Platform',
        slug: 'ecommerce-platform',
        description:
          'A full-stack e-commerce solution with product management, shopping cart, payment integration using Stripe, and order tracking. Features include user authentication, admin dashboard, inventory management, and real-time notifications.',
        techStack: 'React, Node.js, Express, MongoDB, Stripe, Redis, AWS S3',
        githubUrl: 'https://github.com/yourusername/ecommerce-platform',
        liveUrl: 'https://demo-ecommerce.example.com',
        featured: true,
      },
      {
        title: 'Task Management App',
        slug: 'task-management-app',
        description:
          'A collaborative task management application with real-time updates, team collaboration features, kanban boards, sprint planning, and time tracking. Supports drag-and-drop functionality and integrates with Slack and email notifications.',
        techStack: 'React, NestJS, PostgreSQL, Socket.io, Docker, Kubernetes',
        githubUrl: 'https://github.com/yourusername/task-manager',
        liveUrl: 'https://taskmaster.example.com',
        featured: true,
      },
      {
        title: 'Social Media Dashboard',
        slug: 'social-media-dashboard',
        description:
          'Analytics dashboard for social media management with data visualization, scheduled posting, engagement metrics, competitor analysis, and AI-powered content suggestions. Integrates with major social platforms.',
        techStack: 'Next.js, Python, FastAPI, PostgreSQL, Chart.js, TensorFlow',
        githubUrl: 'https://github.com/yourusername/social-dashboard',
        liveUrl: 'https://socialdash.example.com',
        featured: true,
      },
      {
        title: 'Real Estate Marketplace',
        slug: 'real-estate-marketplace',
        description:
          'Property listing and management platform with advanced search filters, virtual tours, mortgage calculator, appointment scheduling, and integrated messaging system between buyers and sellers.',
        techStack: 'React, Node.js, MongoDB, Google Maps API, Cloudinary',
        githubUrl: 'https://github.com/yourusername/real-estate',
        liveUrl: 'https://propertyplace.example.com',
        featured: false,
      },
      {
        title: 'Fitness Tracking App',
        slug: 'fitness-tracking-app',
        description:
          'Mobile-first fitness application with workout logging, nutrition tracking, progress photos, custom workout plans, and social features. Includes integration with wearable devices.',
        techStack: 'React Native, Node.js, PostgreSQL, AWS, GraphQL',
        githubUrl: 'https://github.com/yourusername/fitness-tracker',
        featured: false,
      },
      {
        title: 'Learning Management System',
        slug: 'learning-management-system',
        description:
          'Complete LMS platform with course creation, video hosting, quizzes, certificates, student progress tracking, and instructor analytics. Supports live classes and discussion forums.',
        techStack: 'Vue.js, Django, PostgreSQL, Redis, FFmpeg, WebRTC',
        githubUrl: 'https://github.com/yourusername/lms-platform',
        liveUrl: 'https://edulearn.example.com',
        featured: false,
      },
    ];

    for (const project of projects) {
      await projectsService.create(project);
    }

    // Seed Blog Posts
    console.log('Adding blog posts...');
    const blogPosts = [
      {
        title: 'Building Scalable Applications with NestJS',
        slug: 'building-scalable-applications-nestjs',
        excerpt:
          'Discover how NestJS provides a solid foundation for building enterprise-grade, scalable Node.js applications with TypeScript.',
        content: `
# Building Scalable Applications with NestJS

NestJS has emerged as one of the most popular frameworks for building server-side applications with Node.js. In this article, we'll explore why NestJS is an excellent choice for scalable applications.

## Why Choose NestJS?

1. **TypeScript First**: Built with TypeScript, providing excellent type safety and developer experience
2. **Modular Architecture**: Promotes clean code organization through modules
3. **Dependency Injection**: Makes testing and code reusability easier
4. **Extensive Ecosystem**: Supports various databases, authentication methods, and more

## Key Features

### Decorators
NestJS uses decorators extensively, making code more readable and maintainable.

### Middleware & Guards
Built-in support for middleware and guards helps with authentication and authorization.

### WebSockets Support
Real-time applications are easy to build with built-in WebSocket support.

## Best Practices

- Use DTOs for data validation
- Implement proper error handling
- Use environment variables for configuration
- Write comprehensive tests

## Conclusion

NestJS provides everything you need to build production-ready applications. Its architecture promotes best practices and makes your code maintainable as your application grows.
        `,
        categoryId: webDev.id,
        published: true,
      },
      {
        title: 'React Hooks: A Complete Guide',
        slug: 'react-hooks-complete-guide',
        excerpt:
          'Master React Hooks with this comprehensive guide covering useState, useEffect, useContext, and custom hooks with real-world examples.',
        content: `
# React Hooks: A Complete Guide

React Hooks revolutionized how we write React components. Let's dive deep into the most important hooks and how to use them effectively.

## useState

The most fundamental hook for managing component state.

## useEffect

Handle side effects in your components like data fetching, subscriptions, and DOM manipulation.

## useContext

Access context values without prop drilling.

## Custom Hooks

Create reusable logic by building your own custom hooks.

## Best Practices

- Don't call hooks inside loops, conditions, or nested functions
- Use the ESLint plugin for hooks
- Keep hooks focused and single-purpose

## Conclusion

Hooks make React code more reusable and easier to understand. Start using them in your projects today!
        `,
        categoryId: tutorials.id,
        published: true,
      },
      {
        title: 'From Junior to Senior Developer: My Journey',
        slug: 'junior-to-senior-developer-journey',
        excerpt:
          'Lessons learned and skills acquired during my transition from a junior developer to a senior software engineer.',
        content: `
# From Junior to Senior Developer: My Journey

Five years ago, I started my career as a junior developer. Here's what I learned along the way.

## Technical Skills Matter, But Not Everything

While technical skills are important, communication and problem-solving abilities are equally crucial.

## Key Milestones

1. **Year 1**: Learning fundamentals and best practices
2. **Year 2**: Taking ownership of features
3. **Year 3**: Mentoring junior developers
4. **Year 4**: Leading projects and making architectural decisions
5. **Year 5**: Contributing to technical strategy

## Advice for Junior Developers

- Write clean, maintainable code
- Ask questions and seek feedback
- Contribute to open source
- Build side projects
- Network with other developers

## Conclusion

The journey from junior to senior is about continuous learning and growth. Stay curious and never stop improving.
        `,
        categoryId: career.id,
        published: true,
      },
      {
        title: 'TypeScript Best Practices for Large Applications',
        slug: 'typescript-best-practices',
        excerpt:
          'Essential TypeScript patterns and practices for building maintainable large-scale applications.',
        content: `
# TypeScript Best Practices for Large Applications

TypeScript has become the de facto standard for building large JavaScript applications. Here are best practices I've learned.

## Type Safety

- Use strict mode
- Avoid 'any' type
- Define explicit return types
- Use union types effectively

## Code Organization

- Organize by feature, not by file type
- Use barrel exports
- Keep files focused and small

## Advanced Types

- Leverage utility types
- Create custom type guards
- Use conditional types when appropriate

## Tooling

- Configure ESLint properly
- Use Prettier for formatting
- Set up path aliases

These practices will help you build more maintainable and scalable TypeScript applications.
        `,
        categoryId: tutorials.id,
        published: true,
      },
      {
        title: 'Building RESTful APIs: Best Practices',
        slug: 'restful-api-best-practices',
        excerpt:
          'Learn the principles and best practices for designing and building robust RESTful APIs that scale.',
        content: `
# Building RESTful APIs: Best Practices

Creating well-designed APIs is crucial for modern web applications. Here's what you need to know.

## REST Principles

- Use proper HTTP methods
- Implement meaningful status codes
- Design intuitive resource URLs
- Version your API

## Security

- Implement authentication (JWT, OAuth)
- Use HTTPS everywhere
- Rate limiting
- Input validation

## Documentation

- Use OpenAPI/Swagger
- Provide example requests
- Document error responses

## Performance

- Implement caching
- Use pagination
- Optimize database queries
- Consider GraphQL for complex data requirements

Follow these practices to build APIs that developers love to use.
        `,
        categoryId: webDev.id,
        published: true,
      },
    ];

    for (const post of blogPosts) {
      await blogService.create(post);
    }

    console.log('✅ Database seeded successfully!');
    console.log(`
    📊 Summary:
    - ${skills.length} skills added
    - ${projects.length} projects added
    - ${blogPosts.length} blog posts added
    - 4 categories created
    `);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }

  await app.close();
}

bootstrap();