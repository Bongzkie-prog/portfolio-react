export const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    // { name: 'Projects', id: 'project' },
    { name: 'Contact', id: 'contact' },
];

export const servicesData = [
    {
        id: 'web-application',
        title: 'Web Application',
        shortDesc:
            'Responsive web interfaces and practical web systems built for usability, structured data, and smooth everyday use.',
        highlights: [
            'Clean, responsive layouts for desktop and mobile screens',
            'Structured interfaces for forms, dashboards, and record tracking',
            'Practical, maintainable code focused on real functionality',
        ],
    },
    {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        shortDesc:
            'Clear visual hierarchy, intuitive user flows, and straightforward interfaces that make navigation effortless.',
        highlights: [
            'Organized layouts and readable typography across viewports',
            'User-friendly flows without unnecessary visual clutter',
            'Consistent design system and interactive states',
        ],
    },
];

export const socialLinks = [
    {
        name: 'Instagram',
        handle: 'IG',
        link: 'https://www.instagram.com/bongzki3e/',
        hoverColor: 'hover:text-pink-500',
    },
    {
        name: 'GitHub',
        handle: 'GH',
        link: 'https://github.com/Bongzkie-prog',
        hoverColor: 'hover:text-white',
    },
    {
        name: 'LinkedIn',
        handle: 'IN',
        link: 'https://www.linkedin.com/in/arjay-lalas-988705292/',
        hoverColor: 'hover:text-blue-500',
    },
    {
        name: 'Indeed',
        handle: 'ID',
        link: 'https://profile.indeed.com/?hl=en_PH&co=PH&from=gnav-homepage',
        hoverColor: 'hover:text-blue-400',
    },
];

export const skills = [
    'React',
    'Tailwind CSS',
    'JavaScript',
    'HTML5 & CSS3',
    'Laravel',
    'PHP',
    'MySQL',
    'Figma',
    'UI/UX Design',
    'Responsive Web',
];

export const projectsData = [
    {
        id: 'law-office-system',
        featured: true,
        category: 'Management System',
        stackLabel: 'PHP / Laravel / MySQL',
        title: 'Law Office Management System',
        shortDesc:
            'An internal web system built to organize client records, notarial instruments, document tracking, and office workflows.',
        overview:
            'A structured management dashboard tailored for daily legal office operations. Created to replace manual logbooks and scattered spreadsheets with a searchable, easy-to-use system for client records, document statuses, and acknowledgment tracking.',
        highlights: [
            'Organized client record indexing and searchable document logs',
            'Role-based access for staff and administrative workflows',
            'Clean, straightforward dashboard for tracking daily office tasks',
        ],
        tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap',],
        liveUrl: '',
        repoUrl: 'https://github.com/Bongzkie-prog',
    },
    {
        id: 'personal-brand-portfolio',
        featured: false,
        category: 'Frontend Design',
        stackLabel: 'HTML / CSS / JS',
        title: 'Personal Brand Portfolio',
        shortDesc:
            'A responsive personal showcase focused on clean UI layout, visual hierarchy, and smooth CSS interactions.',
        overview:
            'An earlier version of my personal website built to practice responsive grid layouts, typography hierarchy, and lightweight animations without relying on heavy libraries.',
        highlights: [
            'Clean layout structure with custom CSS transitions and hover states',
            'Mobile-first responsive design across desktop and mobile screens',
            'Simple, fast-loading static frontend architecture',
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
        liveUrl: '',
        repoUrl: 'https://github.com/Bongzkie-prog',
    },
    {
        id: 'interactive-digital-cards',
        featured: false,
        category: 'Interactive Web App',
        stackLabel: 'HTML / CSS / JS Canvas',
        title: 'Interactive Digital Greeting Cards',
        shortDesc:
            'Custom multi-step interactive web cards featuring dark mode toggles, smooth animations, and downloadable keepsake graphics.',
        overview:
            'Personalized web-based greeting and milestone cards crafted for special occasions. Combines multi-step storytelling, responsive mobile layouts, and HTML5 Canvas integration so recipients can generate and download custom keepsake images.',
        highlights: [
            'Interactive multi-step flow with theme switching and custom animations',
            'Dynamic downloadable keepsake image generator using HTML5 Canvas',
            'Lightweight, mobile-friendly design built for easy link sharing',
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API', 'UI Design'],
        liveUrl: '',
        repoUrl: 'https://github.com/Bongzkie-prog',
    },
];