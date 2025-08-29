import { motion } from "framer-motion";
import { ExternalLink, Github, Code, Database, Smartphone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageTransition from "@/components/PageTransition";

const Projects = () => {
  const projects = [
    {
      title: "Project Vault",
      description: "Institutional Project Repository & Smart Recommendation System",
      longDescription: "A comprehensive platform for managing and discovering institutional projects with AI-powered recommendations. Features include project categorization, smart search, collaboration tools, and detailed analytics.",
      techStack: ["React", "Node.js", "MongoDB", "AI/ML", "Firebase"],
      category: "Web Application",
      icon: Database,
      github: "https://github.com/prajwalpc099d",
      demo: "#",
      featured: true
    },
    {
      title: "NutriGuide - A Nutrition Guidance App",
      description: "API-based diet and medical recommendation system",
      longDescription: "Intelligent nutrition tracking and recommendation system that provides personalized diet plans and medical guidance based on user health data and preferences.",
      techStack: ["React Native", "Python", "Flask", "REST API", "SQLite"],
      category: "Mobile App",
      icon: Smartphone,
      github: "https://github.com/prajwalpc099d",
      demo: "#",
      featured: true
    },
    {
      title: "FitFuel - An E-commerce Fitness Supplements",
      description: "Firebase-based Android app with product recommendations",
      longDescription: "Full-featured e-commerce platform for fitness supplements with personalized product recommendations, secure payment processing, and real-time inventory management.",
      techStack: ["Android", "Kotlin", "Firebase", "Material Design", "Stripe"],
      category: "Mobile App",
      icon: Smartphone,
      github: "https://github.com/prajwalpc099d",
      demo: "#",
      featured: true
    },
    {
      title: "HerComfort",
      description: "Women's Health & Comfort Support Platform",
      longDescription: "An app designed to support women's health and comfort with personalized recommendations, health tracking, and guidance features.",
      techStack: ["React Native", "Firebase", "Python", "REST API"],
      category: "Mobile App",
      icon: Smartphone,
      github: "https://github.com/prajwalpc099d",
      demo: "#",
      featured: true
    },
    {
      title: "Veterinary ChatBot",
      description: "AI-powered virtual assistant for veterinary care",
      longDescription: "A smart chatbot designed to assist pet owners with veterinary guidance, symptom checking, and care recommendations using AI-driven NLP.",
      techStack: ["Python", "Flask", "NLP", "TensorFlow", "React"],
      category: "AI/ML Application",
      icon: Code,
      github: "https://github.com/prajwalpc099d",
      demo: "#",
      featured: true
    },
    {
      title: "Loan Eligibility Checker",
      description: "Flask web app with EMI schedule & CIBIL score simulation",
      longDescription: "Comprehensive loan eligibility assessment tool with EMI calculations, CIBIL score simulation, and detailed financial analytics for informed decision making.",
      techStack: ["Flask", "Python", "SQLAlchemy", "Chart.js", "Bootstrap"],
      category: "Web Application",
      icon: Globe,
      github: "https://github.com/prajwalpc099d",
      demo: "#",
      featured: false
    }
  ];
  

  const techIcons = {
    "React": Code,
    "Node.js": Database,
    "MongoDB": Database,
    "AI/ML": Code,
    "Firebase": Database,
    "React Native": Smartphone,
    "Python": Code,
    "Flask": Globe,
    "REST API": Globe,
    "SQLite": Database,
    "Android": Smartphone,
    "Kotlin": Code,
    "Material Design": Smartphone,
    "Stripe": Globe,
    "SQLAlchemy": Database,
    "Chart.js": Code,
    "Bootstrap": Code
  };

  return (
    <PageTransition>
      <div className="pt-20 bg-background">
        {/* Header Section */}
        <section className="py-20 bg-hero-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-6"
            >
              <h1 className="text-4xl md:text-5xl font-bold gradient-text">
                Featured Projects
              </h1>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                A showcase of innovative solutions I've built using modern technologies and best practices
              </p>
            </motion.div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Featured Work
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {projects.filter(p => p.featured).map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="hover-lift h-full group">
                    <CardHeader className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-skill-bg rounded-lg group-hover:bg-primary group-hover:text-white transition-all duration-300">
                            <project.icon className="h-6 w-6" />
                          </div>
                          <div>
                            <CardTitle className="text-xl text-text-primary group-hover:text-primary transition-colors">
                              {project.title}
                            </CardTitle>
                            <Badge variant="secondary" className="mt-1">
                              {project.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="icon" asChild>
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4" />
                            </a>
                          </Button>
                          <Button variant="ghost" size="icon" asChild>
                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-text-secondary leading-relaxed">
                        {project.longDescription}
                      </p>
                      
                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-text-primary">
                          Tech Stack
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-3 pt-4">
                        <Button variant="project" size="sm" asChild className="flex-1">
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </a>
                        </Button>
                        <Button variant="outline" size="sm" asChild className="flex-1">
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" />
                            Source Code
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* All Projects */}
        <section className="py-20 bg-hero-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Other Projects
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.filter(p => !p.featured).map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="hover-lift h-full group">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-skill-bg rounded-lg group-hover:bg-primary group-hover:text-white transition-all duration-300">
                            <project.icon className="h-5 w-5" />
                          </div>
                          <div>
                            <CardTitle className="text-lg text-text-primary">
                              {project.title}
                            </CardTitle>
                            <Badge variant="secondary" className="mt-1 text-xs">
                              {project.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="icon" asChild>
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4" />
                            </a>
                          </Button>
                          <Button variant="ghost" size="icon" asChild>
                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-1">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.techStack.length > 4 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.techStack.length - 4} more
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-text-primary">
                Interested in Working Together?
              </h2>
              <p className="text-xl text-text-secondary leading-relaxed">
                I'm always excited to take on new challenges and bring innovative ideas to life. 
                Let's discuss your next project!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="hero" size="lg">
                  <Github className="mr-2 h-5 w-5" />
                  View All Projects
                </Button>
                <Button variant="outline" size="lg">
                  Get In Touch
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Projects;