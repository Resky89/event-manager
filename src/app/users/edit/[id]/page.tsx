"use client";

import React from "react";
import { notFound } from "next/navigation";
import Card from "@/components/ui/Card";
import UserForm from "@/components/users/UserForm";
import { users } from "@/data/users";

export default function EditUserPage({ params }: { params: { id: string } }) {
  // Find the user by ID
  const user = users.find((u) => u.id === params.id);

  // If user not found, show 404
  if (!user) {
    notFound();
  }

  // In a real app, this would handle form submission with API calls
  const handleSubmit = (data: any) => {
    console.log("Form submitted:", data);
    // Would redirect to user detail page after successful update
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Edit User: {user.name}</h1>

      <Card>
        <UserForm onSubmit={handleSubmit} initialData={user} isEditing={true} />
      </Card>
    </div>
  );
}
