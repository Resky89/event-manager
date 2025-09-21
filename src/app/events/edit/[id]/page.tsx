"use client";

import React from "react";
import { notFound } from "next/navigation";
import Card from "@/components/ui/Card";
import EventForm from "@/components/events/EventForm";
import { events } from "@/data/events";

export default function EditEventPage({ params }: { params: { id: string } }) {
  // Find the event by ID
  const event = events.find((e) => e.id === params.id);

  // If event not found, show 404
  if (!event) {
    notFound();
  }

  // In a real app, this would handle form submission with API calls
  const handleSubmit = (data: any) => {
    console.log("Form submitted:", data);
    // Would redirect to event detail page after successful update
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Edit Event: {event.title}</h1>

      <Card>
        <EventForm
          onSubmit={handleSubmit}
          initialData={event}
          isEditing={true}
        />
      </Card>
    </div>
  );
}
