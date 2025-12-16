import { motion } from "framer-motion";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Briefcase,
  Send,
  CheckCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import PageTransition from "@/components/PageTransition";

const Contact = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "Prajwal Kulkarni",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=prajwalk099d@gmail.com",
      description: "Send me an email",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "Call",
      href: "tel:+917411711960",
      description: "Give me a call",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Bengaluru, India",
      href: "https://en.wikipedia.org/wiki/Bengaluru",
      description: "Available for remote work",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      title: "GitHub",
      value: "Prajwal Kulkarni",
      href: "https://github.com/prajwalpc099d",
      description: "View my projects",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "Prajwal Kulkarni",
      href: "https://www.linkedin.com/in/prajwalpkulkarni/",
      description: "Connect professionally",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  /* ===============================
     GMAIL-ONLY FORM SUBMISSION
     =============================== */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { name, email, subject, message } = formData;

    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=prajwalkulkarni123123@gmail.com&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    setTimeout(() => {
      window.open(gmailURL, "_blank");

      toast({
        title: "Redirecting to Gmail",
        description: "Your message is ready to send 🚀",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setIsSubmitting(false);
    }, 800);
  };

  return (
    <PageTransition>
      <div className="pt-20 bg-background">

        {/* HEADER */}
        <section className="py-20 bg-hero-bg text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold gradient-text"
          >
            Get In Touch
          </motion.h1>

          <p className="mt-6 text-xl text-text-secondary max-w-3xl mx-auto">
            Let’s discuss opportunities, projects, or collaborations.
          </p>
        </section>

        {/* CONTENT */}
        <section className="py-20 bg-section-bg">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* FORM */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Send a Message</CardTitle>
                  <p className="text-text-secondary">
                   Fill out the form below and I'll get back to you as soon as possible.
                  </p>
                </CardHeader>

                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Name</Label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Email</Label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Subject</Label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Message</Label>
                      <Textarea
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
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
                          <div className="animate-spin h-4 w-4 border-b-2 border-white mr-2" />
                          Redirecting…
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

            {/* INFO */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-10"
            >
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Info</h2>
                <div className="space-y-4">
                  {contactInfo.map(info => (
                    <a
                      key={info.title}
                      href={info.href}
                      className="flex items-center gap-4 p-4 rounded-lg bg-hero-bg hover:bg-skill-bg transition"
                    >
                      <info.icon className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold">{info.title}</p>
                        <p className="text-sm text-text-secondary">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-6">Social</h2>
                <div className="space-y-4">
                  {socialLinks.map(social => (
                    <a
                      key={social.title}
                      href={social.href}
                      target="_blank"
                      className="flex items-center gap-4 p-4 rounded-lg bg-hero-bg hover:bg-skill-bg transition"
                    >
                      <social.icon className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold">{social.title}</p>
                        <p className="text-sm text-text-secondary">
                          {social.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* AVAILABILITY */}
        <section className="py-20 bg-hero-bg text-center">
          <CheckCircle className="h-8 w-8 mx-auto text-green-600 mb-4" />
          <h2 className="text-3xl font-bold">Available for Opportunities</h2>
          <p className="mt-4 text-xl text-text-secondary">
            Open to full-time roles, internships, and freelance work
          </p>
        </section>

      </div>
    </PageTransition>
  );
};

export default Contact;
