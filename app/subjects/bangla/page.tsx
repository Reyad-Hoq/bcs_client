import { DynamicBreadcrumb } from "@/components/shared/breadCrump";
import React from "react";

const items = [
  { label: "Home", href: "/" },
  { label: "Subjects", href: "/subjects" },
  { label: "Bangla", href: "/subjects/bangla" },
];

const page = () => {
  return (
    <div>
      <DynamicBreadcrumb items={items} />
      Bangla and Literature
    </div>
  );
};

export default page;
