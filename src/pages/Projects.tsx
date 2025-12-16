import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Code, Database, Smartphone, Globe, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageTransition from "@/components/PageTransition";
import GlowCard from "@/components/GlowCard";
import { useState } from "react";

const Projects = () => {
  const [_hoveredProject, setHoveredProject] = useState<string | null>(null);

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
      featured: true,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "NutriGuide",
      description: "API-based diet and medical recommendation system",
      longDescription: "Intelligent nutrition tracking and recommendation system that provides personalized diet plans and medical guidance based on user health data and preferences.",
      techStack: ["React Native", "Python", "Flask", "REST API", "SQLite"],
      category: "Mobile App",
      icon: Smartphone,
      github: "https://github.com/prajwalpc099d",
      demo: "#",
      featured: true,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "FitFuel",
      description: "Firebase-based Android app with product recommendations",
      longDescription: "Full-featured e-commerce platform for fitness supplements with personalized product recommendations, secure payment processing, and real-time inventory management.",
      techStack: ["Android", "Kotlin", "Firebase", "Material Design", "Stripe"],
      category: "Mobile App",
      icon: Smartphone,
      github: "https://github.com/prajwalpc099d",
      demo: "#",
      featured: true,
      gradient: "from-orange-500 to-red-500",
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
      featured: true,
      gradient: "from-pink-500 to-purple-500",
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
      featured: true,
      gradient: "from-violet-500 to-purple-500",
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
      featured: false,
      gradient: "from-teal-500 to-cyan-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <PageTransition>
      <div className="pt-20 bg-background">
        {/* Header Section */}
        <section className="py-20 bg-hero-bg relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
            animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
            transition={{ duration: 12, repeat: Infinity }}
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-6"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium"
              >
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span>Showcasing Innovation</span>
              </motion.div>
              
              <motion.h1 
                className="text-4xl md:text-5xl font-bold gradient-text-animated"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                Featured Projects
              </motion.h1>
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
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {projects.filter(p => p.featured).map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  onHoverStart={() => setHoveredProject(project.title)}
                  onHoverEnd={() => setHoveredProject(null)}
                >
                  <GlowCard>
                    <Card className="h-full border-0 bg-card/50 backdrop-blur-sm overflow-hidden group">
                      {/* Gradient top bar */}
                      <motion.div 
                        className={`h-1 bg-gradient-to-r ${project.gradient}`}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                      />
                      
                      <CardHeader className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <motion.div 
                              className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient} shadow-lg`}
                              whileHover={{ rotate: 360, scale: 1.1 }}
                              transition={{ duration: 0.6 }}
                            >
                              <project.icon className="h-6 w-6 text-white" />
                            </motion.div>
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
                            <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                              <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                  <Github className="h-5 w-5" />
                                </a>
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                              <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
                                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-5 w-5" />
                                </a>
                              </Button>
                            </motion.div>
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
                            {project.techStack.map((tech, techIndex) => (
                              <motion.div
                                key={tech}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: techIndex * 0.05 }}
                              >
                                <Badge 
                                  variant="outline" 
                                  className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                                >
                                  {tech}
                                </Badge>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <motion.div 
                          className="flex space-x-3 pt-4"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 }}
                        >
                          <Button 
                            className={`flex-1 bg-gradient-to-r ${project.gradient} text-white hover:opacity-90 hover:scale-105 transition-all`}
                            size="sm" 
                            asChild
                          >
                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Live Demo
                            </a>
                          </Button>
                          <Button variant="outline" size="sm" asChild className="flex-1 hover:scale-105 transition-all">
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="mr-2 h-4 w-4" />
                              Source Code
                            </a>
                          </Button>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </GlowCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Other Projects */}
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
              <motion.div 
                className="w-32 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 128 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {projects.filter(p => !p.featured).map((project) => (
                <motion.div key={project.title} variants={itemVariants}>
                  <GlowCard>
                    <Card className="h-full border-0 bg-card/50 backdrop-blur-sm overflow-hidden group">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <motion.div 
                              className={`p-2 rounded-lg bg-gradient-to-br ${project.gradient}`}
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.6 }}
                            >
                              <project.icon className="h-5 w-5 text-white" />
                            </motion.div>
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
                        </div>
                      </CardContent>
                    </Card>
                  </GlowCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-section-bg relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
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
              <motion.div 
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Button 
                  className="bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 hover:scale-105 transition-all hover-glow"
                  size="lg"
                  asChild
                >
                  <a href="https://github.com/prajwalpc099d" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-5 w-5" />
                    View All Projects
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="hover:scale-105 transition-all" asChild>
                  <a href="/contact">
                    Get In Touch
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Projects;
