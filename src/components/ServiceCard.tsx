import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Card } from "./ui/card";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  slug: string;
  index: number;
}

export const ServiceCard = ({
  title,
  description,
  icon: Icon,
  slug,
  index,
}: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/services/${slug}`}>
        <Card className="group relative overflow-hidden glass border-border/50 p-6 md:p-8 h-full hover:shadow-elegant transition-all duration-500 hover:-translate-y-2">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10">
            <div className="mb-6 inline-block p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-500">
              <Icon className="h-8 w-8" />
            </div>
            
            <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
              {title}
            </h3>
            
            <p className="text-muted-foreground mb-6">
              {description}
            </p>
            
            <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-4 transition-all">
              Learn More
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};
