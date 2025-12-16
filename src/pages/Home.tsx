import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePic from "../../My_Profile_Pic.jpg";
import PageTransition from "@/components/PageTransition";
import AnimatedBackground from "@/components/AnimatedBackground";
import MagneticButton from "@/components/MagneticButton";
import FloatingSocialBar from "@/components/FloatingSocialBar";
import { LetterByLetter } from "@/components/TextReveal";
import { useRef } from "react";

const Home = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 200]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToAbout = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <PageTransition>
      <>
        <section
          ref={containerRef}
          className="min-h-[100dvh] bg-hero-bg relative overflow-hidden flex items-center justify-center"
        >
          <AnimatedBackground />

          <motion.div
            style={{ y, opacity }}
            className="relative z-10 max-w-7xl mx-auto px-4 text-center"
          >
            
            <div className="space-y-10">

              {/* Name */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
                Hi, I'm{" "}
                <LetterByLetter
                  text="PRAJWAL KULKARNI"
                  delay={0.8}
                  speed={0.06}
                />
              </h1>

              {/* Roles */}
              <p className="text-xl md:text-2xl text-text-secondary font-medium">
                MCA Graduate <span className="mx-2 text-primary">|</span>{" "}
                Aspiring Full-Stack Developer
              </p>

              {/* Profile */}
              <div className="hidden md:flex justify-center">
                <img
                  src={profilePic}
                  alt="Prajwal Kulkarni"
                  className="h-40 w-40 rounded-full object-cover border-4 border-primary/30 shadow-2xl"
                />
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <MagneticButton>
  <Button variant="hero" size="lg" asChild>
    <a
      href="/Prajwal_Kulkarni_Resume.pdf"
      download="Prajwal_Kulkarni_Resume.pdf"
    >
      <Download className="mr-2 h-5 w-5" />
      Download Resume
    </a>
  </Button>
</MagneticButton>
                <MagneticButton>
  <Button variant="outline" size="lg" asChild>
    <a
      href="https://mail.google.com/mail/?view=cm&fs=1&to=prajwalk099d@gmail.com"
      rel="noopener noreferrer"
    >
      <Mail className="mr-2 h-5 w-5" />
      Get In Touch
    </a>
  </Button>
</MagneticButton>

              </div>
            </div>

            
          </motion.div>
        </section>

      </>
    </PageTransition>
  );
};

export default Home;
