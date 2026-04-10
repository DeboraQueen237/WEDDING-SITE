import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import InviteClient from "./InviteClient";

export default async function InvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const guest = await prisma.guest.findUnique({
    where: { qrToken: token },
  });

  if (!guest) {
    notFound();
  }

  return (
    <InviteClient
      guest={{
        id: guest.id,
        name: guest.name,
        confirmed: guest.confirmed,
        qrToken: guest.qrToken,
        tableNumber: guest.tableNumber,
      }}
    />
  );
}
