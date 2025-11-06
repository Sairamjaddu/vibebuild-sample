import { FaqSection } from "@/components/FaqSection";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Card } from "@/components/ui/card";
import { Lightbulb, Award, Users } from "lucide-react";
import heroImage from "@/assets/hero-about.jpg";

const About = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Lightbulb,
      title: t("about.value_innovation"),
      description: t("about.value_innovation_text"),
    },
    {
      icon: Award,
      title: t("about.value_quality"),
      description: t("about.value_quality_text"),
    },
    {
      icon: Users,
      title: t("about.value_partnership"),
      description: t("about.value_partnership_text"),
    },
  ];

  const teamMembers = [
    { name: "John Doe", role: "CEO & Founder", image: "" },
    { name: "Jane Smith", role: "CTO", image: "" },
    { name: "Mike Johnson", role: "Lead AI Engineer", image: "" },
    { name: "Sarah Williams", role: "Head of Design", image: "" },
    { name: "David Brown", role: "DevOps Lead", image: "" },
    { name: "Emily Davis", role: "Marketing Director", image: "" },
  ];

  const timeline = [
    { year: "2020", event: "Company Founded" },
    { year: "2021", event: "First Major AI Project" },
    { year: "2022", event: "Expanded to 50+ Team Members" },
    { year: "2023", event: "International Expansion" },
    { year: "2024", event: "100+ Successful Projects" },
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Vibe Build</title>
        <meta
          name="description"
          content="Learn about Vibe Build's mission, vision, and the team behind our AI-driven solutions."
        />
      </Helmet>

      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${heroImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                {t("about.title")}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Transforming businesses through innovative AI-driven solutions
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="glass p-8 h-full">
                  <h2 className="text-3xl font-bold mb-4 text-primary">
                    {t("about.mission")}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {t("about.mission_text")}
                  </p>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="glass p-8 h-full">
                  <h2 className="text-3xl font-bold mb-4 text-accent">
                    {t("about.vision")}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {t("about.vision_text")}
                  </p>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                {t("about.values")}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass p-8 text-center h-full">
                    <div className="inline-block p-4 rounded-full bg-primary/10 text-primary mb-6">
                      <value.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                {t("about.team")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Meet the talented individuals driving innovation
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass p-6 text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-primary/20" />
                    <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                    <p className="text-muted-foreground">{member.role}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Our Journey
              </h2>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-8 mb-8 last:mb-0"
                >
                  <div className="flex-shrink-0 w-24 text-2xl font-bold text-primary">
                    {item.year}
                  </div>
                  <Card className="glass p-6 flex-grow">
                    <p className="text-lg">{item.event}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection faqKey="about" />
      </main>
    </>
  );
};

export default About;
