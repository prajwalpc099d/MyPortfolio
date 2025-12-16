import { motion, useInView } from "framer-motion";
import { Code, Users, Lightbulb, Target, Zap, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import PageTransition from "@/components/PageTransition";
import GlowCard from "@/components/GlowCard";
import profilePic from "../../My_Profile_Pic.jpg";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Code,
      title: "Technical Excellence",
      description: "Expertise in Java, Kotlin, Python, and modern web technologies",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "User-Centric Design",
      description: "Focus on creating seamless user experiences across platforms",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Exploring AI/ML, IoT, and cutting-edge technologies",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Delivering scalable, high-performance solutions",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <PageTransition>
      <div className="pt-20 bg-background">
        {/* Header Section */}
        <section className="py-20 bg-hero-bg relative overflow-hidden">
          {/* Background decoration */}
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-6"
            >
              <motion.h1 
                className="text-4xl md:text-5xl font-bold gradient-text-animated"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                About Me
              </motion.h1>
              <motion.p 
                className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Passionate developer crafting innovative solutions at the intersection of technology and user experience
              </motion.p>
              
              {/* Profile image with animation */}
              <motion.div 
                className="hidden md:flex justify-center pt-4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-30 animate-pulse" />
                  <img
                    src={profilePic}
                    alt="Prajwal Kulkarni"
                    className="h-32 w-32 md:h-36 md:w-36 rounded-full object-cover border-4 border-primary/30 shadow-2xl relative z-10"
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Technical Summary */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6 max-w-[200px]"
                  />
                  <h2 className="text-3xl font-bold text-text-primary mb-6">
                    My Journey
                  </h2>
                  <div className="space-y-6 text-text-secondary leading-relaxed">
                    {[
                      "I am a results-driven developer specializing in Android, web, and Python-based application development, with a focus on building scalable, high-performance, and user-centric solutions. My technical expertise spans Java, Kotlin, Python, Flask, Firebase, and full-stack web technologies, enabling me to design and implement robust systems from concept to deployment.",
                      "My portfolio includes e-commerce platforms, recommendation systems, IoT integrations, data visualization dashboards, and AI-driven applications. I have hands-on experience in Firebase authentication, real-time database integration, API consumption (REST & third-party services), modular architecture design, and UI/UX optimization using Material Design and modern frameworks.",
                      "I approach every project with an emphasis on clean code, performance optimization, and maintainability, ensuring seamless user experiences across platforms. My workflow incorporates version control (Git), cloud deployment strategies, and agile methodologies to deliver reliable and efficient solutions.",
                      "Beyond development, I actively explore machine learning, data analytics, and system architecture design to stay aligned with industry trends and evolving client requirements. I thrive on solving complex problems with innovative and technically sound approaches.",
                    ].map((text, index) => (
                      <motion.p
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        {text}
                      </motion.p>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Highlights Grid */}
              <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-text-primary mb-8">
                  What I Bring
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {highlights.map((highlight, index) => (
                    <motion.div
                      key={highlight.title}
                      variants={itemVariants}
                    >
                      <GlowCard>
                        <Card className="h-full border-0 bg-card/50 backdrop-blur-sm overflow-hidden group">
                          <CardContent className="p-6 text-center space-y-4 relative">
                            {/* Gradient background on hover */}
                            <motion.div
                              className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                            />
                            
                            <motion.div 
                              className="mx-auto w-16 h-16 bg-skill-bg rounded-xl flex items-center justify-center relative z-10"
                              whileHover={{ rotate: 360, scale: 1.1 }}
                              transition={{ duration: 0.6 }}
                            >
                              <highlight.icon className="h-8 w-8 text-primary" />
                            </motion.div>
                            <h3 className="text-lg font-semibold text-text-primary relative z-10">
                              {highlight.title}
                            </h3>
                            <p className="text-text-secondary text-sm leading-relaxed relative z-10">
                              {highlight.description}
                            </p>
                          </CardContent>
                        </Card>
                      </GlowCard>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-hero-bg relative overflow-hidden">
          <motion.div
            className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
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
                    icon: Zap,
                    title: "Quality First",
                    description: "Clean, maintainable code with comprehensive testing and documentation",
                    gradient: "from-yellow-400 to-orange-500",
                  },
                  {
                    icon: Users,
                    title: "User-Centered",
                    description: "Every decision is made with the end user's experience in mind",
                    gradient: "from-blue-400 to-purple-500",
                  },
                  {
                    icon: Globe,
                    title: "Continuous Learning",
                    description: "Staying current with emerging technologies and best practices",
                    gradient: "from-green-400 to-cyan-500",
                  },
                ].map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    whileHover={{ y: -10 }}
                    className="space-y-4 p-6 rounded-2xl glass"
                  >
                    <motion.div
                      className={`mx-auto w-14 h-14 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <value.icon className="h-7 w-7 text-white" />
                    </motion.div>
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
