"use client";

import { useParams } from "next/navigation";
import { PedigreeDetail } from "@/components/database/pedigree-detail";

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  return <PedigreeDetail id={id} />;
}
