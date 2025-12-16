import { motion, type Variants } from "framer-motion";
import {
  ExternalLink,
  Github,
  Database,
  Smartphone,
  Globe,
  ArrowRight,
  Star,
  Award,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageTransition from "@/components/PageTransition";
import GlowCard from "@/components/GlowCard";

/* =====================================================
   ANIMATION VARIANTS
   ===================================================== */

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/* =====================================================
   PROJECT DATA — REAL & VERIFIED
   ===================================================== */

const projects = [
  {
    title: "Project Vault",
    description:
      "Institutional Project Repository & Smart Recommendation System",
    longDescription:
      "Capstone full-stack web platform designed to store, manage, and intelligently recommend academic projects. Features include role-based authentication, structured project metadata, scalable storage, and ML-based recommendations to improve project discovery within institutions.",
    techStack: [
      "React",
      "Firebase",
      "Node.js",
      "Firestore",
      "Machine Learning",
    ],
    category: "Capstone Full-Stack Project",
    icon: Database,
    github:
      "https://github.com/prajwalpc099d/ProjectVault-An-Institutional-Repository-Smart-Recommendation-System",
    demo: "#",
    featured: true,
    capstone: true,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "HerComfort",
    description: "Women’s Health & Wellness Android Application",
    longDescription:
      "A multi-module Android application focused on women’s wellness, comfort tracking, and personalized guidance. Integrated Firebase authentication, real-time database, cloud storage, and chatbot assistance. Selected under the KSCST 48th Series Student Project Programme.",
    techStack: [
      "Kotlin",
      "Android",
      "Firebase",
      "Realtime Database",
      "Chatbot",
    ],
    category: "Android Application",
    icon: Smartphone,
    github: "https://github.com/prajwalpc099d/HerComfort-Delivering-Comfort-Every-time",
    demo: "#",
    featured: true,
    kscst: true,
    gradient: "from-pink-500 to-purple-500",
  },
  {
    title: "VetCare Chatbot",
    description: "AI-powered virtual assistant for veterinary care",
    longDescription:
      "An intelligent chatbot designed to assist pet owners with preliminary veterinary guidance, symptom analysis, and care recommendations. Uses NLP techniques to understand user queries and provide rule-based and ML-backed responses for common pet health concerns.",
    techStack: [
      "Android Studio",
      "Kotlin",
      "Firebase",
      "Machine Learning",
      "OpenAI API",
    ],
    category: "Android Application",
    icon: Globe,
    github: "https://github.com/prajwalpc099d/VetCare-ChatBot",
    demo: "#",
    featured: true,
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Maize Disease Classification",
    description: "CNN-based crop disease detection system",
    longDescription:
      "Machine learning solution for early detection of maize leaf and cob diseases using CNN and transfer learning techniques to assist farmers in decision-making.",
    techStack: [
      "Python",
      "CNN",
      "TensorFlow",
      "Computer Vision",
    ],
    category: "Machine Learning Project",
    icon: Globe,
    github: "https://github.com/prajwalpc099d/Corn-Cob-and-Leaves-Disease-Classification-using-Machine-Learning",
    demo: "#",
    featured: true,
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Nutrition Guidance & Recipe Recommendation App",
    description: "Health-based nutrition & recipe recommendation system",
    longDescription:
      "Android application providing personalized nutrition guidance and recipe recommendations based on BMI, age, gender, and medical conditions using third-party APIs and structured user input.",
    techStack: [
      "Kotlin",
      "Android",
      "Spoonacular API",
      "Firebase",
      "REST APIs",
    ],
    category: "Android Application",
    icon: Smartphone,
    github: "https://github.com/prajwalpc099d",
    demo: "#",
    featured: false,
    gradient: "from-green-500 to-emerald-500",
  },
];

/* =====================================================
   COMPONENT
   ===================================================== */

const Projects = () => {
  const featured = projects.filter(p => p.featured);
  const others = projects.filter(p => !p.featured);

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
            Projects
          </motion.h1>

          <p className="mt-6 text-xl text-text-secondary max-w-3xl mx-auto">
            Real-world projects demonstrating my experience in full-stack,
            Android, AI/ML, and scalable application development.
          </p>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="py-20 bg-section-bg">
          <motion.div
            className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {featured.map(project => (
              <motion.div key={project.title} variants={itemVariants}>
                <GlowCard>
                  <Card className="h-full bg-card/60 backdrop-blur border-0 relative">

                    {project.capstone && (
                      <div className="absolute top-4 right-4 flex items-center gap-1 text-sm font-medium text-primary">
                        <Star className="h-4 w-4" />
                        Capstone Project
                      </div>
                    )}

                    {project.kscst && (
                      <div className="absolute top-4 right-4 flex items-center gap-1 text-sm font-medium text-secondary">
                        <Award className="h-4 w-4" />
                        48th Series KSCST SPP
                      </div>
                    )}

                    <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

                    <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                      <Badge variant="secondary" className="mt-2">
                        {project.category}
                      </Badge>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-text-secondary">
                        {project.longDescription}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map(tech => (
                          <Badge key={tech} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <Button
                        className={`w-full bg-gradient-to-r ${project.gradient} text-white mt-4`}
                        asChild
                      >
                        <a href={project.github} target="_blank">
                          View Source Code
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* OTHER PROJECTS */}
        {others.length > 0 && (
          <section className="py-20 bg-hero-bg">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">
                Other Projects
              </h2>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {others.map(project => (
                  <motion.div key={project.title} variants={itemVariants}>
                    <GlowCard>
                      <Card className="bg-card/60 border-0">
                        <CardHeader>
                          <CardTitle>{project.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-text-secondary mb-4">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map(tech => (
                              <Badge key={tech} variant="outline">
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
        )}

        {/* CTA */}
        <section className="py-20 bg-section-bg text-center">
          <h2 className="text-3xl font-bold mb-4">
            Let’s Build Something Impactful
          </h2>
          <p className="text-xl text-text-secondary mb-8">
            Open to full-time roles, internships, and collaborative projects.
          </p>

          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary text-white"
            asChild
          >
            <a href="https://github.com/prajwalpc099d" target="_blank">
              View All Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </section>

      </div>
    </PageTransition>
  );
};

export default Projects;
