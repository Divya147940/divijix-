document.addEventListener('DOMContentLoaded', () => {
    // Reveal animation on scroll
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    
    // Initial check
    revealOnScroll();

    // Scroll to top logic
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Career Filtering Logic
const jobData = {
    'Technology': [
        { title: 'Senior Full Stack Developer', location: 'Remote', type: 'Full-time' },
        { title: 'Cloud Architect (AWS/Azure)', location: 'Remote', type: 'Full-time' },
        { title: 'Frontend Engineer (React)', location: 'Remote', type: 'Contract' },
        { title: 'DevOps Engineer', location: 'Remote', type: 'Full-time' }
    ],
    'Consulting': [
        { title: 'Strategy Consultant', location: 'Remote', type: 'Full-time' },
        { title: 'Business Analyst', location: 'Remote', type: 'Full-time' },
        { title: 'Digital Transformation Lead', location: 'Remote', type: 'Full-time' }
    ],
    'Digital': [
        { title: 'Digital Marketing Specialist', location: 'Remote', type: 'Full-time' },
        { title: 'UI/UX Designer', location: 'Remote', type: 'Contract' },
        { title: 'Content Strategist', location: 'Remote', type: 'Full-time' }
    ],
    'Cybersecurity': [
        { title: 'Security Analyst', location: 'Remote', type: 'Full-time' },
        { title: 'Ethical Hacker', location: 'Remote', type: 'Full-time' },
        { title: 'Network Security Engineer', location: 'Remote', type: 'Full-time' }
    ]
};

function filterJobs(category) {
    const resultsSection = document.getElementById('jobs-results');
    const jobsList = document.getElementById('jobs-list');
    const categoryTitle = document.getElementById('selected-category');

    // Update Title
    categoryTitle.innerHTML = `Open Roles in <span>${category}</span>`;
    
    // Show Section
    resultsSection.style.display = 'block';
    
    // Clear previous results
    jobsList.innerHTML = '';
    
    // Inject new jobs
    const jobs = jobData[category];
    jobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-item-card';
        jobCard.innerHTML = `
            <div class="job-info">
                <h4>${job.title}</h4>
                <p><i class="fas fa-map-marker-alt"></i> ${job.location} | <i class="fas fa-clock"></i> ${job.type}</p>
            </div>
            <button class="btn btn-secondary" onclick="openApplyModal('${job.title}')">Apply Now</button>
        `;
        jobsList.appendChild(jobCard);
    });

    // Smooth scroll to results
    setTimeout(() => {
        resultsSection.classList.add('active');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// Career Navigation Logic
function openApplyModal(jobTitle) {
    const encodedTitle = encodeURIComponent(jobTitle);
    window.location.href = `apply.html?job=${encodedTitle}`;
}

// Apply Form Submission (Kept for other pages if needed, but primary logic moved to apply.html)
const applyForm = document.getElementById('applyForm');
if (applyForm) {
    applyForm.onsubmit = (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.innerHTML = 'Submitting... <i class="fas fa-spinner fa-spin"></i>';
        btn.disabled = true;

        setTimeout(() => {
            alert('Application submitted successfully! Our talent acquisition team will contact you soon.');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            e.target.reset();
            btn.innerHTML = 'Submit Application';
            btn.disabled = false;
        }, 2000);
    }
}
