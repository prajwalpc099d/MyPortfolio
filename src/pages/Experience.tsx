import { motion } from "framer-motion";
import { Briefcase, Award, Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageTransition from "@/components/PageTransition";

const Experience = () => {
  const experiences = [
    {
      title: "Web Development Intern",
      company: "OctaNet Services Pvt Ltd",
      period: "2023",
      location: "Remote",
      type: "Internship",
      
      description: [
        "Developed responsive web applications using modern frameworks and best practices",
        "Collaborated with senior developers on client projects and internal tools",
        "Implemented user interface designs with attention to user experience and accessibility",
        "Gained experience in full-stack development and agile methodologies",
        "Recognized as Top 5 Intern for exceptional performance and dedication"
      ],
      skills: ["React", "JavaScript", "HTML/CSS", "Node.js", "Git"],
      icon: Briefcase
    },
    {
      title: "Data Science Intern",
      company: "Starvic Edu Tech LLP",
      period: "2023",
      location: "Remote",
      type: "Internship",
      achievement: null,
      description: [
        "Analyzed educational data to identify patterns and insights for platform improvement",
        "Developed machine learning models for student performance prediction",
        "Created data visualizations and dashboards for stakeholder reporting",
        "Worked with large datasets and implemented data preprocessing pipelines",
        "Contributed to the development of recommendation systems for personalized learning"
      ],
      skills: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "SQL"],
      icon: Briefcase
    }
  ];

  const achievements = [
    {
      title: "Intern",
      organization: "OctaNet Services Pvt Ltd",
      description: "Recognized for outstanding performance and contribution during web development internship",
      year: "2023"
    },
    {
      title: "Full Stack Development Certification",
      organization: "Udemy",
      description: "Completed comprehensive masterclass covering beginner to advanced concepts",
      year: "2023"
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
                Professional Experience
              </h1>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                My journey in technology through internships, projects, and continuous learning
              </p>
            </motion.div>
          </div>
        </section>

        {/* Experience Timeline */}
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
                Work Experience
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </motion.div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="hover-lift">
                    <CardHeader>
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between space-y-4 md:space-y-0">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 bg-skill-bg rounded-xl">
                            <exp.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="space-y-2">
                            <CardTitle className="text-xl text-text-primary">
                              {exp.title}
                            </CardTitle>
                            <div className="space-y-1">
                              <p className="text-lg font-semibold text-primary">
                                {exp.company}
                              </p>
                              <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                                <div className="flex items-center space-x-1">
                                  <Calendar className="h-4 w-4" />
                                  <span>{exp.period}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MapPin className="h-4 w-4" />
                                  <span>{exp.location}</span>
                                </div>
                                <Badge variant="outline">{exp.type}</Badge>
                                {exp.achievement && (
                                  <Badge variant="secondary" className="bg-primary text-white">
                                    <Award className="h-3 w-3 mr-1" />
                                    {exp.achievement}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <ul className="space-y-2 text-text-secondary">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-text-primary">
                          Key Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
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
                Achievements & Recognition
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="hover-lift h-full">
                    <CardContent className="p-8 text-center space-y-4">
                      <div className="mx-auto w-16 h-16 bg-skill-bg rounded-xl flex items-center justify-center">
                        <Award className="h-8 w-8 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-text-primary">
                          {achievement.title}
                        </h3>
                        <p className="text-primary font-medium">
                          {achievement.organization}
                        </p>
                        <Badge variant="outline">
                          {achievement.year}
                        </Badge>
                      </div>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {achievement.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Professional Summary */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-8"
            >
              <h2 className="text-3xl font-bold text-text-primary">
                Looking Forward
              </h2>
              
              <div className="bg-hero-bg rounded-2xl p-8 space-y-6">
                <p className="text-lg text-text-secondary leading-relaxed">
                  My professional journey has been shaped by hands-on experience in both web development 
                  and data science domains. Through internships at innovative companies, I've gained valuable 
                  insights into industry best practices and collaborative development processes.
                </p>
                
                <p className="text-lg text-text-secondary leading-relaxed">
                  I'm passionate about leveraging technology to solve real-world problems and am always 
                  seeking opportunities to contribute to meaningful projects while continuing to grow as 
                  a developer and technology enthusiast.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                  {[
                    { number: "2+", label: "Internships Completed" },
                    { number: "10+", label: "Projects Developed" },
                    { number: "100%", label: "Commitment to Quality" }
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-center space-y-2"
                    >
                      <div className="text-3xl font-bold gradient-text">
                        {stat.number}
                      </div>
                      <div className="text-sm text-text-secondary">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Experience;