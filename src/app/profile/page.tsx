import React from 'react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import ProfileClient from './ProfileClient';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect('/login?callbackUrl=/profile');
  }

  // Retrieve user database entry
  const user = await prisma.user.findUnique({
    where: { email: session.user.email! },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    }
  });

  if (!user) {
    redirect('/login');
  }

  const userId = user.id;

  // Retrieve statistics
  const sparksSharedCount = await prisma.idea.count({
    where: { authorId: userId },
  });

  const commentsWrittenCount = await prisma.comment.count({
    where: { userId },
  });

  // Calculate sum of likes on user's ideas
  const userIdeasSelect = await prisma.idea.findMany({
    where: { authorId: userId },
    select: {
      _count: {
        select: { likes: true }
      }
    }
  });
  const likesReceivedCount = userIdeasSelect.reduce(
    (acc, cur) => acc + cur._count.likes,
    0
  );

  // Retrieve my ideas
  const myIdeas = await prisma.idea.findMany({
    where: { authorId: userId },
    include: {
      author: { select: { name: true } },
      likes: true,
      comments: { select: { id: true } }
    },
    orderBy: { createdAt: 'desc' }
  });

  // Retrieve liked ideas
  const likedIdeas = await prisma.idea.findMany({
    where: {
      likes: {
        some: { userId }
      }
    },
    include: {
      author: { select: { name: true } },
      likes: true,
      comments: { select: { id: true } }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <ProfileClient
      user={user}
      myIdeas={myIdeas}
      likedIdeas={likedIdeas}
      stats={{
        sparksShared: sparksSharedCount,
        likesReceived: likesReceivedCount,
        commentsWritten: commentsWrittenCount,
      }}
    />
  );
}
