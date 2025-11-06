import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { FaqSection } from "@/components/FaqSection";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Bot, Code, Smartphone, TrendingUp, Database, Cloud } from "lucide-react";
import { Card } from "@/components/ui/card";
import { InteractiveRobotSpline } from "@/components/ui/interactive-3d-robot";

const Home = () => {
  const { t } = useTranslation();

  const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

  const services = [
    { slug: "ai-automation", icon: Bot },
    { slug: "web-development", icon: Code },
    { slug: "mobile-apps", icon: Smartphone },
    { slug: "digital-marketing", icon: TrendingUp },
    { slug: "data-analytics", icon: Database },
    { slug: "cloud-solutions", icon: Cloud },
  ];

  const scrollToContact = () => {
    document.querySelector("footer")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <title>Vibe Build - AI-Driven Software Agency</title>
        <meta
          name="description"
          content="Empowering innovation with AI-driven solutions. Transform your business with intelligent automation and cutting-edge web applications."
        />
      </Helmet>

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen overflow-hidden">
          <div className="container mx-auto px-4 h-screen">
            <div className="grid lg:grid-cols-2 gap-8 h-full items-center pt-20">
              {/* Left: Text Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col justify-center space-y-8 z-10"
              >
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
                >
                  {t("hero.title")}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl text-muted-foreground max-w-xl"
                >
                  {t("hero.subtitle")}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button
                    size="lg"
                    onClick={scrollToContact}
                    className="bg-primary hover:bg-primary/90 text-lg px-8"
                  >
                    {t("hero.cta_primary")}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-lg px-8 border-primary/50 hover:bg-primary/10"
                  >
                    {t("hero.cta_secondary")}
                  </Button>
                </motion.div>
              </motion.div>

              {/* Right: 3D Robot */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="relative h-full min-h-[400px] lg:min-h-[600px]"
              >
                <InteractiveRobotSpline
                  scene={ROBOT_SCENE_URL}
                  className="absolute inset-0"
                  scale={1.2}
                  autoRotate={false}
                  enableInteraction={true}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section id="services" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                {t("services.title")}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t("services.subtitle")}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.slug}
                  slug={service.slug}
                  title={t(`services.${service.slug.replace(/-/g, "_")}.name`)}
                  description={t(`services.${service.slug.replace(/-/g, "_")}.description`)}
                  icon={service.icon}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                What Our Clients Say
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="glass p-8 h-full">
                    <p className="text-muted-foreground mb-6 italic">
                      "Vibe Build transformed our business with their AI solutions. The results exceeded our expectations!"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20" />
                      <div>
                        <div className="font-semibold">Client Name</div>
                        <div className="text-sm text-muted-foreground">CEO, Company</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection faqKey="home" />
      </main>
    </>
  );
};

export default Home;
