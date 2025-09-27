"use client"
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { BookOpen } from 'lucide-react';

export function DashboardFeature() {
  const router = useRouter()
  return (
    <div className='max-w-md mx-auto flex flex-col items-center justify-center gap-6 size-full bg-black'>
      <Button
        onClick={() => router.push('/journal')}
        className="w-full h-11 text-base font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow-md transition-all duration-200"
        size="lg"
      >

        <BookOpen className="w-4 h-4 mr-2" />
        Go to Journal
      </Button>
    </div>
  )
}
