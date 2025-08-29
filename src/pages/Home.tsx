import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePic from "../../My_Profile_Pic.jpg";
import PageTransition from "@/components/PageTransition";

const Home = () => {
  const scrollToAbout = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="min-h-[100dvh] bg-hero-bg relative overflow-hidden flex items-center justify-center">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-primary/5 to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Name and Title */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary"
              >
                Hi, I'm{" "}
                <span className="gradient-text animate-float">PRAJWAL KULKARNI</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl md:text-2xl lg:text-3xl text-text-secondary font-medium max-w-4xl mx-auto leading-relaxed"
              >
                Full-Stack Developer | AI Engineer
              </motion.p>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed"
            >
              I create innovative, scalable solutions that bridge technology and user experience. 
              Passionate about building applications that make a difference.
            </motion.p>

            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="hidden md:flex justify-center -mt-2"
            >
              <img
                src={profilePic}
                alt="Prajwal Kulkarni"
                className="h-32 w-32 md:h-40 md:w-40 rounded-full object-cover border-4 border-primary/20 shadow-lg"
              />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
            >
              <Button variant="hero" size="lg" className="min-w-48">
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
              
              <Button variant="outline" size="lg" className="min-w-48" asChild>
                <a href="https://mail.google.com/mail/u/0/#inbox?compose=DmwnWsLLjxFFpXTfMSrSvcnBRMCJPTTBrvsXDhwCLcDHqRqChxdhVfXdxcPCnrLTQCRNmBbPHQgb" target="_blank" rel="noopener noreferrer">
                  <Mail className="mr-2 h-5 w-5" />
                  Get In Touch
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex items-center justify-center space-x-6 pt-8"
            >
              {[
                { icon: Github, href: "https://github.com/prajwalpc099d", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/prajwalk2408", label: "LinkedIn" },
                { icon: Mail, href: "https://mail.google.com/mail/u/0/#inbox?compose=DmwnWsLLjxFFpXTfMSrSvcnBRMCJPTTBrvsXDhwCLcDHqRqChxdhVfXdxcPCnrLTQCRNmBbPHQgb", label: "Email" },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                  className="p-3 bg-background/50 backdrop-blur-sm border border-border rounded-lg hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 group"
                >
                  <social.icon className="h-6 w-6" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            onClick={scrollToAbout}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ArrowDown className="h-8 w-8 text-text-secondary hover:text-primary transition-colors" />
          </motion.button>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary/10 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-accent/10 rounded-full animate-float" style={{ animationDelay: "2s" }} />
      </section>
    </PageTransition>
  );
};

export default Home;