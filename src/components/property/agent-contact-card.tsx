"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CalendarCheck, Phone, Star } from "lucide-react";
import type { Agent } from "@/lib/types";
import { offices } from "@/lib/data/offices";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { InquiryForm } from "@/components/inquiry-form";

export function AgentContactCard({ agent, propertyTitle }: { agent: Agent; propertyTitle: string }) {
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <div className="border-2 border-foreground bg-card p-6 shadow-brutal-sm">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
          <Image src={agent.photo} alt={agent.name} fill sizes="64px" className="object-cover" />
        </div>
        <div>
          <Link href={`/agents/${agent.slug}`} className="font-heading text-lg font-semibold text-navy hover:text-gold">
            {agent.name}
          </Link>
          <p className="text-sm text-muted-foreground">{agent.title}</p>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            {agent.rating.toFixed(1)} ({agent.reviewsCount} reviews)
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5">
        <a
          href={`tel:${offices[0].phone.replace(/[^\d+]/g, "")}`}
          className="flex items-center gap-2.5 text-sm text-foreground hover:text-gold"
        >
          <Phone className="h-4 w-4 text-gold" strokeWidth={1.75} />
          {offices[0].phone}
        </a>
      </div>

      <Button
        onClick={() => setTourOpen(true)}
        className="mt-5 h-11 w-full gap-2 bg-gold text-navy hover:bg-gold-light"
      >
        <CalendarCheck className="h-4 w-4" />
        Schedule a Tour
      </Button>

      <Dialog open={tourOpen} onOpenChange={setTourOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Schedule a tour with {agent.name.split(" ")[0]}</DialogTitle>
          </DialogHeader>
          <InquiryForm
            defaultMessage={`I'm interested in ${propertyTitle}. Could you tell me more or set up a time to see it?`}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
