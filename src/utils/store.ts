// Local Mock CMS and Database Store using localStorage

export interface Consultation {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  service: string;
  message?: string;
  status: 'Pending' | 'Approved' | 'Declined';
  createdAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: 'Unread' | 'Read' | 'Archived';
  createdAt: string;
}

export interface CareerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  resumeName: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: 'Tax Updates' | 'GST' | 'Compliance' | 'Finance' | 'Startup Advisory' | 'Industry Trends';
  author: string;
  date: string;
  summary: string;
  content: string;
  readTime: string;
  featuredImage: string;
}

export interface Publication {
  id: string;
  title: string;
  category: 'Budget Analysis' | 'Economic Reports' | 'Industry Reports' | 'Tax Guides' | 'Compliance Guides';
  date: string;
  summary: string;
  fileSize: string;
  downloadCount: number;
}

// Initial Seeding Data
const INITIAL_BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'Navigating the New GST Amendments: A Complete Corporate Guide',
    slug: 'gst-amendments-guide-2026',
    category: 'GST',
    author: 'Rahul B. Kavale, FCA',
    date: 'June 18, 2026',
    summary: 'An in-depth analysis of the latest GST Council decisions, input tax credit modifications, and compliance schedules for multinational companies.',
    content: 'The GST landscape is evolving rapidly. In this article, we outline the major modifications made in the recent GST council meeting. Businesses must adjust their procurement and invoicing systems to comply with the new real-time input tax matching guidelines. We detail how reconciliation automation can save up to 40% in processing costs...',
    readTime: '6 min read',
    featuredImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: '2',
    title: 'Union Budget 2026-27: Critical Takeaways for MSMEs and Startups',
    slug: 'union-budget-takeaways-2026',
    category: 'Tax Updates',
    author: 'Deepak Dukare, ACA',
    date: 'February 10, 2026',
    summary: 'Explore tax holidays, direct taxation relief changes, and key capital expenditure provisions detailed in this year\'s fiscal announcements.',
    content: 'The Finance Minister introduced several revisions to corporate tax structures. Startup tax exemptions under section 80-IAC have been expanded. This breakdown covers how corporate entities can structure their investment inflows and optimize capital asset gains under the updated compliance frameworks...',
    readTime: '8 min read',
    featuredImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=60'
  },
  {
    id: '3',
    title: 'FEMA Compliance and Foreign Direct Investments: Avoid Costly Violations',
    slug: 'fema-compliance-fdi',
    category: 'Compliance',
    author: 'Meera Deshpande, Senior Director',
    date: 'April 05, 2026',
    summary: 'A strategic framework outlining reporting requirements, FDI limits, and common traps when onboarding offshore capital partners.',
    content: 'Cross-border investments require meticulous reporting to the Reserve Bank of India. Non-compliance with FEMA rules can incur penalties of up to three times the sum involved. Our regulatory compliance team highlights compliance obligations for overseas direct investments, including annual return filings...',
    readTime: '5 min read',
    featuredImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=60'
  }
];

const INITIAL_PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    title: 'Comprehensive Guide to Union Budget 2026-27',
    category: 'Budget Analysis',
    date: 'Feb 2026',
    summary: 'Our signature, comprehensive document evaluating tax slabs, capital expenditure hikes, and corporate law changes for the fiscal year.',
    fileSize: '3.4 MB',
    downloadCount: 412
  },
  {
    id: 'pub-2',
    title: 'Quarterly Corporate Tax Planning Checklist',
    category: 'Tax Guides',
    date: 'May 2026',
    summary: 'A practical roadmap for CFOs and finance leads to schedule direct and indirect tax provisions and maximize available compliance rebates.',
    fileSize: '1.8 MB',
    downloadCount: 289
  },
  {
    id: 'pub-3',
    title: 'Indian Startup Fundraising Regulatory Guide',
    category: 'Industry Reports',
    date: 'Jan 2026',
    summary: 'A reference guide outlining corporate restructuring, FEMA regulations, shareholder agreements, and compliance obligations during investment cycles.',
    fileSize: '2.5 MB',
    downloadCount: 198
  }
];

// Local Storage Helper functions (Client-safe)
const isClient = typeof window !== 'undefined';

