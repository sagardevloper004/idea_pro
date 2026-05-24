'use server';

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createIdea(formData: {
  title: string;
  summary: string;
  description: string;
  tags: string;
  category: string;
}) {
  const session = await getServerSession(authOptions);
  
  if (!session || !session.user) {
    return { error: 'You must be logged in to create a Spark.' };
  }

  const { title, summary, description, tags, category } = formData;

  if (!title || !summary || !description || !category) {
    return { error: 'Please fill in all required fields.' };
  }

  try {
    const userEmail = session.user.email;
    const user = await prisma.user.findUnique({
      where: { email: userEmail! },
    });

    if (!user) {
      return { error: 'User session not found in database.' };
    }

    const newIdea = await prisma.idea.create({
      data: {
        title,
        summary,
        description,
        tags: tags.split(',').map(t => t.trim()).filter(Boolean).join(','),
        category,
        authorId: user.id,
      },
    });

    revalidatePath('/');
    return { success: true, ideaId: newIdea.id };
  } catch (error) {
    console.error('Create Idea Error:', error);
    return { error: 'Failed to create the Spark. Please try again.' };
  }
}

export async function toggleLike(ideaId: string) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return { error: 'You must be logged in to like a Spark.' };
  }

  try {
    const userEmail = session.user.email;
    const user = await prisma.user.findUnique({
      where: { email: userEmail! },
    });

    if (!user) {
      return { error: 'User session not found in database.' };
    }

    const userId = user.id;

    // Check if like exists
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_ideaId: {
          userId,
          ideaId,
        },
      },
    });

    if (existingLike) {
      // Unlike
      await prisma.like.delete({
        where: {
          userId_ideaId: {
            userId,
            ideaId,
          },
        },
      });
    } else {
      // Like
      await prisma.like.create({
        data: {
          userId,
          ideaId,
        },
      });
    }

    revalidatePath('/');
    revalidatePath(`/ideas/${ideaId}`);
    return { success: true };
  } catch (error) {
    console.error('Toggle Like Error:', error);
    return { error: 'Something went wrong.' };
  }
}

export async function addComment(ideaId: string, content: string) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return { error: 'You must be logged in to comment.' };
  }

  if (!content || content.trim() === '') {
    return { error: 'Comment content cannot be empty.' };
  }

  try {
    const userEmail = session.user.email;
    const user = await prisma.user.findUnique({
      where: { email: userEmail! },
    });

    if (!user) {
      return { error: 'User session not found in database.' };
    }

    await prisma.comment.create({
      data: {
        content: content.trim(),
        userId: user.id,
        ideaId,
      },
    });

    revalidatePath(`/ideas/${ideaId}`);
    return { success: true };
  } catch (error) {
    console.error('Add Comment Error:', error);
    return { error: 'Failed to post comment. Please try again.' };
  }
}
