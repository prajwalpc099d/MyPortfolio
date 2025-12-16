import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import PageTransition from "@/components/PageTransition";
import GlowCard from "@/components/GlowCard";
import { Award, Code, Database, Smartphone, Globe, Cpu, BarChart3, Layers } from "lucide-react";
import { useRef } from "react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const skillCategories = [
    {
      category: "Languages",
      icon: Code,
      skills: [
        { name: "Java", level: 95, icon: "☕" },
        { name: "Kotlin", level: 90, icon: "🎯" },
        { name: "Python", level: 88, icon: "🐍" },
        { name: "JavaScript", level: 85, icon: "⚡" },
      ],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      category: "Frameworks & Tools",
      icon: Layers,
      skills: [
        { name: "React", level: 92, icon: "⚛️" },
        { name: "Flask", level: 88, icon: "🌶️" },
        { name: "Firebase", level: 90, icon: "🔥" },
        { name: "Tailwind CSS", level: 95, icon: "💨" },
        { name: "Framer Motion", level: 85, icon: "🎬" },
      ],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      category: "Other Areas",
      icon: Cpu,
      skills: [
        { name: "AI/ML", level: 80, icon: "🤖" },
        { name: "IoT", level: 75, icon: "📡" },
        { name: "Data Visualization", level: 85, icon: "📊" },
        { name: "Full-Stack Dev", level: 90, icon: "🚀" },
      ],
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <PageTransition>
      <div className="pt-20 bg-background">
        {/* Header Section */}
        <section className="py-20 bg-hero-bg relative overflow-hidden">
          <motion.div
            className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity }}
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
              >
                Technical Skills
              </motion.h1>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                A comprehensive toolkit of technologies and frameworks I use to build innovative solutions
              </p>
            </motion.div>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="py-20 bg-section-bg" ref={ref}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-20">
              {skillCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                  className="space-y-10"
                >
                  {/* Category Header */}
                  <div className="text-center space-y-4">
                    <motion.div
                      className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <category.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    <h2 className="text-3xl font-bold text-text-primary">
                      {category.category}
                    </h2>
                    <motion.div 
                      className={`w-32 h-1 bg-gradient-to-r ${category.gradient} mx-auto rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: 128 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                  </div>

                  {/* Skills */}
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                  >
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        variants={itemVariants}
                      >
                        <GlowCard>
                          <Card className="h-full border-0 bg-card/50 backdrop-blur-sm overflow-hidden group">
                            <CardContent className="p-6 text-center space-y-4">
                              {/* Skill Icon */}
                              <motion.div
                                className="text-4xl"
                                whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
                                transition={{ duration: 0.4 }}
                              >
                                {skill.icon}
                              </motion.div>
                              
                              {/* Skill Name */}
                              <h3 className="text-lg font-semibold text-text-primary">
                                {skill.name}
                              </h3>
                              
                              {/* Progress Bar */}
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-text-secondary">Proficiency</span>
                                  <motion.span 
                                    className="text-primary font-medium"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                  >
                                    {skill.level}%
                                  </motion.span>
                                </div>
                                <div className="w-full bg-skill-bg rounded-full h-2 overflow-hidden">
                                  <motion.div
                                    className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`}
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ 
                                      duration: 1.2, 
                                      delay: skillIndex * 0.1,
                                      ease: [0.25, 0.4, 0.25, 1]
                                    }}
                                  />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </GlowCard>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-20 bg-hero-bg relative overflow-hidden">
          <motion.div
            className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-12"
            >
              <div>
                <motion.div
                  className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Award className="h-8 w-8 text-white" />
                </motion.div>
                <h2 className="text-3xl font-bold text-text-primary mb-4">
                  Certifications
                </h2>
              </div>

              <GlowCard className="max-w-2xl mx-auto">
                <Card className="border-0 bg-card/50 backdrop-blur-sm overflow-hidden">
                  <CardContent className="p-8 text-center space-y-4">
                    <motion.div
                      className="mx-auto w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      animate={{ 
                        boxShadow: [
                          "0 0 20px rgba(59, 130, 246, 0.3)",
                          "0 0 40px rgba(168, 85, 247, 0.4)",
                          "0 0 20px rgba(59, 130, 246, 0.3)",
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Code className="h-10 w-10 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-text-primary">
                      Full Stack Web Development Masterclass
                    </h3>
                    <p className="text-text-secondary">
                      Beginner to Advanced
                    </p>
                    <motion.p 
                      className="text-sm text-primary font-medium"
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Udemy Certification
                    </motion.p>
                  </CardContent>
                </Card>
              </GlowCard>
            </motion.div>
          </div>
        </section>

        {/* Technical Proficiency */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-12"
            >
              <div>
                <motion.div
                  className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <BarChart3 className="h-8 w-8 text-white" />
                </motion.div>
                <h2 className="text-3xl font-bold text-text-primary mb-4">
                  Technical Proficiency
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { area: "Frontend Development", level: 95, icon: Globe, gradient: "from-blue-500 to-purple-500" },
                  { area: "Backend Development", level: 90, icon: Database, gradient: "from-green-500 to-cyan-500" },
                  { area: "Mobile Development", level: 85, icon: Smartphone, gradient: "from-orange-500 to-red-500" },
                  { area: "Database Design", level: 88, icon: Database, gradient: "from-purple-500 to-pink-500" },
                ].map((proficiency, index) => (
                  <motion.div
                    key={proficiency.area}
                    initial={{ opacity: 0, y: 30, rotateY: -30 }}
                    whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="p-6 rounded-2xl glass space-y-4"
                  >
                    <motion.div
                      className={`mx-auto w-14 h-14 rounded-xl bg-gradient-to-br ${proficiency.gradient} flex items-center justify-center`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <proficiency.icon className="h-7 w-7 text-white" />
                    </motion.div>
                    
                    <h3 className="text-lg font-semibold text-text-primary">
                      {proficiency.area}
                    </h3>
                    
                    {/* Circular Progress */}
                    <div className="relative w-24 h-24 mx-auto">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-skill-bg"
                        />
                        <motion.circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="url(#gradient)"
                          strokeWidth="8"
                          fill="none"
                          strokeLinecap="round"
                          initial={{ strokeDasharray: "0 251.2" }}
                          whileInView={{ 
                            strokeDasharray: `${proficiency.level * 2.512} 251.2` 
                          }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: index * 0.2 }}
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="hsl(var(--gradient-start))" />
                            <stop offset="100%" stopColor="hsl(var(--gradient-end))" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <motion.span 
                        className="absolute inset-0 flex items-center justify-center text-xl font-bold text-primary"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1 + index * 0.2 }}
                      >
                        {proficiency.level}%
                      </motion.span>
                    </div>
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

export default Skills;