export const getStoreData = {
  consultations: (): Consultation[] => {
    if (!isClient) return [];
    return JSON.parse(localStorage.getItem('ca_consultations') || '[]');
  },
  inquiries: (): Inquiry[] => {
    if (!isClient) return [];
    return JSON.parse(localStorage.getItem('ca_inquiries') || '[]');
  },
  careers: (): CareerApplication[] => {
    if (!isClient) return [];
    return JSON.parse(localStorage.getItem('ca_careers') || '[]');
  },
  blogs: (): BlogPost[] => {
    if (!isClient) return INITIAL_BLOGS;
    const stored = localStorage.getItem('ca_blogs');
    if (!stored) {
      localStorage.setItem('ca_blogs', JSON.stringify(INITIAL_BLOGS));
      return INITIAL_BLOGS;
    }
    return JSON.parse(stored);
  },
  publications: (): Publication[] => {
    if (!isClient) return INITIAL_PUBLICATIONS;
    const stored = localStorage.getItem('ca_publications');
    if (!stored) {
      localStorage.setItem('ca_publications', JSON.stringify(INITIAL_PUBLICATIONS));
      return INITIAL_PUBLICATIONS;
    }
    return JSON.parse(stored);
  },
  newsletters: (): string[] => {
    if (!isClient) return [];
    return JSON.parse(localStorage.getItem('ca_newsletters') || '[]');
  }
};

export const setStoreData = {
  addConsultation: (consultation: Omit<Consultation, 'id' | 'status' | 'createdAt'>): Consultation => {
    const list = getStoreData.consultations();
    const newRecord: Consultation = {
      ...consultation,
      id: 'cons-' + Math.random().toString(36).substr(2, 9),
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    list.unshift(newRecord);
    localStorage.setItem('ca_consultations', JSON.stringify(list));
    return newRecord;
  },
  updateConsultationStatus: (id: string, status: 'Approved' | 'Declined'): void => {
    const list = getStoreData.consultations();
    const updated = list.map(item => item.id === id ? { ...item, status } : item);
    localStorage.setItem('ca_consultations', JSON.stringify(updated));
  },
  addInquiry: (inquiry: Omit<Inquiry, 'id' | 'status' | 'createdAt'>): Inquiry => {
    const list = getStoreData.inquiries();
    const newRecord: Inquiry = {
      ...inquiry,
      id: 'inq-' + Math.random().toString(36).substr(2, 9),
      status: 'Unread',
      createdAt: new Date().toISOString()
    };
    list.unshift(newRecord);
    localStorage.setItem('ca_inquiries', JSON.stringify(list));
    return newRecord;
  },
  updateInquiryStatus: (id: string, status: 'Read' | 'Archived'): void => {
    const list = getStoreData.inquiries();
    const updated = list.map(item => item.id === id ? { ...item, status } : item);
    localStorage.setItem('ca_inquiries', JSON.stringify(updated));
  },
  addCareer: (application: Omit<CareerApplication, 'id' | 'createdAt'>): CareerApplication => {
    const list = getStoreData.careers();
    const newRecord: CareerApplication = {
      ...application,
      id: 'car-' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    list.unshift(newRecord);
    localStorage.setItem('ca_careers', JSON.stringify(list));
    return newRecord;
  },
  addNewsletter: (email: string): boolean => {
    const list = getStoreData.newsletters();
    if (list.includes(email)) return false;
    list.push(email);
    localStorage.setItem('ca_newsletters', JSON.stringify(list));
    return true;
  },
  addBlogPost: (post: Omit<BlogPost, 'id' | 'slug' | 'date'>): BlogPost => {
    const list = getStoreData.blogs();
    const slug = post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newRecord: BlogPost = {
      ...post,
      id: 'blog-' + Math.random().toString(36).substr(2, 9),
      slug,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })
    };
    list.unshift(newRecord);
    localStorage.setItem('ca_blogs', JSON.stringify(list));
    return newRecord;
  },
  addPublication: (pub: Omit<Publication, 'id' | 'date' | 'downloadCount'>): Publication => {
    const list = getStoreData.publications();
    const newRecord: Publication = {
      ...pub,
      id: 'pub-' + Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      downloadCount: 0
    };
    list.unshift(newRecord);
    localStorage.setItem('ca_publications', JSON.stringify(list));
    return newRecord;
  },
  incrementDownload: (id: string): void => {
    const list = getStoreData.publications();
    const updated = list.map(item => item.id === id ? { ...item, downloadCount: item.downloadCount + 1 } : item);
    localStorage.setItem('ca_publications', JSON.stringify(updated));
  }
};
