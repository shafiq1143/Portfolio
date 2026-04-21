# Portfolio Website

A modern, responsive personal portfolio website built with React, TypeScript, and Tailwind CSS. Features smooth animations, dark/light mode toggle, and a professional design optimized for all devices.

## Features

- **Modern Design**: Clean, professional UI with smooth animations using Framer Motion
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Interactive Sections**:
  - Hero section with profile image and call-to-action
  - About Me with skills and education
  - Technical Skills with animated progress bars
  - Projects showcase with filtering
  - Experience/Education timeline
  - Contact form with social links
- **Performance Optimized**: Fast loading times and smooth scrolling
- **SEO Friendly**: Semantic HTML structure and meta tags
- **TypeScript**: Full type safety for better development experience

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Intersection Observer**: react-intersection-observer
- **Build Tool**: Create React App

## File Structure

```
portfolio/
src/
  components/
    About.tsx          # About section component
    Contact.tsx        # Contact form and info
    Experience.tsx     # Experience/Education timeline
    Footer.tsx         # Footer with links and social
    Hero.tsx          # Hero section
    Navbar.tsx        # Navigation with theme toggle
    Projects.tsx      # Projects showcase
    Skills.tsx        # Skills with progress bars
  assets/
    profile.jpg       # Profile image (placeholder)
  App.tsx             # Main app with theme context
  index.css           # Global styles and Tailwind
  index.tsx           # Entry point
public/
  index.html          # HTML template
package.json          # Dependencies and scripts
tailwind.config.js    # Tailwind configuration
tsconfig.json        # TypeScript configuration
```

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

## Installation

1. **Clone the repository** (if using git):
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**:
   ```bash
   npm start
   # or
   yarn start
   ```

   The app will open in your default browser at `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.tsx`):
   - Name, title, and tagline
   - Social media links
   - Profile image (replace `src/assets/profile.jpg`)

2. **About Section** (`src/components/About.tsx`):
   - Personal description
   - Education details
   - Personal information

3. **Skills Section** (`src/components/Skills.tsx`):
   - Add/remove skills
   - Adjust proficiency levels
   - Update skill categories

4. **Projects Section** (`src/components/Projects.tsx`):
   - Add your projects
   - Update project details
   - Modify tech stack

5. **Experience Section** (`src/components/Experience.tsx`):
   - Add work experience
   - Update education timeline
   - Modify achievements

6. **Contact Section** (`src/components/Contact.tsx`):
   - Update contact information
   - Modify social links
   - Customize form settings

### Theme Customization

Modify `tailwind.config.js` to customize:
- Color palette
- Fonts
- Animations
- Breakpoints

### Styling

Global styles are in `src/index.css`. You can modify:
- CSS variables for theme colors
- Custom animations
- Utility classes
- Scrollbar styles

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deploy to Static Hosting

The build folder can be deployed to any static hosting service:

- **Netlify**: Drag and drop the build folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `gh-pages` branch
- **Firebase Hosting**: Use Firebase CLI
- **AWS S3**: Upload build folder to S3 bucket

### Environment Variables

For production, you might want to add environment variables for:
- Contact form endpoints
- Analytics tracking
- API keys

Create a `.env.production` file:
```
REACT_APP_CONTACT_API_URL=https://your-api.com/contact
REACT_APP_ANALYTICS_ID=your-analytics-id
```

## Performance Optimization

The project includes several performance optimizations:

- **Lazy Loading**: Components load as they come into view
- **Optimized Images**: Use WebP format and proper sizing
- **Code Splitting**: Automatic with React
- **Minification**: Built-in with Create React App
- **Caching**: Proper cache headers for static assets

## SEO Optimization

The project includes SEO best practices:

- Semantic HTML5 structure
- Meta tags for description and keywords
- Open Graph tags for social sharing
- Proper heading hierarchy
- Alt text for images
- Fast loading times

## Accessibility

The website follows WCAG guidelines:

- Semantic HTML elements
- Proper color contrast
- Keyboard navigation support
- Screen reader friendly
- Focus indicators
- ARIA labels where needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Troubleshooting

### Common Issues

1. **Node.js Version Error**: Ensure you're using Node.js 14 or higher
2. **Port Already in Use**: Kill the process or use a different port
3. **Build Fails**: Check for TypeScript errors in the console
4. **Images Not Loading**: Verify image paths and formats

### Getting Help

- Check the console for error messages
- Verify all dependencies are installed
- Ensure Node.js and npm are up to date
- Check the official documentation for each technology used

## Future Enhancements

Potential improvements to consider:

- [ ] Blog section
- [ ] Testimonials
- [ ] Advanced animations
- [ ] CMS integration
- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] PWA features
- [ ] Server-side rendering

---

**Built with React, TypeScript, and Tailwind CSS**
=======
# Portfolio
this is my personal beginner level portfolio
>>>>>>> de8694b3eb86fb1fdb5d91da148a084a1e96fbb2
