import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Briefcase, PhoneCall } from "lucide-react";
import profilePic from "../../My_Profile_Pic.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    { name: "GitHub", icon: Github, href: "https://github.com/prajwalpc099d" },
    { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/prajwalpkulkarni/" },
    { name: "Email", icon: Mail, href: "https://mail.google.com/mail/u/0/#inbox?compose=DmwnWsLLjxFFpXTfMSrSvcnBRMCJPTTBrvsXDhwCLcDHqRqChxdhVfXdxcPCnrLTQCRNmBbPHQgb" },
    { name: "Phone", icon: PhoneCall, href: "tel:+917411711960" },
  ];

  return (
    <footer className="bg-section-bg border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-3">
              <img src={profilePic} alt="Prajwal Kulkarni" className="h-10 w-10 rounded-full object-cover border border-border" />
              <h3 className="text-xl font-bold gradient-text">Prajwal Kulkarni</h3>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Full-Stack Developer with hands-on experience building scalable web and mobile applications, AI/ML-powered systems, and data-driven solutions using modern frameworks and cloud technologies.

            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-text-primary">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-text-secondary hover:text-primary transition-colors duration-200 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-text-primary">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-skill-bg text-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-300"
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 pt-8 border-t border-border text-center"
        >
          <p className="text-text-secondary text-sm">
            © {currentYear} Prajwal Kulkarni. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;