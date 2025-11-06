import { FaqSection } from "@/components/FaqSection";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const Blog = () => {
  const { t } = useTranslation();

  const blogPosts = [
    {
      title: "The Future of AI in Business Automation",
      excerpt: "Discover how artificial intelligence is revolutionizing business processes and what it means for your organization...",
      date: "2024-03-15",
      readTime: "5 min",
      image: "",
    },
    {
      title: "Building Scalable Web Applications in 2024",
      excerpt: "Learn the best practices and modern frameworks for creating high-performance, scalable web applications...",
      date: "2024-03-10",
      readTime: "7 min",
      image: "",
    },
    {
      title: "Data Analytics: From Raw Data to Insights",
      excerpt: "Explore how modern data analytics tools and AI can transform your raw data into actionable business insights...",
      date: "2024-03-05",
      readTime: "6 min",
      image: "",
    },
    {
      title: "Cloud Migration Best Practices",
      excerpt: "A comprehensive guide to successfully migrating your infrastructure to the cloud with minimal disruption...",
      date: "2024-02-28",
      readTime: "8 min",
      image: "",
    },
    {
      title: "Mobile App Development Trends",
      excerpt: "Stay ahead of the curve with the latest trends in mobile app development for iOS and Android...",
      date: "2024-02-20",
      readTime: "5 min",
      image: "",
    },
    {
      title: "Digital Marketing in the AI Era",
      excerpt: "How artificial intelligence is changing the landscape of digital marketing and customer engagement...",
      date: "2024-02-15",
      readTime: "6 min",
      image: "",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Blog - Vibe Build</title>
        <meta
          name="description"
          content="Stay updated with the latest insights on AI, technology, and digital transformation from Vibe Build's expert team."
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
                {t("blog.title")}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                {t("blog.subtitle")}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {blogPosts.map((post, index) => (
                <motion.article
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass overflow-hidden h-full flex flex-col group hover:shadow-elegant transition-all duration-500">
                    <div className="relative aspect-video bg-primary/20 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    
                    <div className="p-6 flex-grow flex flex-col">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(post.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {post.readTime}
                        </div>
                      </div>
                      
                      <h2 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                      
                      <p className="text-muted-foreground mb-6 flex-grow">
                        {post.excerpt}
                      </p>
                      
                      <Button
                        variant="ghost"
                        className="w-full justify-between group-hover:text-primary"
                      >
                        {t("blog.read_more")}
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </div>
                  </Card>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection faqKey="blog" />
      </main>
    </>
  );
};

export default Blog;
