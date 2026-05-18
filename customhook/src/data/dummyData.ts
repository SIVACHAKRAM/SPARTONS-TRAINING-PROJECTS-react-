export interface Candidate {
  id: string;
  name: string;
  email: string;
  position: string;
  experience: number;
  status: 'applied' | 'interviewing' | 'hired' | 'rejected';
  appliedDate: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract';
  status: 'open' | 'closed' | 'draft';
  applicants: number;
  postedDate: string;
}

export const dummyTenants: string[] = [
  'John Smith',
  'Sarah Johnson',
  'Michael Brown',
  'Emily Davis',
  'David Wilson',
  'Jessica Martinez',
  'Robert Taylor',
  'Amanda White',
];

export const dummyCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    position: 'Senior Developer',
    experience: 5,
    status: 'interviewing',
    appliedDate: '2024-03-10',
  },
  {
    id: '2',
    name: 'Bob Martinez',
    email: 'bob.m@example.com',
    position: 'Frontend Developer',
    experience: 3,
    status: 'applied',
    appliedDate: '2024-03-12',
  },
  {
    id: '3',
    name: 'Carol White',
    email: 'carol.w@example.com',
    position: 'Product Manager',
    experience: 7,
    status: 'hired',
    appliedDate: '2024-02-25',
  },
  {
    id: '4',
    name: 'Daniel Lee',
    email: 'daniel.l@example.com',
    position: 'Backend Developer',
    experience: 4,
    status: 'rejected',
    appliedDate: '2024-03-01',
  },
  {
    id: '5',
    name: 'Fiona Chen',
    email: 'fiona.c@example.com',
    position: 'UI/UX Designer',
    experience: 2,
    status: 'interviewing',
    appliedDate: '2024-03-08',
  },
  {
    id: '6',
    name: 'George Taylor',
    email: 'george.t@example.com',
    position: 'DevOps Engineer',
    experience: 6,
    status: 'applied',
    appliedDate: '2024-03-15',
  },
];

export const dummyJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'full-time',
    status: 'open',
    applicants: 24,
    postedDate: '2024-03-01',
  },
  {
    id: '2',
    title: 'Product Designer',
    department: 'Design',
    location: 'New York, NY',
    type: 'full-time',
    status: 'open',
    applicants: 18,
    postedDate: '2024-03-05',
  },
  {
    id: '3',
    title: 'Marketing Manager',
    department: 'Marketing',
    location: 'Remote',
    type: 'full-time',
    status: 'open',
    applicants: 32,
    postedDate: '2024-03-08',
  },
  {
    id: '4',
    title: 'Data Scientist',
    department: 'Data Science',
    location: 'Seattle, WA',
    type: 'full-time',
    status: 'closed',
    applicants: 45,
    postedDate: '2024-02-15',
  },
  {
    id: '5',
    title: 'Frontend Developer',
    department: 'Engineering',
    location: 'Austin, TX',
    type: 'contract',
    status: 'open',
    applicants: 12,
    postedDate: '2024-03-10',
  },
  {
    id: '6',
    title: 'Sales Representative',
    department: 'Sales',
    location: 'Chicago, IL',
    type: 'part-time',
    status: 'draft',
    applicants: 0,
    postedDate: '2024-03-12',
  },
];

