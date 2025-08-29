import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Briefcase, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import PageTransition from "@/components/PageTransition";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "prajwalkulkarni123123@gmail.com",
      href: "https://mail.google.com/mail/u/0/#inbox?compose=DmwnWsLLjxFFpXTfMSrSvcnBRMCJPTTBrvsXDhwCLcDHqRqChxdhVfXdxcPCnrLTQCRNmBbPHQgb",
      description: "Send me an email"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 74117 11960",
      href: "tel:+917411711960",
      description: "Give me a call"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "India",
      href: "#",
      description: "Available for remote work"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      title: "GitHub",
      value: "@prajwalpc099d",
      href: "https://github.com/prajwalpc099d",
      description: "Check out my repositories"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "Prajwal Kulkarni",
      href: "https://www.linkedin.com/in/prajwalk2408/",
      description: "Connect professionally"
    }
    
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast({
      title: "Message Sent!",
      description: "Thank you for your message. I'll get back to you soon.",
    });

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
    setIsSubmitting(false);
  };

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
                Get In Touch
              </h1>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                Ready to bring your ideas to life? Let's discuss your next project and create something amazing together.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Card className="hover-lift">
                  <CardHeader>
                    <CardTitle className="text-2xl text-text-primary">
                      Send a Message
                    </CardTitle>
                    <p className="text-text-secondary">
                      Fill out the form below and I'll get back to you as soon as possible.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Your full name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="your.email@example.com"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder="What's this about?"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell me about your project or idea..."
                          rows={6}
                          required
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        variant="hero" 
                        size="lg" 
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-2xl font-bold text-text-primary mb-6">
                    Contact Information
                  </h2>
                  <div className="space-y-4">
                    {contactInfo.map((info, index) => (
                      <motion.a
                        key={info.title}
                        href={info.href}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-4 bg-hero-bg rounded-lg hover:bg-skill-bg hover:scale-105 transition-all duration-300 group"
                      >
                        <div className="p-2 bg-skill-bg group-hover:bg-primary group-hover:text-white rounded-lg transition-all duration-300">
                          <info.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-text-primary">
                            {info.title}
                          </h3>
                          <p className="text-text-secondary text-sm">
                            {info.value}
                          </p>
                          <p className="text-text-secondary text-xs">
                            {info.description}
                          </p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-text-primary mb-6">
                    Social Links
                  </h2>
                  <div className="space-y-4">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={social.title}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-center space-x-4 p-4 bg-hero-bg rounded-lg hover:bg-skill-bg hover:scale-105 transition-all duration-300 group"
                      >
                        <div className="p-2 bg-skill-bg group-hover:bg-primary group-hover:text-white rounded-lg transition-all duration-300">
                          <social.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-text-primary">
                            {social.title}
                          </h3>
                          <p className="text-text-secondary text-sm">
                            {social.value}
                          </p>
                          <p className="text-text-secondary text-xs">
                            {social.description}
                          </p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Availability Section */}
        <section className="py-20 bg-hero-bg">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-center space-x-2 text-green-600">
                <CheckCircle className="h-6 w-6" />
                <span className="text-lg font-semibold">Available for Work</span>
              </div>
              
              <h2 className="text-3xl font-bold text-text-primary">
                Let's Build Something Amazing
              </h2>
              
              <p className="text-xl text-text-secondary leading-relaxed">
                I'm currently available for freelance projects, full-time opportunities, 
                and exciting collaborations. Whether you have a specific project in mind 
                or just want to explore possibilities, I'd love to hear from you.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <Card className="hover-lift">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 bg-skill-bg rounded-lg flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary">
                      Freelance Projects
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Available for short-term and long-term freelance projects
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="hover-lift">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 bg-skill-bg rounded-lg flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary">
                      Full-time Opportunities
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Open to full-time positions in innovative companies
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Contact;