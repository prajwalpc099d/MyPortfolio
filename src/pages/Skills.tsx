import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PageTransition from "@/components/PageTransition";

const Skills = () => {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["Java", "Kotlin", "Python", "JavaScript"],
      color: "bg-blue-500"
    },
    {
      category: "Frameworks & Tools",
      skills: ["React", "Flask", "Firebase", "Tailwind CSS", "Framer Motion"],
      color: "bg-purple-500"
    },
    {
      category: "Other Areas",
      skills: ["AI/ML", "IoT", "Data Visualization", "Full-Stack Development"],
      color: "bg-green-500"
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
                Technical Skills
              </h1>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                A comprehensive toolkit of technologies and frameworks I use to build innovative solutions
              </p>
            </motion.div>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {skillCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                  className="space-y-8"
                >
                  <div className="text-center">
                    <h2 className="text-3xl font-bold text-text-primary mb-4">
                      {category.category}
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.5, 
                          delay: (categoryIndex * 0.2) + (skillIndex * 0.1) 
                        }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Card className="hover-lift h-full">
                          <CardContent className="p-6 text-center space-y-4">
                            <div className="mx-auto w-16 h-16 bg-skill-bg rounded-xl flex items-center justify-center">
                              <div className={`w-8 h-8 ${category.color} rounded-lg`} />
                            </div>
                            <h3 className="text-lg font-semibold text-text-primary">
                              {skill}
                            </h3>
                            <Button variant="skill" size="sm" className="w-full">
                              View Projects
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-20 bg-hero-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-12"
            >
              <div>
                <h2 className="text-3xl font-bold text-text-primary mb-4">
                  Certifications
                </h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <Card className="max-w-2xl mx-auto hover-lift">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="mx-auto w-20 h-20 bg-skill-bg rounded-xl flex items-center justify-center">
                    <div className="w-10 h-10 bg-primary rounded-lg" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary">
                    Full Stack Web Development Masterclass
                  </h3>
                  <p className="text-text-secondary">
                    Beginner to Advanced
                  </p>
                  <p className="text-sm text-text-secondary">
                    Udemy Certification
                  </p>
                  <Button variant="outline" className="mt-4">
                    View Certificate
                  </Button>
                </CardContent>
              </Card>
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
                <h2 className="text-3xl font-bold text-text-primary mb-4">
                  Technical Proficiency
                </h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { area: "Frontend Development", level: "95%" },
                  { area: "Backend Development", level: "90%" },
                  { area: "Mobile Development", level: "85%" },
                  { area: "Database Design", level: "88%" },
                ].map((proficiency, index) => (
                  <motion.div
                    key={proficiency.area}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-semibold text-text-primary">
                      {proficiency.area}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Proficiency</span>
                        <span className="text-primary font-medium">{proficiency.level}</span>
                      </div>
                      <div className="w-full bg-skill-bg rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: proficiency.level }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                          className="bg-primary h-2 rounded-full"
                        />
                      </div>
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