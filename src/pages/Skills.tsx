import { motion, type Variants } from "framer-motion";
import {
  Award,
  Code,
  Cpu,
  Layers,
  BarChart3,
  Database,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import PageTransition from "@/components/PageTransition";
import GlowCard from "@/components/GlowCard";

/* =====================================================
   ANIMATION VARIANTS (UNCHANGED)
   ===================================================== */

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/* =====================================================
   SKILLS (RESUME ALIGNED)
   ===================================================== */

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    gradient: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Python", level: 92, icon: "🐍" },
      { name: "Java", level: 90, icon: "☕" },
      { name: "Kotlin", level: 90, icon: "🎯" },
      { name: "JavaScript", level: 85, icon: "⚡" },
      { name: "C", level: 75, icon: "🔵" },
      { name: "C++", level: 72, icon: "🟣" },
      { name: "PHP", level: 70, icon: "🐘" },
    ],
  },
  {
    title: "Web & Mobile Development",
    icon: Layers,
    gradient: "from-purple-500 to-pink-500",
    skills: [
      { name: "React.js", level: 88, icon: "⚛️" },
      { name: "HTML", level: 92, icon: "📄" },
      { name: "CSS", level: 90, icon: "🎨" },
      { name: "XML", level: 85, icon: "🧩" },
      { name: "Android (Kotlin)", level: 90, icon: "📱" },
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: Cpu,
    gradient: "from-orange-500 to-red-500",
    skills: [
      { name: "Data Preprocessing", level: 90, icon: "🧹" },
      { name: "Feature Engineering", level: 88, icon: "🛠️" },
      { name: "Regression", level: 85, icon: "📈" },
      { name: "Classification", level: 85, icon: "📊" },
      { name: "CNN", level: 80, icon: "🧠" },
      { name: "TensorFlow", level: 82, icon: "⚡" },
      { name: "Keras", level: 80, icon: "🔷" },
      { name: "Scikit-learn", level: 88, icon: "📦" },
    ],
  },
  {
    title: "Backend & Tools",
    icon: Database,
    gradient: "from-green-500 to-emerald-500",
    skills: [
      { name: "Firebase", level: 92, icon: "🔥" },
      { name: "Git & GitHub", level: 88, icon: "😺" },
      { name: "VS Code", level: 95, icon: "</>" },
      { name: "Jupyter/Colab Notebook", level: 90, icon: "📓" },
      { name: "OpenCV", level: 78, icon: "👁️" },
    ],
  },
  {
    title: "UI / UX & Design Tools",
    icon: BarChart3,
    gradient: "from-indigo-500 to-purple-500",
    skills: [
      { name: "Figma", level: 85, icon: "🎨" },
      { name: "Canva", level: 90, icon: "🖌️" },
      { name: "Adobe XD", level: 80, icon: "📐" },
      { name: "Adobe Photoshop", level: 78, icon: "🖼️" },
    ],
  },
];

/* =====================================================
   COMPONENT
   ===================================================== */

const Skills = () => {
  return (
    <PageTransition>
      <div className="pt-20 bg-background">

        {/* HEADER */}
        <section className="py-20 bg-hero-bg text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold gradient-text-animated"
          >
            Technical Skills
          </motion.h1>

          <p className="mt-6 text-xl text-text-secondary max-w-3xl mx-auto">
            Technologies and tools I’ve hands-on experience with across full-stack
            development, mobile applications, machine learning, and AI-based systems.
          </p>
        </section>

        {/* SKILLS GRID */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 space-y-24">
            {skillCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="space-y-12"
              >
                <div className="text-center space-y-4">
                  <div
                    className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                  >
                    <category.icon className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-text-primary">
                    {category.title}
                  </h2>
                  <div
                    className={`w-32 h-1 bg-gradient-to-r ${category.gradient} mx-auto rounded-full`}
                  />
                </div>

                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {category.skills.map((skill) => (
                    <motion.div key={skill.name} variants={itemVariants}>
                      <GlowCard>
                        <Card className="bg-card/60 backdrop-blur border-0 h-full">
                          <CardContent className="p-6 text-center space-y-4">
                            <div className="text-4xl">{skill.icon}</div>

                            <h3 className="text-lg font-semibold text-text-primary">
                              {skill.name}
                            </h3>

                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-text-secondary">
                                  Proficiency
                                </span>
                                <span className="text-primary font-medium">
                                  {skill.level}%
                                </span>
                              </div>

                              <div className="w-full h-2 bg-skill-bg rounded-full overflow-hidden">
                                <motion.div
                                  className={`h-full bg-gradient-to-r ${category.gradient}`}
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${skill.level}%` }}
                                  viewport={{ once: true }}
                                  transition={{
                                    duration: 1,
                                    ease: [0.25, 0.1, 0.25, 1],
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
        </section>

        {/* CERTIFICATION */}
        <section className="py-20 bg-hero-bg text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
              <Award className="h-8 w-8 text-white" />
            </div>

            <h2 className="text-3xl font-bold text-text-primary">
              Certifications
            </h2>

            <GlowCard className="max-w-2xl mx-auto">
              <Card className="bg-card/60 backdrop-blur border-0">
                <CardContent className="p-8 space-y-4">
                  <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Code className="h-10 w-10 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-text-primary">
                    Full Stack Web Development Masterclass
                  </h3>
                  <p className="text-text-secondary">
                    Beginner to Advanced – Udemy
                  </p>
                </CardContent>
              </Card>
            </GlowCard>
          </motion.div>
        </section>

      </div>
    </PageTransition>
  );
};

export default Skills;
