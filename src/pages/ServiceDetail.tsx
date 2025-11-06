import { useParams, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FaqSection } from "@/components/FaqSection";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

const validServices = [
  "ai-automation",
  "web-development",
  "mobile-apps",
  "digital-marketing",
  "data-analytics",
  "cloud-solutions",
];

const ServiceDetail = () => {
  const { slug } = useParams();
  const { t } = useTranslation();

  if (!slug || !validServices.includes(slug)) {
    return <Navigate to="/services" replace />;
  }

  const serviceKey = slug.replace(/-/g, "_");

  const scrollToContact = () => {
    document.querySelector("footer")?.scrollIntoView({ behavior: "smooth" });
  };

  const features = [
    "Custom tailored solutions",
    "Expert team support",
    "Scalable architecture",
    "Advanced analytics",
    "24/7 monitoring",
    "Continuous optimization",
  ];

  return (
    <>
      <Helmet>
        <title>{t(`services.${serviceKey}.name`)} - Vibe Build</title>
        <meta
          name="description"
          content={t(`services.${serviceKey}.detail`)}
        />
      </Helmet>

      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-gradient-to-br from-primary/10 via-background to-accent/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                {t(`services.${serviceKey}.name`)}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                {t(`services.${serviceKey}.description`)}
              </p>
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary/90"
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Detail Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Overview
                </h2>
                <p className="text-lg text-muted-foreground mb-12">
                  {t(`services.${serviceKey}.detail`)}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-8">
                  Key Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="glass p-6 flex items-start gap-4">
                        <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <span className="text-lg">{feature}</span>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Case Study Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass p-8 md:p-12 rounded-2xl mb-16"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Case Study
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Discover how we helped a leading company achieve 300% growth through our {t(`services.${serviceKey}.name`).toLowerCase()} services.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">300%</div>
                    <div className="text-muted-foreground">Growth Rate</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">6 Mo</div>
                    <div className="text-muted-foreground">Timeline</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">$2M+</div>
                    <div className="text-muted-foreground">Revenue Impact</div>
                  </div>
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Ready to Get Started?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Let's discuss how our {t(`services.${serviceKey}.name`).toLowerCase()} services can transform your business.
                </p>
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  className="bg-primary hover:bg-primary/90"
                >
                  Contact Us Today <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection faqKey="services" />
      </main>
    </>
  );
};

export default ServiceDetail;
