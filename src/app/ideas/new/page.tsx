import React from 'react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import CreateIdeaFormClient from './CreateIdeaFormClient';

export default async function NewIdeaPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect('/login?callbackUrl=/ideas/new');
  }

  return <CreateIdeaFormClient />;
}
