import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

export const ChatButton = () => {
  const { t } = useTranslation();

  const scrollToContact = () => {
    const footer = document.querySelector("footer");
    footer?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="fixed bottom-6 right-6 z-40"
          >
            <Button
              onClick={scrollToContact}
              size="lg"
              className="rounded-full h-14 w-14 shadow-glow hover:scale-110 transition-transform bg-primary hover:bg-primary/90"
            >
              <MessageCircle className="h-6 w-6" />
            </Button>
          </motion.div>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>{t("chat.tooltip")}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
