import { verifyClerkSession } from '@/server/clerk';
import { prisma } from '@/server/prisma';

export async function POST(request: Request) {
  const clerkId = await verifyClerkSession(request);

  if (!clerkId) {
    return new Response('Unauthorized', { status: 401 });
  }

  try {
    await prisma.user.upsert({
      where: { clerkId },
      update: {},
      create: { clerkId },
    });
  } catch (error) {
    console.error('Failed to sync user record', error);
    return Response.json({ error: 'Could not sync user.' }, { status: 503 });
  }

  return Response.json({ ok: true });
}
