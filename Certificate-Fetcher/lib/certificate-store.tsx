"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export interface Certificate {
  id: string;
  name: string;
  driveLink: string;
}

interface CertificateContextType {
  certificates: Certificate[];
  addCertificate: (name: string, driveLink: string) => void;
  deleteCertificate: (id: string) => void;
}

const CertificateContext = createContext<CertificateContextType | undefined>(
  undefined
);

const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: "1",
    name: "Arul Selvan",
    driveLink: "https://drive.google.com/file/d/example1/view",
  },
  {
    id: "2",
    name: "Madhan Sankar",
    driveLink: "https://drive.google.com/file/d/example2/view",
  },
  {
    id: "3",
    name: "Dr. Saranya",
    driveLink: "https://drive.google.com/file/d/example3/view",
  },
  {
    id: "4",
    name: "Priya Krishnan",
    driveLink: "https://drive.google.com/file/d/example4/view",
  },
  {
    id: "5",
    name: "Rajesh Kumar",
    driveLink: "https://drive.google.com/file/d/example5/view",
  },
];

export function CertificateProvider({ children }: { children: ReactNode }) {
  const [certificates, setCertificates] =
    useState<Certificate[]>(INITIAL_CERTIFICATES);

  const addCertificate = (name: string, driveLink: string) => {
    const newCertificate: Certificate = {
      id: Date.now().toString(),
      name,
      driveLink,
    };
    setCertificates((prev) => [...prev, newCertificate]);
  };

  const deleteCertificate = (id: string) => {
    setCertificates((prev) => prev.filter((cert) => cert.id !== id));
  };

  return (
    <CertificateContext.Provider
      value={{ certificates, addCertificate, deleteCertificate }}
    >
      {children}
    </CertificateContext.Provider>
  );
}

export function useCertificates() {
  const context = useContext(CertificateContext);
  if (context === undefined) {
    throw new Error(
      "useCertificates must be used within a CertificateProvider"
    );
  }
  return context;
}
