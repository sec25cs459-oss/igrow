"use client";

import { motion } from "framer-motion";
import { Award, Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface SuccessCardProps {
  name: string;
  driveLink: string;
  onClose: () => void;
}

export function SuccessCard({ name, driveLink, onClose }: SuccessCardProps) {
  const handleDownload = () => {
    window.open(driveLink, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
      }}
      className="w-full max-w-md"
    >
      <Card className="relative overflow-hidden border-border bg-card shadow-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <CardContent className="pt-8 pb-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10"
          >
            <Award className="h-10 w-10 text-success" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="mb-2 text-xl font-semibold text-foreground">
              Certificate Found!
            </h2>
            <p className="mb-6 text-muted-foreground">
              Congratulations,{" "}
              <span className="font-medium text-foreground">{name}</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={handleDownload}
              size="lg"
              className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90"
            >
              <Download className="h-5 w-5" />
              Download Certificate (PDF)
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-xs text-muted-foreground"
          >
            Your certificate will open in a new tab
          </motion.p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
