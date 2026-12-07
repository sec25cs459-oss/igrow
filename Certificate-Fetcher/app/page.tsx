"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import { CertificateSearch } from "@/components/certificate-search";
import { SuccessCard } from "@/components/success-card";
import { AdminModal } from "@/components/admin-modal";
import { AdminDashboard } from "@/components/admin-dashboard";
import { CertificateProvider } from "@/lib/certificate-store";

interface SelectedParticipant {
  name: string;
  driveLink: string;
}

function CertificateFetcherContent() {
  const [view, setView] = useState<"user" | "admin">("user");
  const [selectedParticipant, setSelectedParticipant] =
    useState<SelectedParticipant | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const handleLoginSuccess = () => {
    setView("admin");
  };

  const handleLogout = () => {
    setView("user");
    setSelectedParticipant(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        isAdmin={view === "admin"}
        onAdminClick={() => setIsAdminModalOpen(true)}
        onLogout={handleLogout}
      />

      <AnimatePresence mode="wait">
        {view === "user" ? (
          <motion.main
            key="user-view"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center px-4 py-12 sm:py-20"
          >
            <div className="mx-auto w-full max-w-3xl text-center">
              {/* Hero Section */}
              <div className="mb-10 sm:mb-14">
                <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  <span className="text-balance">
                    Congratulations on your Achievement!
                  </span>
                </h1>
                <p className="mx-auto max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
                  You have successfully completed the IGROW Webinar. Search your
                  name below to fetch your official certificate.
                </p>
              </div>

              {/* Search Section */}
              <div className="flex flex-col items-center gap-8">
                <AnimatePresence mode="wait">
                  {selectedParticipant ? (
                    <SuccessCard
                      key="success-card"
                      name={selectedParticipant.name}
                      driveLink={selectedParticipant.driveLink}
                      onClose={() => setSelectedParticipant(null)}
                    />
                  ) : (
                    <CertificateSearch
                      key="search"
                      onSelectParticipant={setSelectedParticipant}
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Footer Text */}
              {!selectedParticipant && (
                <p className="mt-12 text-sm text-muted-foreground">
                  Can&apos;t find your name?{" "}
                  <a
                    href="mailto:support@igrow.com"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Contact support
                  </a>
                </p>
              )}
            </div>
          </motion.main>
        ) : (
          <motion.main
            key="admin-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <AdminDashboard />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Admin Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default function CertificateFetcher() {
  return (
    <CertificateProvider>
      <CertificateFetcherContent />
    </CertificateProvider>
  );
}
