"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Link as LinkIcon, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCertificates } from "@/lib/certificate-store";

export function AdminDashboard() {
  const { certificates, addCertificate, deleteCertificate } = useCertificates();
  const [name, setName] = useState("");
  const [driveLink, setDriveLink] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && driveLink.trim()) {
      addCertificate(name.trim(), driveLink.trim());
      setName("");
      setDriveLink("");
      setSuccessMessage(`Certificate for "${name}" added successfully!`);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="mx-auto w-full max-w-4xl px-4 py-8"
    >
      {/* Upload Section */}
      <Card className="mb-8 border-border bg-card shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-foreground">
            <Plus className="h-5 w-5 text-primary" />
            Add New Certificate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-2">
              <Label htmlFor="participant-name" className="text-foreground">
                Participant Name
              </Label>
              <Input
                id="participant-name"
                type="text"
                placeholder="Enter participant name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-border bg-background"
                required
              />
            </div>
            <div className="flex-1 space-y-2">
              <Label htmlFor="drive-link" className="text-foreground">
                Google Drive Link
              </Label>
              <Input
                id="drive-link"
                type="url"
                placeholder="https://drive.google.com/..."
                value={driveLink}
                onChange={(e) => setDriveLink(e.target.value)}
                className="border-border bg-background"
                required
              />
            </div>
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
            >
              <Plus className="mr-2 h-4 w-4" />
              Upload
            </Button>
          </form>
          {successMessage && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-sm font-medium text-success"
            >
              {successMessage}
            </motion.p>
          )}
        </CardContent>
      </Card>

      {/* Certificate Table */}
      <Card className="border-border bg-card shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-xl text-foreground">
            <span>Certificate Database</span>
            <span className="text-sm font-normal text-muted-foreground">
              {certificates.length} {certificates.length === 1 ? "entry" : "entries"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {certificates.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              <p>No certificates in the database yet.</p>
              <p className="text-sm">Add your first certificate above.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Participant
                    </th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">
                      Drive Link
                    </th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {certificates.map((cert, index) => (
                    <motion.tr
                      key={cert.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-border last:border-0"
                    >
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                            <User className="h-4 w-4 text-primary" />
                          </div>
                          <span className="font-medium text-foreground">
                            {cert.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-4">
                        <a
                          href={cert.driveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-primary hover:underline"
                        >
                          <LinkIcon className="h-3 w-3" />
                          <span className="max-w-[200px] truncate">
                            {cert.driveLink}
                          </span>
                        </a>
                      </td>
                      <td className="py-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteCertificate(cert.id)}
                          className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete certificate</span>
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
