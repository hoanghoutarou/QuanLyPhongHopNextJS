import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import React from 'react';
import MeetingLayout from './overview/page';

// export default async function Dashboard() {
//   const { userId } = await auth();

//   if (!userId) {
//     return redirect('/auth/sign-in');
//   } else {
//     redirect('/dashboard/overview');
//   }
// }

export default function Dashboard() {
  return <MeetingLayout />;
}