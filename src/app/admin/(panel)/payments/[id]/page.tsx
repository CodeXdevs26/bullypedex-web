"use client";

import { useParams } from "next/navigation";

import { PaymentDetail } from "@/components/admin/registry/payments";

export default function AdminPaymentDetailPage() {
  const { id } = useParams<{ id: string }>();
  return <PaymentDetail key={id} id={id} />;
}
