import React from 'react'
import { CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { bookCallUrl } from '@/constants/routes'

const BookCallButton = (
  props: Omit<React.ComponentProps<typeof Button>, 'asChild' | 'children'>,
) => {
  return (
    <Button asChild {...props}>
      <a href={bookCallUrl} target="_blank" rel="noopener noreferrer">
        <CalendarDays className="h-4 w-4" />
        Book a call
      </a>
    </Button>
  )
}

export default BookCallButton
