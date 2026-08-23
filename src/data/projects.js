export const projects = [
  {
    slug: 'ministry-project-management',
    title: 'Project Management System',
    client: 'Ministry of Industries, Bangladesh',
    year: '2023',
    category: 'Django',
    featured: true,
    showOnLanding: true,
    image: '/projects/ministry-project-management.svg',
    gallery: [
      '/projects/ministry-project-management.svg',
      '/projects/ministry-dashboard.svg',
      '/projects/ministry-reports.svg'
    ],
    backend: ['Django', 'DRF', 'MySQL', 'RBAC'],
    frontend: ['Bootstrap', 'Admin UI'],
    highlights: [
      'Government-grade project tracking with approval workflows',
      'Role-based dashboards for officers and administrators',
      'Reporting APIs with export and audit trails'
    ],
    description:
      'End-to-end platform for ministry project lifecycle — planning, milestones, budgets, and compliance reporting.',
    overview:
      'A national-scale project management platform built for the Ministry of Industries to track initiatives, budgets, milestones, and officer assignments with strict access control.',
    role: 'Full Stack Developer',
    duration: '10+ months',
    challenges: [
      'Complex approval chains across departments and officer levels',
      'Large reporting datasets with export requirements',
      'Strict RBAC for government compliance'
    ],
    solutions: [
      'Django REST Framework APIs with granular permission classes',
      'Optimized MySQL queries and paginated report endpoints',
      'Audit-friendly activity logging on critical state changes'
    ],
    outcomes: [
      'Centralized project visibility for ministry stakeholders',
      'Reduced manual reporting through automated exports',
      'Stable production deployment on Linux infrastructure'
    ],
    liveUrl: '',
    githubUrl: ''
  },
  {
    slug: 'roclo-crm',
    title: 'Roclo CRM',
    client: 'Roclo · United Kingdom',
    year: '2024',
    category: 'Django',
    featured: false,
    showOnLanding: true,
    image: '/projects/roclo-crm.svg',
    gallery: ['/projects/roclo-crm.svg', '/projects/roclo-pipeline.svg'],
    backend: ['Django', 'PostgreSQL', 'Celery', 'Docker'],
    frontend: ['Vue.js'],
    highlights: [
      'Lead & customer lifecycle management',
      'Automated email reports',
      'Dockerized production deploy'
    ],
    description: 'CRM suite for UK client with pipeline tracking and internal analytics.',
    overview:
      'Customer relationship management system for a UK business — managing leads, deals, follow-ups, and automated internal reporting.',
    role: 'Backend / Full Stack Developer',
    duration: '6 months',
    challenges: [
      'Scheduled report generation without blocking web requests',
      'Multi-stage sales pipeline with custom fields',
      'Reliable deployment across environments'
    ],
    solutions: [
      'Celery workers for async report and email jobs',
      'Flexible pipeline models with PostgreSQL JSON fields where needed',
      'Docker Compose for consistent staging and production'
    ],
    outcomes: [
      'Sales team visibility into full customer lifecycle',
      'Automated weekly summaries to stakeholders',
      'Maintainable containerized release process'
    ],
    liveUrl: '',
    githubUrl: ''
  },
  {
    slug: 'case-management',
    title: 'Case Management System',
    client: 'Enterprise operations',
    year: '2023',
    category: 'Laravel',
    featured: false,
    showOnLanding: true,
    image: '/projects/case-management.svg',
    gallery: ['/projects/case-management.svg'],
    backend: ['Laravel', 'REST API', 'MySQL'],
    frontend: ['Vue.js', 'SPA'],
    highlights: [
      'Case status workflows & assignments',
      'REST API for mobile & web clients',
      'Team dashboards'
    ],
    description: 'Operational case tracking with assignment rules and SLA monitoring.',
    overview:
      'Workflow-driven case management for operations teams — track status, assignments, deadlines, and team workload from a Vue.js SPA.',
    role: 'Full Stack Developer',
    duration: '5 months',
    challenges: [
      'Configurable status transitions per case type',
      'Real-time team workload visibility',
      'API consistency for future mobile clients'
    ],
    solutions: [
      'Laravel API resources with policy-based authorization',
      'State machine pattern for case status changes',
      'Dashboard aggregations with indexed MySQL queries'
    ],
    outcomes: [
      'Faster case resolution through clear ownership',
      'Single API layer for web and planned mobile apps',
      'Operational metrics for management reviews'
    ],
    liveUrl: '',
    githubUrl: ''
  },
  {
    slug: 'iot-garments-monitoring',
    title: 'IoT Garments Monitoring',
    client: 'Factory analytics',
    year: '2024',
    category: 'IoT',
    featured: false,
    showOnLanding: true,
    image: '/projects/iot-garments.svg',
    gallery: ['/projects/iot-garments.svg', '/projects/iot-dashboard.svg'],
    backend: ['FastAPI', 'Docker', 'WebSockets'],
    frontend: ['Vue.js', 'Charts'],
    highlights: [
      'Real-time device metric ingestion',
      'Alert rules & threshold notifications',
      'Factory floor dashboards'
    ],
    description: 'Monitors garment production lines with live sensor data and alerts.',
    overview:
      'Factory monitoring platform ingesting IoT device metrics, evaluating alert rules server-side, and displaying live dashboards for production supervisors.',
    role: 'Backend Developer',
    duration: '4 months',
    challenges: [
      'High-frequency sensor data ingestion',
      'Low-latency alert delivery',
      'Readable dashboards for non-technical staff'
    ],
    solutions: [
      'FastAPI endpoints optimized for batch metric posts',
      'Threshold engine with notification hooks',
      'Vue.js charts with WebSocket updates for live views'
    ],
    outcomes: [
      'Earlier detection of line issues via automated alerts',
      'Centralized view of factory floor performance',
      'Containerized services for on-prem deployment'
    ],
    liveUrl: '',
    githubUrl: ''
  },
  {
    slug: 'defense-today-news',
    title: 'Defense Today News',
    client: 'Media · Publishing',
    year: '2022',
    category: 'Content',
    featured: false,
    showOnLanding: true,
    image: '/projects/defense-today.svg',
    gallery: ['/projects/defense-today.svg'],
    backend: ['Django', 'PostgreSQL'],
    frontend: ['Bootstrap'],
    highlights: ['CMS with category & tag APIs', 'SEO-optimized article pages', 'Editor scheduling'],
    description: 'Defense news portal with high-traffic article delivery and editorial CMS.',
    overview:
      'News publishing platform with editorial CMS, category management, and SEO-focused public article pages served from a Django backend.',
    role: 'Full Stack Developer',
    duration: '6 months',
    challenges: ['Editorial workflow for drafts and publishing', 'SEO performance for article pages', 'Category-heavy content structure'],
    solutions: [
      'Draft/publish states with editor permissions',
      'Optimized PostgreSQL queries and caching for listings',
      'Structured metadata and clean URL patterns'
    ],
    outcomes: ['Streamlined editor workflow', 'Stable traffic handling for popular articles', 'Maintainable content taxonomy'],
    liveUrl: '',
    githubUrl: ''
  },
  {
    slug: 'people-news-bd',
    title: 'People News BD',
    client: 'Media · Bangladesh',
    year: '2023',
    category: 'Content',
    featured: false,
    showOnLanding: true,
    image: '/projects/people-news.svg',
    gallery: ['/projects/people-news.svg'],
    backend: ['Laravel', 'MySQL'],
    frontend: ['Vue.js'],
    highlights: [
      'Draft → publish editorial flow',
      'Author permissions & media library',
      'Public REST API for frontend'
    ],
    description: 'Bangla news portal with editorial backend and responsive public site.',
    overview:
      'Bangla-language news portal with Laravel editorial backend and Vue.js public site consuming REST APIs.',
    role: 'Full Stack Developer',
    duration: '5 months',
    challenges: ['Bangla content and URL handling', 'Media library for editors', 'Decoupled public frontend'],
    solutions: [
      'Laravel API for articles, categories, and media',
      'Role-based editor and author permissions',
      'Vue.js SSR-friendly public pages via API'
    ],
    outcomes: ['Faster publishing for editorial team', 'Responsive reader experience', 'Clear API boundary for future apps'],
    liveUrl: '',
    githubUrl: ''
  },
  {
    slug: 'ecommerce-admin-api',
    title: 'E-commerce Admin API',
    client: 'Startup · Internal',
    year: '2024',
    category: 'Django',
    featured: false,
    showOnLanding: false,
    image: '/projects/ecommerce-api.svg',
    gallery: ['/projects/ecommerce-api.svg'],
    backend: ['Django', 'DRF', 'Redis', 'Stripe'],
    frontend: ['React'],
    highlights: [
      'Product catalog & inventory APIs',
      'Order processing & payment hooks',
      'Redis caching for catalog'
    ],
    description: 'Backend APIs powering an e-commerce admin with payments and inventory.',
    overview: 'Headless e-commerce admin backend with catalog, inventory, orders, and Stripe payment integration.',
    role: 'Backend Developer',
    duration: '3 months',
    challenges: ['Inventory consistency under concurrent orders', 'Payment webhook reliability', 'Catalog performance'],
    solutions: [
      'Transactional order processing in Django',
      'Stripe webhook handlers with idempotency checks',
      'Redis cache for hot catalog reads'
    ],
    outcomes: ['Stable order pipeline', 'Faster catalog API responses', 'React admin consuming clean DRF APIs'],
    liveUrl: '',
    githubUrl: ''
  },
  {
    slug: 'hr-attendance-portal',
    title: 'HR Attendance Portal',
    client: 'SME · Bangladesh',
    year: '2022',
    category: 'Laravel',
    featured: false,
    showOnLanding: false,
    image: '/projects/hr-attendance.svg',
    gallery: ['/projects/hr-attendance.svg'],
    backend: ['Laravel', 'MySQL'],
    frontend: ['Bootstrap'],
    highlights: [
      'Clock-in/out with geo validation',
      'Leave requests & approval chain',
      'Monthly attendance reports'
    ],
    description: 'HR system for attendance, leave management, and payroll-ready reports.',
    overview: 'HR portal for SME attendance tracking, leave approvals, and monthly reports exportable for payroll.',
    role: 'Full Stack Developer',
    duration: '4 months',
    challenges: ['Geo-validated clock events', 'Multi-level leave approvals', 'Accurate monthly rollups'],
    solutions: [
      'Laravel policies for manager approval chains',
      'Attendance rules engine with configurable shifts',
      'Report generation with filtered date ranges'
    ],
    outcomes: ['Reduced manual attendance tracking', 'Clear leave audit trail', 'Payroll-ready monthly exports'],
    liveUrl: '',
    githubUrl: ''
  }
]

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProject() {
  return projects.find((p) => p.featured) || projects[0]
}

export function getLandingProjects() {
  return projects.filter((p) => p.showOnLanding)
}

export function getRelatedProjects(slug, limit = 3) {
  const current = getProjectBySlug(slug)
  if (!current) return []
  return projects.filter((p) => p.slug !== slug && p.category === current.category).slice(0, limit)
}
