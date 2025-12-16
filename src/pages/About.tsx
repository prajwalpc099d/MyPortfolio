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
      title: "Strong Technical Foundation",
      description:
        "Hands-on experience with Java, Kotlin, Python, JavaScript, and full-stack development frameworks.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "User-Focused Development",
      description:
        "Building intuitive, reliable, and scalable applications with a strong focus on usability and performance.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Lightbulb,
      title: "AI & Data-Driven Thinking",
      description:
        "Practical exposure to machine learning, recommendation systems, NLP, and data visualization.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Target,
      title: "Project-Oriented Mindset",
      description:
        "Experience delivering complete academic and real-world projects from idea to deployment.",
      color: "from-green-500 to-emerald-500",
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <PageTransition>
      <div className="pt-20 bg-background">
        {/* Header */}
        <section className="py-20 bg-hero-bg relative overflow-hidden">
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-6">
            <motion.h1
              className="text-4xl md:text-5xl font-bold gradient-text-animated"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              About Me
            </motion.h1>

            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Full-Stack Developer with hands-on experience in web, Android,
              AI/ML, and data-driven application development.
            </p>

            <motion.div className="hidden md:flex justify-center pt-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-30" />
                <img
                  src={profilePic}
                  alt="Prajwal Kulkarni"
                  className="h-36 w-36 rounded-full object-cover border-4 border-primary/30 shadow-xl relative z-10"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Journey */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-text-primary">
                My Journey
              </h2>

              <div className="space-y-6 text-text-secondary leading-relaxed">
                <p>
                  I am an MCA graduate and a results-driven Full-Stack Developer
                  with practical experience in building Android, web, and
                  AI-powered applications. My core strengths include Kotlin,
                  Java, Python, React, Flask, Firebase, and modern UI frameworks.
                </p>

                <p>
                  I have worked on diverse projects such as e-commerce platforms,
                  institutional project repositories, nutrition and wellness
                  applications, AI-based recommendation systems, and IoT-enabled
                  solutions using Arduino and Raspberry Pi.
                </p>

                <p>
                  My development approach emphasizes clean architecture,
                  scalability, performance optimization, and seamless user
                  experience. I have hands-on experience with Firebase
                  Authentication, real-time databases, REST APIs, and data
                  visualization tools.
                </p>

                <p>
                  I continuously upskill myself in machine learning, system
                  design, and cloud-based application development to stay aligned
                  with industry needs and emerging technologies.
                </p>
              </div>
            </motion.div>

            {/* Highlights */}
            <motion.div
              ref={ref}
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-text-primary">
                What I Bring
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {highlights.map(h => (
                  <motion.div key={h.title} variants={itemVariants}>
                    <GlowCard>
                      <Card className="bg-card/50 backdrop-blur border-0">
                        <CardContent className="p-6 text-center space-y-4">
                          <div className="mx-auto w-14 h-14 bg-skill-bg rounded-xl flex items-center justify-center">
                            <h.icon className="h-7 w-7 text-primary" />
                          </div>
                          <h3 className="font-semibold text-text-primary">
                            {h.title}
                          </h3>
                          <p className="text-sm text-text-secondary">
                            {h.description}
                          </p>
                        </CardContent>
                      </Card>
                    </GlowCard>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-20 bg-hero-bg text-center">
          <div className="max-w-7xl mx-auto px-4 space-y-12">
            <h2 className="text-3xl font-bold text-text-primary">
              My Development Philosophy
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Quality & Scalability",
                  desc: "Writing clean, modular, and maintainable code that scales with real-world usage.",
                },
                {
                  icon: Users,
                  title: "User Experience",
                  desc: "Designing applications that are intuitive, responsive, and reliable across devices.",
                },
                {
                  icon: Globe,
                  title: "Continuous Growth",
                  desc: "Actively learning emerging technologies, AI trends, and system design principles.",
                },
              ].map(v => (
                <div key={v.title} className="glass p-6 rounded-2xl space-y-4">
                  <v.icon className="h-8 w-8 mx-auto text-primary" />
                  <h3 className="font-semibold text-text-primary">
                    {v.title}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default About;
