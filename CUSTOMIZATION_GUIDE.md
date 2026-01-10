# Customization Guide

Before pushing to GitHub, update the following sections:

## 1. Personal Information in `index.html`

### Line 13 - Update Your Name
```html
<h1 class="header__name">Your Name</h1>
```
Replace `Your Name` with your actual name.

### Line 14 - Update Your Title/Tagline (optional)
```html
<p class="header__title">Professional Portfolio</p>
```
You can change this to something like "Software Developer", "Full Stack Engineer", etc.

### Lines 22-24 - Update About Section
```html
<p class="intro__text">
    Welcome to my portfolio. Below is a summary of my professional experience and career journey.
</p>
```
Replace with a brief introduction about yourself.

### Line 6 - Update Meta Description (optional, for SEO)
```html
<meta name="description" content="Portfolio showcasing professional work experience and career history">
```
Update with a description of your portfolio.

## 2. Job History in `script.js`

### Lines 2-25 - Replace Example Jobs

Replace the `jobs` array with your actual work experience. Each job should follow this format:

```javascript
{
    company: "Company Name",
    title: "Job Title",
    startDate: "January 2020",  // Format: "Month Year"
    endDate: "Present",          // or "Month Year" for past jobs
    description: "Brief description of your role, responsibilities, and achievements."
}
```

**Example:**
```javascript
const jobs = [
    {
        company: "Tech Corp",
        title: "Senior Developer",
        startDate: "March 2021",
        endDate: "Present",
        description: "Lead development of web applications using React and Node.js. Mentored junior developers and collaborated with cross-functional teams."
    },
    {
        company: "Startup Inc",
        title: "Software Engineer",
        startDate: "June 2019",
        endDate: "February 2021",
        description: "Developed and maintained full-stack applications. Improved system performance by 40% through optimization."
    }
    // Add more jobs as needed
];
```

**Tips:**
- List jobs in reverse chronological order (most recent first)
- Keep descriptions concise (2-3 sentences)
- Use "Present" for your current job
- Be specific about achievements when possible

## 3. Optional Enhancements

### Add Contact Information

You can add contact links to the footer or header. For example, in `index.html`:

```html
<footer class="footer">
    <div class="container">
        <p class="footer__text">
            <a href="mailto:your.email@example.com">Email</a> | 
            <a href="https://linkedin.com/in/yourprofile">LinkedIn</a> | 
            <a href="https://github.com/yourusername">GitHub</a>
        </p>
        <p class="footer__text">&copy; <span id="current-year"></span> All rights reserved.</p>
    </div>
</footer>
```

Then add styling for footer links in `styles.css`:
```css
.footer a {
    color: white;
    text-decoration: none;
    transition: opacity 0.3s ease;
}

.footer a:hover {
    opacity: 0.8;
}
```

## 4. Testing Before Pushing

After making changes:
1. Open `index.html` in your browser to verify everything looks correct
2. Check that all jobs display properly
3. Test on different screen sizes (resize browser window)
4. Verify all links work (if you added any)
5. Make sure your personal information is correct

## Quick Checklist

- [ ] Updated name in header
- [ ] Updated title/tagline (optional)
- [ ] Updated about section
- [ ] Replaced example jobs with your real work experience
- [ ] Tested in browser
- [ ] Checked responsive design
- [ ] Ready to commit and push!
