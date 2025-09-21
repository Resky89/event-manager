"use client";

import React from "react";
import Card from "@/components/ui/Card";
import UserForm from "@/components/users/UserForm";

export default function CreateUserPage() {
  // In a real app, this would handle form submission with API calls
  const handleSubmit = (data: any) => {
    console.log("Form submitted:", data);
    // Would redirect to users page after successful creation
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Add New User</h1>

      <Card>
        <UserForm onSubmit={handleSubmit} />
      </Card>
    </div>
  );
}
