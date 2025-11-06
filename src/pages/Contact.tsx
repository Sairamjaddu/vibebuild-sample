import { ContactForm } from "@/components/ContactForm";
import { FaqSection } from "@/components/FaqSection";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Card } from "@/components/ui/card";
import { MapPin, Mail, Phone } from "lucide-react";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>Contact Us - Vibe Build</title>
        <meta
          name="description"
          content="Get in touch with Vibe Build to discuss your next AI-driven project. We're here to help transform your business."
        />
      </Helmet>

      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="py-24 md:py-32 bg-gradient-to-br from-primary/10 via-background to-accent/5">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                {t("contact.title")}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                {t("contact.subtitle")}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="glass p-8">
                  <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                  <ContactForm />
                </Card>
              </motion.div>

              {/* Company Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-6">
                    {t("contact.company_info")}
                  </h2>
                </div>

                <Card className="glass p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Address</h3>
                      <p className="text-muted-foreground">
                        {t("contact.address")}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="glass p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">
                        {t("contact.email")}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="glass p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-muted-foreground">
                        {t("contact.phone")}
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Map Placeholder */}
                <Card className="glass overflow-hidden">
                  <div className="aspect-video bg-muted/30 flex items-center justify-center">
                    <MapPin className="h-12 w-12 text-muted-foreground" />
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection faqKey="contact" />
      </main>
    </>
  );
};

export default Contact;
