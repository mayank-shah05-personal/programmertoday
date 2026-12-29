export const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

export function url(path: string = '') {
  if (!path || path === '/') return base || '/';
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export interface Track {
  id: string;
  title: string;
  description: string;
  icon: string;
  categorySlugs: string[];
  menuId?: string;
  color: string;
  badge: string;
}

export const TRACKS: Track[] = [
  {
    id: 'java-tutorials',
    title: 'Java Track',
    description: 'Master Core Java, OOPs, Collections, JVM Architecture, Multithreading & Java 8 Features.',
    icon: '☕',
    categorySlugs: ['java-tutorials', 'java-core', 'java-collections', 'java-exceptions', 'java-java8'],
    color: 'from-amber-500 to-orange-600',
    badge: 'Popular',
  },
  {
    id: 'springboot',
    title: 'Spring Boot',
    description: 'Enterprise REST APIs, Microservices, Spring Data JPA, Actuator & Security.',
    icon: '🍃',
    categorySlugs: ['springboot', 'spring'],
    color: 'from-emerald-500 to-teal-600',
    badge: 'Enterprise',
  },
  {
    id: 'rest',
    title: 'RESTful WebServices',
    description: 'HTTP Methods, Status Codes, Idempotency, Jersey, Jackson & API Security.',
    icon: '⚡',
    categorySlugs: ['rest'],
    color: 'from-blue-500 to-indigo-600',
    badge: 'Core',
  },
  {
    id: 'hibernate',
    title: 'Hibernate & JPA',
    description: 'Entities, Mappings, Cascading, First & Second Level Cache, HQL & Interceptors.',
    icon: '🗄️',
    categorySlugs: ['hibernate'],
    color: 'from-purple-500 to-violet-600',
    badge: 'Database',
  },
  {
    id: 'angular',
    title: 'Angular & TypeScript',
    description: 'Components, Forms, Routing, RxJS Operators, Observables & Dependency Injection.',
    icon: '🅰️',
    categorySlugs: ['angular'],
    color: 'from-red-500 to-rose-600',
    badge: 'Frontend',
  },
  {
    id: 'reactjs',
    title: 'React.js',
    description: 'JSX, State & Props, Virtual DOM, React Router, Hooks & Lifecycle Methods.',
    icon: '⚛️',
    categorySlugs: ['reactjs'],
    color: 'from-cyan-500 to-blue-600',
    badge: 'Frontend',
  },
  {
    id: 'kafka',
    title: 'Apache Kafka',
    description: 'Distributed Event Streaming, Architecture, CLI commands & Java Producer/Consumer.',
    icon: '📨',
    categorySlugs: ['kafka'],
    color: 'from-pink-500 to-rose-600',
    badge: 'Streaming',
  },
  {
    id: 'docker',
    title: 'Docker & DevOps',
    description: 'Containerization, Docker Architecture, CLI Commands & Java Apps in Docker.',
    icon: '🐳',
    categorySlugs: ['docker'],
    color: 'from-sky-500 to-blue-600',
    badge: 'DevOps',
  },
  {
    id: 'datastructures',
    title: 'Data Structures & Algorithms',
    description: 'Stack, Queue, Priority Queue, Bubble Sort, Merge Sort & Complexity Analysis.',
    icon: '📊',
    categorySlugs: ['datastructures'],
    color: 'from-indigo-500 to-purple-600',
    badge: 'Computer Science',
  },
  {
    id: 'dev-tools',
    title: 'Git, Maven & Gradle',
    description: 'Version Control, Git Merge vs Rebase, Maven POM setup & Gradle Automation.',
    icon: '🛠️',
    categorySlugs: ['git', 'maven-gradle'],
    color: 'from-gray-600 to-slate-800',
    badge: 'Tools',
  },
  {
    id: 'blog',
    title: 'Architecture & Design Patterns',
    description: 'Microservices Design Patterns, Singleton, Best Practices & Technical Insights.',
    icon: '💡',
    categorySlugs: ['blog', 'general'],
    color: 'from-yellow-500 to-amber-600',
    badge: 'Articles',
  },
];

export const TOP_NAV_LINKS = [
  { title: 'Home', href: '/' },
  { title: 'Java', href: '/java-tutorials' },
  { title: 'Spring Boot', href: '/springboot' },
  { title: 'REST', href: '/rest' },
  { title: 'Hibernate', href: '/hibernate' },
  { title: 'Angular', href: '/angular' },
  { title: 'React', href: '/reactjs' },
  { title: 'Kafka', href: '/kafka' },
  { title: 'Docker', href: '/docker' },
  { title: 'Blog', href: '/blog' },
  { title: 'About', href: '/about-us' },
];
