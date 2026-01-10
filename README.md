# Portfolio Website

A simple, clean, single-page portfolio website showcasing professional work experience.

## Features

- Modern, responsive design
- Card-based layout for job entries
- Mobile-first approach
- Smooth hover effects and transitions
- No external dependencies
- Easy to customize and deploy

## File Structure

```
portfolio/
├── index.html      # Main HTML file
├── styles.css      # Custom CSS styling
├── script.js       # JavaScript for rendering job entries
└── README.md       # This file
```

## Customization

### Adding Your Information

1. **Personal Information**: Edit `index.html` to update:
   - Your name in the header (line 13)
   - About section text (line 22)

2. **Job Entries**: Edit `script.js` to add or modify job entries:
   - Update the `jobs` array (starting at line 2)
   - Each job object should contain:
     - `company`: Company name
     - `title`: Job title/role
     - `startDate`: Start date (e.g., "January 2020")
     - `endDate`: End date or "Present"
     - `description`: Brief description of the role

### Styling

Modify `styles.css` to customize:
- Color scheme (CSS variables at the top of the file)
- Typography
- Spacing and layout
- Responsive breakpoints

## Local Testing

1. Open `index.html` in a web browser
2. Or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (with http-server installed)
   npx http-server
   ```
3. Navigate to `http://localhost:8000` in your browser

## Deployment

This is a static website and can be deployed to any static hosting service:

### GitHub Pages
1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select the main branch and `/ (root)` folder
5. Your site will be available at `username.github.io/repository-name`

### Netlify
1. Drag and drop the `portfolio` folder to Netlify
2. Or connect your GitHub repository for automatic deployments

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the portfolio directory
3. Follow the prompts

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Graceful degradation for older browsers

## License

Free to use and modify for personal or commercial projects.
