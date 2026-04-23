import React, { useState, useEffect } from 'react';
import { Moon, Sun, Github, Mail, MapPin, Calendar, Award, Code, Briefcase, GraduationCap, ExternalLink, Download, Heart, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  const [isDark, setIsDark] = useState(false);
  const [isManualToggle, setIsManualToggle] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  // Auto-detect night time and set dark theme
  useEffect(() => {
    const checkTimeAndSetTheme = () => {
      if (!isManualToggle) {
        const currentHour = new Date().getHours();
        const isNightTime = currentHour >= 18 || currentHour < 6; // 6 PM to 6 AM
        setIsDark(isNightTime);
      }
    };

    // Check immediately
    checkTimeAndSetTheme();

    // Check every minute to update theme if time changes
    const interval = setInterval(checkTimeAndSetTheme, 60000);

    return () => clearInterval(interval);
  }, [isManualToggle]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    setIsManualToggle(true); // Mark as manually toggled
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const experiences = [
    {
      title: "CB. Advisor Intern",
      company: "Royal Bank of Canada",
      location: "Kelowna, BC",
      period: "Mar 2022 – Jun 2023",
      icon: <Briefcase className="w-6 h-6" />,
      achievements: [
        "Analyzed financial profiles of 50+ clients weekly to identify needs and recommend banking and lending solutions, increasing product adoption by 15%",
        "Gathered and translated client requirements into actionable recommendations for over 200 clients, aligning solutions with business objectives",
        "Investigated and resolved account and transaction issues, achieving a 95% first-contact resolution rate while ensuring regulatory compliance",
        "Collaborated with cross-functional teams to support process improvements"
      ]
    },
    {
      title: "Operations Officer",
      company: "Girls in Tech UBC",
      location: "UBC",
      period: "Sep 2023 – Aug 2024",
      icon: <Heart className="w-6 h-6" />,
      achievements: [
        "Coordinated sponsorship operations and resource planning to align with event priorities and club objectives",
        "Prepared monthly operations reports and grant applications, securing an additional $1,200 in student union support",
        "Supported outreach efforts by drafting sponsorship proposals, resulting in two new partnerships with tech companies",
        "Organized and led a campus-wide hackathon with over 60 participants, coordinating logistics, sponsorships, and technical workshops"
      ]
    }
  ];

  const projects = [
    {
      title: "Personal Productivity Dashboard",
      year: "2024",
      tech: ["Python", "Power BI", "Excel"],
      description: "Developed a personal productivity dashboard to visualize study time trends, task completion rates, and weekly goals. Used Python (Pandas, Matplotlib) to clean and process CSV activity data and Power BI to generate real-time interactive charts.",
      metrics: "Real-time data processing",
      link: "#"
    },
    {
      title: "Portfolio Website",
      year: "Feb 2024",
      tech: ["HTML", "CSS", "JavaScript", "React"],
      description: "Developed and deployed a responsive portfolio website showcasing projects, resulting in 500+ unique visitors within the first month. Implemented dynamic content sections using React, improving maintenance efficiency by 40%.",
      metrics: "500+ visitors in first month",
      link: "#"
    },
    {
      title: "Early Bird - Job Board and Career Portal",
      year: "2026",
      tech: ["React", "Node.js", "Express.js", "localStorage", "REST APIs", "JavaScript (ES6+)"],
      description: "Built a full-stack web application using React and Node.js/Express to connect job seekers with opportunities, featuring secure user authentication and profile management. Implemented dynamic job search with advanced filters and application tracking using client-side persistence, plus community discussion features and an admin dashboard for real-time moderation.",
      metrics: "Auth, search filters, and admin moderation",
      link: "#"
    }

  ];

  const skills = {
    "Data Analysis & Visualization": ["Pandas", "NumPy", "Matplotlib", "Power BI", "Excel", "D3.js"],
    "Databases & Tools": ["MySQL", "PostgreSQL", "Git", "Jupyter Notebooks", "Tableau", "Google Analytics"],
    "Programming Languages": ["Python", "Java", "SQL", "R", "JavaScript", "C#"],
    "Frameworks & Technologies": ["React", "Unity", "HTML/CSS", "Node.js"],
    "Soft Skills": ["Communication", "Leadership", "Problem-solving", "Time management", "Adaptability"],
    "Cloud & APIs": ["REST APIs", "localStorage", "Firebase", "Express.js", "Vite", "Postman"],
    "Development Practices": ["Responsive Design", "Agile", "UI/UX Thinking", "Debugging", "Version Control", "Testing"]
  };

  const achievements = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Computer Science",
      subtitle: "Full-stack engineering and software design",
      detail: "React • Node.js • Java • SQL"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Data Analytics",
      subtitle: "From raw data to actionable insights",
      detail: "Python • Pandas • Power BI • Tableau"
    },
    { icon: <Award className="w-8 h-8" />, title: "$10,000", subtitle: "Budget & Grants Managed" },
    { icon: <Users className="w-8 h-8" />, title: "3", subtitle: "Major Projects Completed" }
  ];

  return (
    <div className={`min-h-screen transition-all duration-500 ${isDark ? 'dark bg-slate-950' : 'bg-slate-50'}`}>
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-28 left-1/3 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl"></div>
        <div className="absolute top-[30%] -left-24 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"></div>
      </div>

      <Button
        onClick={toggleTheme}
        className={`fixed top-5 right-5 z-50 rounded-full p-3 border border-blue-200/60 dark:border-blue-800/60 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md hover:scale-105 transition-all duration-300 ${!isManualToggle && isDark ? 'ring-2 ring-blue-400/60' : ''}`}
        variant={isDark ? "outline" : "default"}
        title={!isManualToggle ? (isDark ? "Auto: Night mode active" : "Auto: Day mode active") : "Manual theme control"}
      >
        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>

      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${isScrolled ? 'opacity-100' : 'opacity-95'}`}>
        <div className="rounded-full border border-blue-100/70 dark:border-blue-900/50 bg-white/80 dark:bg-slate-900/75 backdrop-blur-xl px-3 py-2 shadow-lg">
          <div className="flex items-center gap-1 md:gap-2">
            {[
              { id: 'hero', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'experience', label: 'Experience' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' }
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                  activeSection === section.id
                    ? 'bg-blue-700 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-6 items-stretch">
          <Card className="lg:col-span-8 border-blue-100/70 dark:border-blue-900/50 bg-white/80 dark:bg-slate-900/70 backdrop-blur-xl shadow-2xl animate-fade-in">
            <CardContent className="p-8 md:p-12">
              <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-[0.95]">
                Sunidhi
                <span className="block bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 bg-clip-text text-transparent">Sharma</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl">
                Computer Science student with a focus on full-stack development, data analytics, and building intuitive digital experiences.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Badge variant="secondary" className="px-3 py-1.5">Girls in Tech UBC Leader</Badge>
                <Badge variant="secondary" className="px-3 py-1.5">UBC CS Graduate May 2026</Badge>
                <Badge variant="secondary" className="px-3 py-1.5">Women in Tech Advocate</Badge>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button className="bg-blue-700 hover:bg-blue-800 text-white">
                  <Mail className="w-4 h-4 mr-2" />
                  Get In Touch
                </Button>
                <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50 dark:border-blue-700 dark:text-blue-300 dark:hover:bg-blue-950/50">
                  <Github className="w-4 h-4 mr-2" />
                  View Projects
                </Button>
                <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50 dark:border-blue-700 dark:text-blue-300 dark:hover:bg-blue-950/50">
                  <Download className="w-4 h-4 mr-2" />
                  Resume
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-4 border-blue-100/70 dark:border-blue-900/50 bg-white/85 dark:bg-slate-900/70 backdrop-blur-lg shadow-xl animate-fade-in">
            <CardContent className="p-6 md:p-7 h-full">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-300">Skill Highlights</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Computer Science & Data Analytics</h3>
                </div>
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md">
                  <Code className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-4">
                {achievements.slice(0, 2).map((achievement, index) => (
                  <div key={index} className={`${index === 0 ? 'pb-4 border-b border-blue-100/70 dark:border-blue-900/60' : ''}`}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center flex-shrink-0">
                        {achievement.icon}
                      </div>
                      <div>
                        <p className="text-base font-semibold text-slate-900 dark:text-white">{achievement.title}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{achievement.subtitle}</p>
                        <p className="mt-2 text-xs font-medium text-blue-700 dark:text-blue-300">{achievement.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3">Core Stack</p>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Node.js', 'Express.js', 'Python', 'Pandas', 'Power BI', 'Excel', 'Tableau', 'RStudio', 'SQL', 'Git'].map((skill) => (
                    <Badge key={skill} variant="outline" className="border-blue-200/80 dark:border-blue-800/80 text-blue-700 dark:text-blue-300 bg-white/70 dark:bg-slate-950/40">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="about" className="py-10 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-8 border-blue-100/70 dark:border-blue-900/50 bg-white/85 dark:bg-slate-900/70 backdrop-blur-lg shadow-xl">
            <CardHeader>
              <CardTitle className="text-3xl text-slate-900 dark:text-white">About</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                As a Computer Science student at UBC, I bring a hands-on perspective shaped by academic projects, student leadership, practical problem solving, and data analytics work. My journey as a woman in tech has been shaped by roles in organizations like Girls in Tech UBC, where I've worked to create more inclusive spaces in the industry.
              </p>
              <p>
                I'm passionate about using data analytics and software development to solve real-world problems, with experience spanning productivity dashboards, data visualization tools, and full-stack applications. My goal is to inspire more women to pursue careers in technology.
              </p>
              <div className="flex flex-wrap gap-6 text-sm pt-2">
                <div className="flex items-center text-blue-700 dark:text-blue-300">
                  <MapPin className="w-4 h-4 mr-2" />
                  UBC
                </div>
                <div className="flex items-center text-blue-700 dark:text-blue-300">
                  <Calendar className="w-4 h-4 mr-2" />
                    Graduating May 2026
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-4 border-blue-100/70 dark:border-blue-900/50 bg-gradient-to-br from-blue-700 to-indigo-700 text-white shadow-xl">
            <CardContent className="p-8 h-full flex flex-col justify-between">
              <p className="text-sm uppercase tracking-[0.2em] text-blue-100">Core Focus</p>
              <div className="space-y-3 mt-6">
                <p className="text-2xl font-semibold">Full-Stack Engineering</p>
                <p className="text-2xl font-semibold">Data Analytics</p>
                <p className="text-2xl font-semibold">Data Visualization</p>
                <p className="text-2xl font-semibold">Community Leadership</p>
              </div>
              <p className="text-blue-100 text-sm mt-8">Modern interfaces, thoughtful architecture, measurable outcomes.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="experience" className="py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8">Experience</h2>
          <div className="space-y-5">
            {experiences.map((exp, index) => (
              <Card key={index} className="border-l-4 border-l-blue-700 border-blue-100/70 dark:border-blue-900/50 bg-white/85 dark:bg-slate-900/70 backdrop-blur-lg shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                        {exp.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl text-slate-900 dark:text-white">{exp.title}</CardTitle>
                        <CardDescription className="text-base font-semibold text-blue-700 dark:text-blue-300">{exp.company}</CardDescription>
                      </div>
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      <div className="flex items-center mt-1"><Calendar className="w-4 h-4 mr-1" />{exp.period}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start text-slate-600 dark:text-slate-300 text-sm">
                        <span className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 mr-3 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card key={index} className={`border-blue-100/70 dark:border-blue-900/50 bg-white/85 dark:bg-slate-900/70 backdrop-blur-lg shadow-lg hover:shadow-xl transition-all duration-300 ${index === 0 ? 'md:col-span-2' : ''}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <CardTitle className="text-xl text-slate-900 dark:text-white flex items-center">
                      {project.title}
                      <ExternalLink className="w-4 h-4 ml-2 text-blue-600" />
                    </CardTitle>
                    <Badge variant="outline" className="text-xs border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300">{project.metrics}</Badge>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{project.year}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="text-xs bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8">Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(skills).map(([category, skillList], index) => (
              <Card key={index} className="border-blue-100/70 dark:border-blue-900/50 bg-white/85 dark:bg-slate-900/70 backdrop-blur-lg shadow-md hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-base text-slate-900 dark:text-white flex items-center gap-2">
                    <Code className="w-4 h-4 text-blue-600" />
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill, i) => (
                      <Badge key={i} variant="outline" className="text-xs border-blue-200/80 dark:border-blue-800/80">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <Card className="border-blue-700/30 bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-2xl">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
              <p className="text-blue-100 max-w-2xl mx-auto mb-8">
                I'm always excited to discuss new opportunities, collaborate on projects, or chat about technology and creating more inclusive spaces in tech.
              </p>
              <div className="flex justify-center flex-wrap gap-4">
                <Button className="bg-white text-blue-700 hover:bg-slate-100">
                  <Mail className="w-4 h-4 mr-2" />
                  sunidhisharmac@gmail.com
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="group border-white/60 bg-white/10 text-white shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-blue-700 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <a href="https://github.com/sunidhi04" target="_blank" rel="noreferrer">
                    <Github className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:scale-110" />
                    GitHub Profile
                    <ExternalLink className="w-4 h-4 ml-2 opacity-70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="py-8 px-6 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © 2024 Sunidhi Sharma. Breaking barriers and building the future of technology.
        </p>
      </footer>
    </div>
  );
};

export default Index;
