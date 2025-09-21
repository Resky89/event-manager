"use client";

import React from "react";
import Card from "@/components/ui/Card";
import EventForm from "@/components/events/EventForm";

export default function CreateEventPage() {
  // In a real app, this would handle form submission with API calls
  const handleSubmit = (data: any) => {
    console.log("Form submitted:", data);
    // Would redirect to events page after successful creation
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Create New Event</h1>

      <Card>
        <EventForm onSubmit={handleSubmit} />
      </Card>
    </div>
  );
}
