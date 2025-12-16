import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePic from "../../My_Profile_Pic.jpg";
import PageTransition from "@/components/PageTransition";
import AnimatedBackground from "@/components/AnimatedBackground";
import MagneticButton from "@/components/MagneticButton";
import { LetterByLetter } from "@/components/TextReveal";
import { useRef } from "react";

const Home = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToAbout = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com/prajwalpc099d", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/prajwalk2408", label: "LinkedIn" },
    { icon: Mail, href: "https://mail.google.com/mail/u/0/#inbox?compose=DmwnWsLLjxFFpXTfMSrSvcnBRMCJPTTBrvsXDhwCLcDHqRqChxdhVfXdxcPCnrLTQCRNmBbPHQgb", label: "Email" },
  ];

  return (
    <PageTransition>
      <section 
        ref={containerRef}
        className="min-h-[100dvh] bg-hero-bg relative overflow-hidden flex items-center justify-center"
      >
        <AnimatedBackground />
        
        <motion.div 
          style={{ y, opacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Greeting badge */}
            <motion.div variants={itemVariants}>
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-text-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span>Available for opportunities</span>
              </motion.div>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary">
                Hi, I'm{" "}
                <span className="gradient-text-animated">
                  <LetterByLetter text="PRAJWAL KULKARNI" delay={0.8} />
                </span>
              </h1>
              
              <motion.p
                className="text-xl md:text-2xl lg:text-3xl text-text-secondary font-medium max-w-4xl mx-auto leading-relaxed"
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                >
                  Full-Stack Developer
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.8, duration: 0.3 }}
                  className="inline-block mx-3 text-primary"
                >
                  |
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2, duration: 0.8 }}
                >
                  AI Engineer
                </motion.span>
              </motion.p>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed"
            >
              I create innovative, scalable solutions that bridge technology and user experience. 
              Passionate about building applications that make a difference.
            </motion.p>

            {/* Profile Image with animated ring */}
            <motion.div
              variants={itemVariants}
              className="hidden md:flex justify-center"
            >
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated rings */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary/30"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ transform: "translate(-10%, -10%)", width: "120%", height: "120%" }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-secondary/30"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                  style={{ transform: "translate(-15%, -15%)", width: "130%", height: "130%" }}
                />
                
                <img
                  src={profilePic}
                  alt="Prajwal Kulkarni"
                  className="h-36 w-36 md:h-44 md:w-44 rounded-full object-cover border-4 border-primary/30 shadow-2xl relative z-10"
                />
              </motion.div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
            >
              <MagneticButton>
                <Button variant="hero" size="lg" className="min-w-48 hover-glow">
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </Button>
              </MagneticButton>
              
              <MagneticButton>
                <Button variant="outline" size="lg" className="min-w-48 glass hover:bg-primary hover:text-primary-foreground" asChild>
                  <a href="https://mail.google.com/mail/u/0/#inbox?compose=DmwnWsLLjxFFpXTfMSrSvcnBRMCJPTTBrvsXDhwCLcDHqRqChxdhVfXdxcPCnrLTQCRNmBbPHQgb" target="_blank" rel="noopener noreferrer">
                    <Mail className="mr-2 h-5 w-5" />
                    Get In Touch
                  </a>
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center space-x-6 pt-8"
            >
              {socialLinks.map((social, index) => (
                <MagneticButton key={social.label}>
                  <motion.a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.5 + index * 0.1 }}
                    className="p-4 glass rounded-xl hover:bg-primary hover:text-primary-foreground hover-glow transition-all duration-300 group relative overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <social.icon className="h-6 w-6 relative z-10" />
                  </motion.a>
                </MagneticButton>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 3 }}
            onClick={scrollToAbout}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-sm text-text-secondary">Scroll to explore</span>
              <ArrowDown className="h-6 w-6 text-primary" />
            </motion.div>
          </motion.button>
        </motion.div>
      </section>
    </PageTransition>
  );
};

export default Home;
