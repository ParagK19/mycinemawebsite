import { useBooking } from '@/contexts/BookingContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { X } from 'lucide-react';

interface BookingSidebarProps {
  showClearButton?: boolean;
}

const BookingSidebar = ({ showClearButton = false }: BookingSidebarProps) => {
  const { booking, clearSeats } = useBooking();

  const ticketPrice = 50; // AED per ticket
  const totalPrice = booking.selectedSeats.length * ticketPrice;

  if (!booking.movie) return null;

  return (
    <Card className="sticky top-20 p-6 space-y-6 bg-card border shadow-lg">
      <div>
        <h3 className="font-bold text-xl mb-2">Booking Summary</h3>
        <Separator className="my-4" />
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Movie</p>
          <p className="font-semibold">{booking.movie.title}</p>
        </div>

        {booking.date && (
          <div>
            <p className="text-sm text-muted-foreground mb-1">Date</p>
            <p className="font-semibold">{booking.date}</p>
          </div>
        )}

        {booking.showtime && (
          <div>
            <p className="text-sm text-muted-foreground mb-1">Showtime</p>
            <p className="font-semibold">{booking.showtime}</p>
          </div>
        )}

        {booking.selectedSeats.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-muted-foreground">Selected Seats</p>
              {showClearButton && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearSeats}
                  className="h-auto p-1 text-xs hover:text-destructive"
                >
                  <X className="h-3 w-3 mr-1" />
                  Clear
                </Button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {booking.selectedSeats.map((seat) => (
                <span
                  key={seat}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-cinema-purple text-white text-sm font-medium"
                >
                  {seat}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {booking.selectedSeats.length > 0 && (
        <>
          <Separator />
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tickets ({booking.selectedSeats.length})</span>
              <span className="font-medium">{ticketPrice} AED each</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-cinema-purple">{totalPrice} AED</span>
            </div>
          </div>

          <Button className="w-full bg-cinema-purple hover:bg-cinema-purple-dark text-white font-semibold py-6">
            PROCEED TO PAYMENT
          </Button>
        </>
      )}
    </Card>
  );
};

export default BookingSidebar;
