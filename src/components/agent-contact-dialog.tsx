"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import type { Agent } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { InquiryForm } from "@/components/inquiry-form";

export function AgentContactDialog({ agent }: { agent: Agent }) {
  const [open, setOpen] = useState(false);
  const firstName = agent.name.split(" ")[0];

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="mt-5 h-11 w-full gap-2 bg-gold text-navy hover:bg-gold-light"
      >
        <MessageCircle className="h-4 w-4" />
        Contact {firstName}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Get in touch with {firstName}</DialogTitle>
          </DialogHeader>
          <InquiryForm
            defaultMessage={`Hi ${firstName}, I'd like to learn more about working with you.`}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
