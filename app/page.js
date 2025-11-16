'use client'
import { useState, useEffect } from 'react';

export default function PersonalPortfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Personal Information - UPDATE THESE WITH YOUR INFO
  const personalInfo = {
    name: "Rajesh",
    title: "Full Stack Developer",
    location: "Your City, Country",
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    bio: "Passionate developer with expertise in modern web technologies. I love creating efficient, scalable solutions and learning new technologies. When I'm not coding, you can find me exploring new frameworks or contributing to open source.",
    shortBio: "I build digital solutions that make a difference",
    profileImage: "/api/placeholder/400/400", // Replace with your image
    resume: "/resume.pdf" // Replace with your resume path
  };

  // Social Links - UPDATE WITH YOUR LINKS
  const socialLinks = [
    { name: "GitHub", url: "https://github.com/yourusername", icon: "📚" },
    { name: "LinkedIn", url: "https://linkedin.com/in/yourusername", icon: "💼" },
    { name: "Twitter", url: "https://twitter.com/yourusername", icon: "🐦" },
    { name: "Portfolio", url: "https://yourportfolio.com", icon: "🌐" }
  ];

  // Skills - UPDATE WITH YOUR SKILLS
  const skills = [
    {
      category: "Frontend",
      items: [
        { name: "React", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "Tailwind CSS", level: 88 },
        { name: "JavaScript", level: 92 }
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", level: 85 },
        { name: "Python", level: 78 },
        { name: "PostgreSQL", level: 75 },
        { name: "MongoDB", level: 72 },
        { name: "Express", level: 80 }
      ]
    },
    {
      category: "Tools & Others",
      items: [
        { name: "Git", level: 90 },
        { name: "Docker", level: 70 },
        { name: "AWS", level: 65 },
        { name: "Figma", level: 75 },
        { name: "Jest", level: 78 }
      ]
    }
  ];

  // Projects - UPDATE WITH YOUR PROJECTS
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with modern features and responsive design.",
      image: "/api/placeholder/600/400",
      technologies: ["Next.js", "Stripe", "MongoDB", "Tailwind"],
      liveUrl: "https://your-project.com",
      githubUrl: "https://github.com/yourusername/project",
      featured: true
    },
    {
      title: "Task Management App",
      description: "Productivity application with real-time collaboration features.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      liveUrl: "https://your-taskapp.com",
      githubUrl: "https://github.com/yourusername/taskapp",
      featured: true
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather application with analytics and forecasting.",
      image: "/api/placeholder/600/400",
      technologies: ["Vue.js", "Chart.js", "API Integration"],
      liveUrl: "https://your-weather.com",
      githubUrl: "https://github.com/yourusername/weather",
      featured: false
    },
    {
      title: "Social Media Analytics",
      description: "Analytics platform for social media performance tracking.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "D3.js", "Node.js", "MySQL"],
      liveUrl: "https://your-analytics.com",
      githubUrl: "https://github.com/yourusername/analytics",
      featured: false
    }
  ];

  // Experience - UPDATE WITH YOUR EXPERIENCE
  const experience = [
    {
      period: "2022 - Present",
      role: "Senior Full Stack Developer",
      company: "Tech Company Inc.",
      description: "Lead development of web applications and mentor junior developers.",
      type: "work"
    },
    {
      period: "2020 - 2022",
      role: "Frontend Developer",
      company: "Digital Solutions Ltd.",
      description: "Built responsive UIs and implemented design systems.",
      type: "work"
    },
    {
      period: "2023",
      role: "AWS Certified Developer",
      company: "Amazon Web Services",
      description: "Professional certification in cloud development.",
      type: "education"
    },
    {
      period: "2019",
      role: "Computer Science Degree",
      company: "University Name",
      description: "Bachelor of Science in Computer Science.",
      type: "education"
    }
  ];

  // Stats - UPDATE WITH YOUR NUMBERS
  const stats = [
    { number: "50+", label: "Projects Completed", icon: "🚀" },
    { number: "3+", label: "Years Experience", icon: "💼" },
    { number: "25+", label: "Happy Clients", icon: "😊" },
    { number: "99%", label: "Satisfaction Rate", icon: "⭐" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode 
        ? 'dark bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-800'
    }`}>
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-500 ${
        darkMode 
          ? 'bg-gray-900/90 border-gray-700' 
          : 'bg-white/90 border-gray-200/50'
      }`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {personalInfo.name.split(' ')[0]}
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`transition-all duration-300 ${
                    activeSection === section
                      ? 'text-blue-600 font-semibold'
                      : darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
              
              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-all duration-300 ${
                  darkMode 
                    ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300' 
                    : 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                }`}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
              <button 
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-all duration-300 ${
                  darkMode 
                    ? 'bg-yellow-400 text-gray-900' 
                    : 'bg-gray-800 text-yellow-400'
                }`}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <button 
                className={`transition-colors duration-300 ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className={`md:hidden mt-4 space-y-2 rounded-xl p-4 transition-colors duration-500 ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            } shadow-lg border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`block py-2 px-4 rounded-lg transition-all duration-300 ${
                    activeSection === section
                      ? 'bg-blue-600 text-white font-semibold'
                      : darkMode 
                        ? 'text-gray-300 hover:bg-gray-700 hover:text-white' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6 text-center">
          {/* Profile Image */}
          <div className="relative mx-auto mb-8 w-32 h-32 md:w-40 md:h-40">
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-full p-1">
              <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <div className="text-4xl">👤</div>
                  <div className="text-xs mt-1">Your Photo</div>
                </div>
              </div>
            </div>
            {/* Online Status */}
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{personalInfo.name}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
            {personalInfo.title}
          </p>

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            {personalInfo.shortBio}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a 
              href="#projects" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center gap-2"
            >
              View My Work
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            
            <a 
              href={personalInfo.resume}
              className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-semibold flex items-center justify-center gap-2"
            >
              Download Resume
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-xl text-center ${
                  darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'
                }`}
              >
                <div className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-1">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</div>
                <div className="text-lg mt-1">{stat.icon}</div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-12">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 transform hover:scale-110 ${
                  darkMode 
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white' 
                    : 'bg-white text-gray-600 hover:bg-blue-100 hover:text-blue-600 shadow-lg'
                }`}
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">About Me</h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {personalInfo.bio}
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                      📧
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 dark:text-white">Email</div>
                      <div className="text-gray-600 dark:text-gray-400">{personalInfo.email}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400">
                      📱
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 dark:text-white">Phone</div>
                      <div className="text-gray-600 dark:text-gray-400">{personalInfo.phone}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-600 dark:text-purple-400">
                      📍
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800 dark:text-white">Location</div>
                      <div className="text-gray-600 dark:text-gray-400">{personalInfo.location}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className={`p-8 rounded-2xl ${
                darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'
              }`}>
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">What I Do</h3>
                <div className="space-y-4">
                  {[
                    { icon: "💻", title: "Web Development", desc: "Building responsive web applications" },
                    { icon: "📱", title: "Mobile Apps", desc: "Creating cross-platform mobile experiences" },
                    { icon: "🎨", title: "UI/UX Design", desc: "Designing intuitive user interfaces" },
                    { icon: "⚡", title: "Performance", desc: "Optimizing for speed and efficiency" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-semibold text-gray-800 dark:text-white">{item.title}</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">Skills & Technologies</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {skills.map((category, index) => (
              <div 
                key={index}
                className={`rounded-2xl p-6 ${
                  darkMode ? 'bg-gray-700' : 'bg-white shadow-lg'
                }`}
              >
                <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white text-center">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.items.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-800 dark:text-white">{skill.name}</span>
                        <span className="text-blue-600 dark:text-blue-400 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">My Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <div 
                key={index}
                className={`rounded-2xl overflow-hidden ${
                  darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'
                } border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              >
                {/* Project Image */}
                <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <div className="text-4xl mb-2">🖼️</div>
                    <div className="text-sm">Project Image</div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          darkMode 
                            ? 'bg-gray-700 text-gray-300' 
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a 
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm"
                    >
                      Live Demo
                    </a>
                    <a 
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-center py-2 rounded-lg hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-semibold text-sm"
                    >
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">Experience & Education</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {experience.map((item, index) => (
                <div 
                  key={index}
                  className={`p-6 rounded-2xl ${
                    darkMode ? 'bg-gray-700' : 'bg-white shadow-lg'
                  } border-l-4 ${
                    item.type === 'work' ? 'border-blue-500' : 'border-purple-500'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">{item.role}</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold">{item.company}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold mt-2 sm:mt-0 ${
                      item.type === 'work' 
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' 
                        : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                    }`}>
                      {item.type === 'work' ? '💼 Work' : '🎓 Education'}
                    </span>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">{item.period}</p>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">Get In Touch</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Let's Connect</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  I'm always interested in new opportunities and collaborations. Whether you have a project in mind or just want to say hello, I'd love to hear from you.
                </p>
                
                <div className="space-y-6">
                  {[
                    { icon: "📧", title: "Email", value: personalInfo.email },
                    { icon: "📱", title: "Phone", value: personalInfo.phone },
                    { icon: "📍", title: "Location", value: personalInfo.location }
                  ].map((contact, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 text-xl">
                        {contact.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 dark:text-white">{contact.title}</div>
                        <div className="text-gray-600 dark:text-gray-400">{contact.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div className={`rounded-2xl p-8 ${
                darkMode ? 'bg-gray-800' : 'bg-white shadow-lg'
              }`}>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-800 dark:text-white">Name</label>
                      <input 
                        type="text" 
                        className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-gray-800 dark:text-white"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-800 dark:text-white">Email</label>
                      <input 
                        type="email" 
                        className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-gray-800 dark:text-white"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800 dark:text-white">Subject</label>
                    <input 
                      type="text" 
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-gray-800 dark:text-white"
                      placeholder="Project discussion"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800 dark:text-white">Message</label>
                    <textarea 
                      rows="5"
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-gray-800 dark:text-white resize-none"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${
        darkMode ? 'bg-gray-900 border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-800'
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {personalInfo.name}
              </div>
              <p className="text-gray-600 dark:text-gray-400">Building amazing digital experiences</p>
            </div>
            
            <div className="flex gap-6">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
          
          <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center text-gray-500 dark:text-gray-400">
            <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}