import { motion } from "framer-motion";
import { Briefcase, Award, Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageTransition from "@/components/PageTransition";

// ✅ Certificate images
import octanetCert from "@/assets/certificates/octanet-certificate.png";
import starvicCert from "@/assets/certificates/starvic-certificate.png";

const Experience = () => {
  const experiences = [
    
    {
      title: "Data Science Intern",
      company: "Starvic Edu Tech LLP",
      period: "Dec 2024 - Jan 2025",
      location: "Remote",
      type: "Internship",
      certificate: starvicCert,
      description: [
        "Analyzed educational data to identify patterns and insights for platform improvement",
        "Developed machine learning models for student performance prediction",
        "Created data visualizations and dashboards for stakeholder reporting",
        "Worked with large datasets and implemented data preprocessing pipelines",
        "Contributed to recommendation systems for personalized learning",
      ],
      skills: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Data Analysis", "Data Visualization", "Machine Learning Workflow"],
      icon: Briefcase,
    },
  ];

  return (
    <PageTransition>
      <div className="pt-20 bg-background">

        {/* HEADER */}
        <section className="py-20 bg-hero-bg text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold gradient-text"
          >
            Professional Experience
          </motion.h1>

          <p className="mt-6 text-xl text-text-secondary max-w-3xl mx-auto">
            My hands-on industry experience through internships and real-world projects
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <Card className="hover-lift">
                  <CardContent className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* LEFT: TEXT CONTENT */}
                    <div className="lg:col-span-2 space-y-6">
                      <CardHeader className="p-0">
                        <div className="flex items-start gap-4">
                          <div className="p-3 bg-skill-bg rounded-xl">
                            <exp.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">
                              {exp.title}
                            </CardTitle>
                            <p className="text-primary font-semibold">
                              {exp.company}
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm text-text-secondary mt-1">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {exp.period}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {exp.location}
                              </span>
                              <Badge variant="outline">{exp.type}</Badge>
                            </div>
                          </div>
                        </div>
                      </CardHeader>

                      <ul className="space-y-2 text-text-secondary">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map(skill => (
                          <Badge key={skill} variant="outline">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* RIGHT: CERTIFICATE */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center justify-center"
                    >
                      <img
                        src={exp.certificate}
                        alt={`${exp.company} Certificate`}
                        className="rounded-xl shadow-lg max-h-64 object-contain border border-border"
                      />
                    </motion.div>

                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Experience;
