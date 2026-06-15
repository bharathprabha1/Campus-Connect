import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  // Mock Data
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [users, setUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial data fetch
    const timer = setTimeout(() => {
      setJobs([
        {
          id: 1,
          title: 'Software Engineer Intern',
          company: 'Google',
          location: 'Mountain View, CA',
          type: 'Internship',
          level: 'Entry Level',
          salary: '$40/hr',
          tags: ['Java', 'Python', 'Distributed Systems'],
          posted: '2024-02-20',
          logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDffzVtYrnJdIUadTkz8W9gUnz1drz9o1Q9Dr9jCVkRgbRp8vCiM7xFjsIyLlNOo0Tho8C01SaYSa2otpPauvXfzzZjAf9zDHXxGkXhG1L1NR3UvhDx1VNliJUZY_J4csr2K3Y89UkcgTsZOYkrAeQNrd13gMJxkOoVMQRrx7Zg-lV_uV-9iT13KIOrP5j4XUPAaVjuXD4AKafrSmaslPaayTqB1yMSbYKhvnVNh_YEhGbk7spYCuvxWTzvUNjCX_MooLdTLiEGldE',
          status: 'Approved',
          postedBy: 'alumni1',
          applicants: 12,
          views: 145,
          description: 'Join our team as a Software Engineer Intern and work on real-world projects that impact millions of users. You will collaborate with experienced engineers to design, develop, and test software solutions.',
          details: 'Responsibilities include writing clean, efficient code, debugging complex issues, and participating in code reviews. Candidates should have a strong foundation in computer science principles and proficiency in at least one major programming language.'
        },
        {
          id: 2,
          title: 'Frontend Developer',
          company: 'Netflix',
          location: 'Remote',
          type: 'Full-time',
          level: 'Mid Level',
          salary: '$120k - $150k',
          tags: ['React', 'TypeScript', 'CSS'],
          posted: '2024-02-18',
          logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOJsyrbrR-5SL1F78z7VKroxYORYOLt8jqaVkrXXYV8hKqzFNeTJjlJXcZLFc-ScWNjFWeW2CamtNnnUDCNMbHu_4vJfLIMLMt2x2T9TcN6woiZ6HR--gvgVm4oE2nkDTV1Wki8aodz9OcenPmyLtKD6JB0oaQOkS5M5JmYgUen_R3dv57CZdLJrii7tcWK0kmMzxx2LDDZqQpRS2_67adXKIHsxrprJu27LMfvSaI2kpkjfP4zJl9RQ83qpgVQ8Oj5Ti0OD3Hvls',
          status: 'Approved',
          postedBy: 'alumni2',
          applicants: 45,
          views: 320,
          description: 'We are looking for a skilled Frontend Developer to build intuitive and responsive user interfaces for our streaming platform. You will work closely with designers and backend engineers to deliver high-quality web experiences.',
          details: 'Key requirements include expertise in React, TypeScript, and modern CSS frameworks. Experience with performance optimization and accessibility best practices is highly desirable. You will be responsible for implementing new features and maintaining existing codebases.'
        },
        {
          id: 3,
          title: 'Product Designer',
          company: 'Airbnb',
          location: 'San Francisco, CA',
          type: 'Full-time',
          level: 'Senior Level',
          salary: '$110k - $140k',
          tags: ['Figma', 'UI/UX', 'Prototyping'],
          posted: '2024-02-15',
          logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOGzcVPhlv0eeLIikYWqY0RfXFJE0afY3Vf3M8bRA4ejAxX4-cl9wkVRLt7UbOQ2AV4rEdajyeRJJ7841-iIZ5QGv3K5e3W30gbc_1YdceKp-2giGKZenU0v0cihojSPvJ9N_CauRMXxmpG8BZmZbKq5NLjWOd7zfoM2COqbeQTVjhtBwX5ubyJm_eVj8kVq5hzRM-FKv9K5vUECgCcDSSFnLrqaGA5lNwYbp6EkBZj1wAN1_ldWigAUjBHKvSAuul08_k37pG5Bg',
          status: 'Pending',
          postedBy: 'alumni1',
          applicants: 0,
          views: 12,
          description: 'Airbnb is seeking a creative Product Designer to shape the future of travel. You will design end-to-end user experiences that inspire and delight our global community of hosts and guests.',
          details: 'You will lead design projects from concept to launch, collaborating with cross-functional teams. Proficiency in Figma and prototyping tools is essential. A strong portfolio demonstrating user-centered design thinking and visual excellence is required.'
        },
        {
          id: 4,
          title: 'Data Scientist',
          company: 'Spotify',
          location: 'New York, NY',
          type: 'Full-time',
          level: 'Mid Level',
          salary: '$130k - $160k',
          tags: ['Python', 'Machine Learning', 'SQL'],
          posted: '2024-02-14',
          logo: 'https://logo.clearbit.com/spotify.com',
          status: 'Approved',
          postedBy: 'alumni2',
          applicants: 28,
          views: 210,
          description: 'Join Spotify as a Data Scientist and help us personalize the audio experience for millions of users. You will build machine learning models and analyze large datasets to drive product decisions.',
          details: 'Experience with Python, SQL, and ML libraries (scikit-learn, TensorFlow) is required. Strong statistical background and ability to communicate insights to stakeholders are essential.'
        },
        {
          id: 5,
          title: 'Backend Engineer',
          company: 'Uber',
          location: 'Seattle, WA',
          type: 'Full-time',
          level: 'Senior Level',
          salary: '$140k - $170k',
          tags: ['Go', 'Microservices', 'Kubernetes'],
          posted: '2024-02-12',
          logo: 'https://logo.clearbit.com/uber.com',
          status: 'Approved',
          postedBy: 'alumni1',
          applicants: 15,
          views: 180,
          description: 'Uber is looking for a Backend Engineer to build scalable and reliable systems that power our global transportation network. You will work on high-throughput services and solve complex distributed systems challenges.',
          details: 'Proficiency in Go or Java is required. Experience with microservices architecture, Kubernetes, and cloud platforms (AWS/GCP) is highly preferred.'
        },
        {
          id: 6,
          title: 'Marketing Intern',
          company: 'Tesla',
          location: 'Austin, TX',
          type: 'Internship',
          level: 'Entry Level',
          salary: '$35/hr',
          tags: ['Marketing', 'Social Media', 'Content Creation'],
          posted: '2024-02-10',
          logo: 'https://logo.clearbit.com/tesla.com',
          status: 'Approved',
          postedBy: 'alumni3',
          applicants: 50,
          views: 400,
          description: 'Tesla is offering a Marketing Internship for creative individuals passionate about sustainable energy. You will assist in creating social media content, organizing events, and analyzing marketing campaigns.',
          details: 'Currently pursuing a degree in Marketing or related field. Strong communication skills and familiarity with social media platforms are required.'
        },
        {
          id: 7,
          title: 'DevOps Engineer',
          company: 'Amazon',
          location: 'Seattle, WA',
          type: 'Full-time',
          level: 'Mid Level',
          salary: '$125k - $155k',
          tags: ['AWS', 'CI/CD', 'Terraform'],
          posted: '2024-02-08',
          logo: 'https://logo.clearbit.com/amazon.com',
          status: 'Approved',
          postedBy: 'alumni2',
          applicants: 20,
          views: 150,
          description: 'Amazon Web Services is seeking a DevOps Engineer to automate and optimize our infrastructure. You will build CI/CD pipelines, manage cloud resources, and ensure system reliability.',
          details: 'Experience with AWS services, Terraform, and scripting (Python/Bash) is required. Knowledge of containerization (Docker) and monitoring tools is a plus.'
        },
        {
          id: 8,
          title: 'UX Researcher',
          company: 'Microsoft',
          location: 'Redmond, WA',
          type: 'Contract',
          level: 'Mid Level',
          salary: '$60/hr',
          tags: ['User Research', 'Usability Testing', 'Interviews'],
          posted: '2024-02-05',
          logo: 'https://logo.clearbit.com/microsoft.com',
          status: 'Approved',
          postedBy: 'alumni1',
          applicants: 8,
          views: 90,
          description: 'Microsoft is looking for a UX Researcher to help us understand user needs and improve our products. You will conduct usability studies, interviews, and surveys to gather actionable insights.',
          details: 'Strong background in qualitative and quantitative research methods. Ability to synthesize findings and present them to product teams is essential.'
        },
        {
          id: 9,
          title: 'Mobile Developer',
          company: 'Snapchat',
          location: 'Los Angeles, CA',
          type: 'Full-time',
          level: 'Entry Level',
          salary: '$115k - $135k',
          tags: ['Swift', 'iOS', 'Mobile'],
          posted: '2024-02-03',
          logo: 'https://logo.clearbit.com/snapchat.com',
          status: 'Approved',
          postedBy: 'alumni3',
          applicants: 35,
          views: 250,
          description: 'Snapchat is hiring a Mobile Developer to build fun and engaging features for our iOS app. You will work with a talented team of engineers and designers to create innovative camera experiences.',
          details: 'Proficiency in Swift and iOS development is required. Passion for mobile apps and augmented reality is a plus.'
        },
        {
          id: 10,
          title: 'Sales Associate',
          company: 'Salesforce',
          location: 'San Francisco, CA',
          type: 'Full-time',
          level: 'Entry Level',
          salary: '$80k + Commission',
          tags: ['Sales', 'CRM', 'Communication'],
          posted: '2024-02-01',
          logo: 'https://logo.clearbit.com/salesforce.com',
          status: 'Approved',
          postedBy: 'alumni2',
          applicants: 60,
          views: 500,
          description: 'Salesforce is looking for a Sales Associate to join our dynamic sales team. You will identify new business opportunities, build relationships with clients, and close deals.',
          details: 'Strong communication and interpersonal skills are required. Previous sales experience or a desire to learn is preferred.'
        },
        {
          id: 11,
          title: 'Cybersecurity Analyst',
          company: 'CrowdStrike',
          location: 'Remote',
          type: 'Full-time',
          level: 'Senior Level',
          salary: '$150k - $180k',
          tags: ['Security', 'Network', 'Threat Analysis'],
          posted: '2024-01-28',
          logo: 'https://logo.clearbit.com/crowdstrike.com',
          status: 'Approved',
          postedBy: 'alumni1',
          applicants: 10,
          views: 110,
          description: 'CrowdStrike is seeking a Cybersecurity Analyst to monitor and defend our networks against cyber threats. You will analyze security incidents, conduct vulnerability assessments, and implement security measures.',
          details: 'Experience with SIEM tools, network security, and incident response is required. Relevant certifications (CISSP, CEH) are highly desirable.'
        },
        {
          id: 12,
          title: 'Content Writer',
          company: 'HubSpot',
          location: 'Cambridge, MA',
          type: 'Part-time',
          level: 'Entry Level',
          salary: '$30/hr',
          tags: ['Writing', 'SEO', 'Marketing'],
          posted: '2024-01-25',
          logo: 'https://logo.clearbit.com/hubspot.com',
          status: 'Approved',
          postedBy: 'alumni3',
          applicants: 40,
          views: 280,
          description: 'HubSpot is looking for a Content Writer to create engaging blog posts, articles, and marketing copy. You will research topics, optimize content for SEO, and collaborate with the marketing team.',
          details: 'Excellent writing and editing skills are required. Knowledge of SEO best practices and content marketing strategies is a plus.'
        },
        {
          id: 13,
          title: 'Machine Learning Engineer',
          company: 'OpenAI',
          location: 'San Francisco, CA',
          type: 'Full-time',
          level: 'Senior Level',
          salary: '$200k - $300k',
          tags: ['Python', 'PyTorch', 'NLP'],
          posted: '2024-01-20',
          logo: 'https://logo.clearbit.com/openai.com',
          status: 'Approved',
          postedBy: 'alumni1',
          applicants: 100,
          views: 1200,
          description: 'OpenAI is hiring a Machine Learning Engineer to advance the state of the art in artificial intelligence. You will research and develop new algorithms, train large language models, and deploy them to production.',
          details: 'Deep understanding of deep learning and NLP is required. Experience with PyTorch or TensorFlow and large-scale distributed training is essential.'
        },
        {
          id: 14,
          title: 'Full Stack Developer',
          company: 'Stripe',
          location: 'Remote',
          type: 'Full-time',
          level: 'Senior Level',
          salary: '$160k - $190k',
          tags: ['Ruby', 'React', 'API Design'],
          posted: '2024-01-18',
          logo: 'https://logo.clearbit.com/stripe.com',
          status: 'Approved',
          postedBy: 'alumni2',
          applicants: 55,
          views: 600,
          description: 'Stripe is looking for a Full Stack Developer to help build the economic infrastructure for the internet. You will work on core payments products and developer tools.',
          details: 'Experience with Ruby on Rails and React is preferred. Strong understanding of API design and distributed systems is required.'
        },
        {
          id: 15,
          title: 'Cloud Architect',
          company: 'Oracle',
          location: 'Austin, TX',
          type: 'Full-time',
          level: 'Senior Level',
          salary: '$150k - $180k',
          tags: ['Cloud', 'OCI', 'Architecture'],
          posted: '2024-01-15',
          logo: 'https://logo.clearbit.com/oracle.com',
          status: 'Approved',
          postedBy: 'alumni1',
          applicants: 12,
          views: 130,
          description: 'Oracle is seeking a Cloud Architect to design and implement cloud solutions for enterprise customers. You will work with OCI and help customers migrate their workloads to the cloud.',
          details: 'Deep knowledge of cloud computing concepts and Oracle Cloud Infrastructure is required. Experience with enterprise architecture and solution design is essential.'
        },
        {
          id: 16,
          title: 'Game Developer',
          company: 'Electronic Arts',
          location: 'Los Angeles, CA',
          type: 'Full-time',
          level: 'Mid Level',
          salary: '$100k - $130k',
          tags: ['C++', 'Unreal Engine', 'Game Design'],
          posted: '2024-01-12',
          logo: 'https://logo.clearbit.com/ea.com',
          status: 'Approved',
          postedBy: 'alumni3',
          applicants: 45,
          views: 350,
          description: 'EA is hiring a Game Developer to work on our next AAA title. You will implement gameplay mechanics, optimize performance, and collaborate with artists and designers.',
          details: 'Proficiency in C++ and experience with Unreal Engine or Unity is required. Passion for video games and strong problem-solving skills are a plus.'
        },
        {
          id: 17,
          title: 'Network Engineer',
          company: 'Cisco',
          location: 'San Jose, CA',
          type: 'Full-time',
          level: 'Mid Level',
          salary: '$110k - $140k',
          tags: ['Networking', 'Routing', 'Switching'],
          posted: '2024-01-10',
          logo: 'https://logo.clearbit.com/cisco.com',
          status: 'Approved',
          postedBy: 'alumni2',
          applicants: 18,
          views: 160,
          description: 'Cisco is looking for a Network Engineer to design and maintain our global network infrastructure. You will troubleshoot network issues, configure routers and switches, and ensure network security.',
          details: 'CCNA or CCNP certification is required. Experience with BGP, OSPF, and network automation tools is highly desirable.'
        },
        {
          id: 18,
          title: 'Database Administrator',
          company: 'IBM',
          location: 'Armonk, NY',
          type: 'Contract',
          level: 'Senior Level',
          salary: '$70/hr',
          tags: ['SQL', 'DB2', 'Database Management'],
          posted: '2024-01-08',
          logo: 'https://logo.clearbit.com/ibm.com',
          status: 'Approved',
          postedBy: 'alumni1',
          applicants: 5,
          views: 80,
          description: 'IBM is seeking a Database Administrator to manage our enterprise databases. You will perform backups, optimize queries, and ensure data integrity and availability.',
          details: 'Strong knowledge of SQL and database administration principles is required. Experience with DB2 or Oracle Database is preferred.'
        }
      ]);

      setApplications([
        { id: 1, userId: 4, jobId: 1, company: 'Google', role: 'Software Engineer Intern', date: '2024-02-20', status: 'Interviewing' },
        { id: 2, userId: 5, jobId: 2, company: 'Netflix', role: 'Frontend Developer', date: '2024-02-18', status: 'Applied' },
      ]);

      setUsers([
        { id: 1, name: 'Sarah Connor', email: 'sarah.c@example.com', gradYear: '2020', dept: 'Computer Science', role: 'alumni', status: 'Pending', jobTitle: 'Software Engineer', company: 'Google' },
        { id: 2, name: 'John Reese', email: 'john.r@example.com', gradYear: '2019', dept: 'Mechanical Eng.', role: 'alumni', status: 'Verified', jobTitle: 'Product Manager', company: 'Tesla' },
        { id: 3, name: 'Harold Finch', email: 'harold.f@example.com', gradYear: '2018', dept: 'Electrical Eng.', role: 'alumni', status: 'Pending', jobTitle: 'Data Scientist', company: 'OpenAI' },
        { id: 4, name: 'Marcus Wright', email: 'marcus.w@example.com', phone: '+1 555 0123', gradYear: '2025', dept: 'Computer Science', role: 'student', status: 'Verified', resumeSummary: 'Passionate software developer with experience in React and Node.js. Strong problem-solving skills and a quick learner.' },
        { id: 5, name: 'Kyle Reese', email: 'kyle.r@example.com', phone: '+1 555 0456', gradYear: '2024', dept: 'Information Tech.', role: 'student', status: 'Verified', resumeSummary: 'IT enthusiast with a focus on network security and cloud infrastructure. Certified in AWS and CompTIA Security+.' },
        { id: 6, name: 'Grace Harper', email: 'grace.h@example.com', phone: '+1 555 0789', gradYear: '2026', dept: 'Electronics Eng.', role: 'student', status: 'Verified', resumeSummary: 'Electronics engineering student interested in embedded systems and IoT. Proficient in C++ and Python.' },
      ]);

      setNotifications([
        { id: 1, userId: 'student', title: 'Welcome!', message: 'Welcome to the Placement Portal.', date: '2024-02-20', read: false, type: 'info' },
      ]);

      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Actions
  const addNotification = (notif) => {
    const newNotif = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      read: false,
      ...notif
    };
    setNotifications([newNotif, ...notifications]);
  };

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const addJob = (job) => {
    const newJob = {
      ...job,
      id: jobs.length + 1,
      posted: new Date().toISOString().split('T')[0],
      status: 'Pending', // Requires admin approval
      applicants: 0,
      views: 0,
      logo: 'https://via.placeholder.com/50' // Default logo
    };
    setJobs([newJob, ...jobs]);
  };

  const updateJobStatus = (id, status) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, status } : j));
  };

  const updateJob = (id, updatedJob) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, ...updatedJob } : j));
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter(j => j.id !== id));
  };

  const updateApplicationStatus = (id, status) => {
    const app = applications.find(a => a.id === id);
    if (!app) return;

    setApplications(applications.map(a => a.id === id ? { ...a, status } : a));
    
    addNotification({
      userId: 'student',
      title: 'Application Update',
      message: `Your application for ${app.role} at ${app.company} has been updated to: ${status}`,
      type: 'status'
    });
  };

  const applyToJob = (job) => {
    const exists = applications.find(app => app.jobId === job.id);
    if (exists) return;
    
    const newApp = {
      id: applications.length + 1,
      jobId: job.id,
      company: job.company,
      role: job.title,
      date: new Date().toISOString().split('T')[0],
      status: 'Applied'
    };
    setApplications([newApp, ...applications]);
    
    addNotification({
      userId: 'student',
      title: 'Application Successful',
      message: `You have successfully applied for the ${job.title} position at ${job.company}.`,
      type: 'success'
    });
    
    // Increment applicant count
    setJobs(jobs.map(j => j.id === job.id ? { ...j, applicants: j.applicants + 1 } : j));
  };

  const verifyUser = (id, status) => {
    setUsers(users.map(u => u.id === id ? { ...u, status } : u));
  };

  return (
    <DataContext.Provider value={{
      jobs,
      applications,
      users,
      notifications,
      isLoading,
      addJob,
      updateJobStatus,
      updateJob,
      deleteJob,
      updateApplicationStatus,
      applyToJob,
      verifyUser,
      addNotification,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      clearNotifications
    }}>
      {children}
    </DataContext.Provider>
  );
};
