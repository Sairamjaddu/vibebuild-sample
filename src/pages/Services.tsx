import { ServiceCard } from "@/components/ServiceCard";
import { FaqSection } from "@/components/FaqSection";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Bot, Code, Smartphone, TrendingUp, Database, Cloud } from "lucide-react";
import heroImage from "@/assets/hero-services.jpg";

const Services = () => {
  const { t } = useTranslation();

  const services = [
    { slug: "ai-automation", icon: Bot },
    { slug: "web-development", icon: Code },
    { slug: "mobile-apps", icon: Smartphone },
    { slug: "digital-marketing", icon: TrendingUp },
    { slug: "data-analytics", icon: Database },
    { slug: "cloud-solutions", icon: Cloud },
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - Vibe Build</title>
        <meta
          name="description"
          content="Comprehensive AI-powered solutions including automation, web development, mobile apps, digital marketing, data analytics, and cloud solutions."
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
                {t("services.title")}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                {t("services.subtitle")}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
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

        {/* FAQ Section */}
        <FaqSection faqKey="services" />
      </main>
    </>
  );
};

export default Services;
