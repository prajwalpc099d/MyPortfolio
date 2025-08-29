import { motion } from "framer-motion";
import { Code, Users, Lightbulb, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import PageTransition from "@/components/PageTransition";
import profilePic from "../../My_Profile_Pic.jpg";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Technical Excellence",
      description: "Expertise in Java, Kotlin, Python, and modern web technologies"
    },
    {
      icon: Users,
      title: "User-Centric Design",
      description: "Focus on creating seamless user experiences across platforms"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Exploring AI/ML, IoT, and cutting-edge technologies"
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Delivering scalable, high-performance solutions"
    }
  ];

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
                About Me
              </h1>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                Passionate developer crafting innovative solutions at the intersection of technology and user experience
              </p>
              <div className="hidden md:flex justify-center pt-4">
                <img
                  src={profilePic}
                  alt="Prajwal Kulkarni"
                  className="h-28 w-28 md:h-32 md:w-32 rounded-full object-cover border-4 border-primary/20 shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Technical Summary */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-bold text-text-primary mb-6">
                    My Journey
                  </h2>
                  <div className="space-y-6 text-text-secondary leading-relaxed">
                    <p>
                      I am a results-driven developer specializing in Android, web, and Python-based application development, 
                      with a focus on building scalable, high-performance, and user-centric solutions. My technical expertise 
                      spans Java, Kotlin, Python, Flask, Firebase, and full-stack web technologies, enabling me to design and 
                      implement robust systems from concept to deployment.
                    </p>
                    
                    <p>
                      My portfolio includes e-commerce platforms, recommendation systems, IoT integrations, data visualization 
                      dashboards, and AI-driven applications. I have hands-on experience in Firebase authentication, real-time 
                      database integration, API consumption (REST & third-party services), modular architecture design, and 
                      UI/UX optimization using Material Design and modern frameworks.
                    </p>
                    
                    <p>
                      I approach every project with an emphasis on clean code, performance optimization, and maintainability, 
                      ensuring seamless user experiences across platforms. My workflow incorporates version control (Git), 
                      cloud deployment strategies, and agile methodologies to deliver reliable and efficient solutions.
                    </p>
                    
                    <p>
                      Beyond development, I actively explore machine learning, data analytics, and system architecture design 
                      to stay aligned with industry trends and evolving client requirements. I thrive on solving complex problems 
                      with innovative and technically sound approaches.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Highlights Grid */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-text-primary mb-8">
                  What I Bring
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {highlights.map((highlight, index) => (
                    <motion.div
                      key={highlight.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="hover-lift h-full">
                        <CardContent className="p-6 text-center space-y-4">
                          <div className="mx-auto w-16 h-16 bg-skill-bg rounded-xl flex items-center justify-center">
                            <highlight.icon className="h-8 w-8 text-primary" />
                          </div>
                          <h3 className="text-lg font-semibold text-text-primary">
                            {highlight.title}
                          </h3>
                          <p className="text-text-secondary text-sm leading-relaxed">
                            {highlight.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-hero-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-text-primary">
                My Development Philosophy
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                {[
                  {
                    title: "Quality First",
                    description: "Clean, maintainable code with comprehensive testing and documentation"
                  },
                  {
                    title: "User-Centered",
                    description: "Every decision is made with the end user's experience in mind"
                  },
                  {
                    title: "Continuous Learning",
                    description: "Staying current with emerging technologies and best practices"
                  }
                ].map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-semibold text-text-primary">
                      {value.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default About;