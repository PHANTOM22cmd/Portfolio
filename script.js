// Job data structure
const jobs = [
    {
        company: "Example Company Inc.",
        title: "Senior Software Engineer",
        startDate: "January 2020",
        endDate: "Present",
        description: "Led development of scalable web applications using modern technologies. Collaborated with cross-functional teams to deliver high-quality software solutions."
    },
    {
        company: "Tech Solutions Ltd.",
        title: "Software Developer",
        startDate: "June 2017",
        endDate: "December 2019",
        description: "Developed and maintained enterprise applications. Implemented new features and resolved bugs to improve system performance and user experience."
    },
    {
        company: "StartupXYZ",
        title: "Junior Developer",
        startDate: "January 2016",
        endDate: "May 2017",
        description: "Assisted in building the company's core product from the ground up. Gained experience in full-stack development and agile methodologies."
    }
    // Add more job entries here as needed
];

// Function to render job entries
function renderJobs() {
    const jobsContainer = document.getElementById('jobs-container');
    
    if (!jobsContainer) {
        console.error('Jobs container not found');
        return;
    }
    
    // Clear existing content
    jobsContainer.innerHTML = '';
    
    // Check if there are jobs to display
    if (!jobs || jobs.length === 0) {
        const noJobsMessage = document.createElement('p');
        noJobsMessage.className = 'no-jobs-message';
        noJobsMessage.textContent = 'No job entries to display. Please add jobs to the jobs array in script.js';
        jobsContainer.appendChild(noJobsMessage);
        return;
    }
    
    // Render each job
    jobs.forEach(job => {
        const jobCard = createJobCard(job);
        jobsContainer.appendChild(jobCard);
    });
}

// Function to create a job card element
function createJobCard(job) {
    const card = document.createElement('article');
    card.className = 'job-card';
    
    const header = document.createElement('div');
    header.className = 'job-card__header';
    
    const company = document.createElement('h3');
    company.className = 'job-card__company';
    company.textContent = job.company;
    
    const title = document.createElement('p');
    title.className = 'job-card__title';
    title.textContent = job.title;
    
    const dates = document.createElement('p');
    dates.className = 'job-card__dates';
    dates.textContent = `${job.startDate} - ${job.endDate}`;
    
    const description = document.createElement('p');
    description.className = 'job-card__description';
    description.textContent = job.description;
    
    header.appendChild(company);
    header.appendChild(title);
    header.appendChild(dates);
    
    card.appendChild(header);
    card.appendChild(description);
    
    return card;
}

// Function to set current year in footer
function setCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    renderJobs();
    setCurrentYear();
    
    // Smooth scrolling for anchor links (if needed in the future)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
