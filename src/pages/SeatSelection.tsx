import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBooking } from '@/contexts/BookingContext';
import { SeatData } from '@/types/movie';
import BookingSidebar from '@/components/BookingSidebar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';

const generateSeats = (): SeatData[] => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;
  const seats: SeatData[] = [];

  // Randomly occupy some seats
  const occupiedSeats = new Set([
    'A5', 'A6', 'B3', 'B8', 'C7', 'D4', 'D9', 'E5', 'E6', 'F10'
  ]);

  rows.forEach((row, rowIndex) => {
    for (let i = 1; i <= seatsPerRow; i++) {
      const seatId = `${row}${i}`;
      const type = rowIndex >= 5 ? 'premium' : 'standard';
      
      seats.push({
        id: seatId,
        row,
        number: i,
        status: occupiedSeats.has(seatId) ? 'occupied' : 'available',
        type,
      });
    }
  });

  return seats;
};

const SeatSelection = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { booking, toggleSeat } = useBooking();
  const [seats, setSeats] = useState<SeatData[]>([]);

  useEffect(() => {
    setSeats(generateSeats());
  }, []);

  useEffect(() => {
    if (!booking.movie || !booking.date || !booking.showtime) {
      navigate(`/movie/${id}`);
    }
  }, [booking, id, navigate]);

  const handleSeatClick = (seat: SeatData) => {
    if (seat.status === 'occupied') return;

    const newSeats = seats.map((s) => {
      if (s.id === seat.id) {
        const isSelected = s.status === 'selected';
        toggleSeat(seat.id);
        return { ...s, status: isSelected ? 'available' : 'selected' } as SeatData;
      }
      return s;
    });

    setSeats(newSeats);
  };

  const getSeatColor = (seat: SeatData) => {
    if (seat.status === 'occupied') return 'bg-muted cursor-not-allowed';
    if (seat.status === 'selected') return 'bg-cinema-purple text-white';
    if (seat.type === 'premium') return 'bg-cinema-accent/20 hover:bg-cinema-accent/40 border-cinema-accent';
    return 'bg-background hover:bg-cinema-purple/20 border-border';
  };

  const rows = Array.from(new Set(seats.map((s) => s.row)));

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 px-4">
        <Button
          variant="ghost"
          onClick={() => navigate(`/movie/${id}`)}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Movie Details
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Map */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Select Your Seats</h1>
                <p className="text-muted-foreground">Choose the best seats for your movie experience</p>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded border-2 border-border bg-background"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-cinema-purple"></div>
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-muted"></div>
                  <span>Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded border-2 border-cinema-accent bg-cinema-accent/20"></div>
                  <span>Premium</span>
                </div>
              </div>

              {/* Screen */}
              <div className="w-full py-8">
                <div className="w-full h-2 bg-gradient-to-r from-transparent via-cinema-purple to-transparent rounded-full mb-2"></div>
                <p className="text-center text-sm text-muted-foreground">SCREEN</p>
              </div>

              {/* Seats Grid */}
              <div className="space-y-3 max-w-4xl mx-auto">
                {rows.map((row) => (
                  <div key={row} className="flex items-center gap-2">
                    <span className="w-8 text-sm font-bold text-muted-foreground">{row}</span>
                    <div className="flex-1 grid grid-cols-12 gap-2">
                      {seats
                        .filter((s) => s.row === row)
                        .map((seat) => (
                          <button
                            key={seat.id}
                            onClick={() => handleSeatClick(seat)}
                            disabled={seat.status === 'occupied'}
                            className={cn(
                              'aspect-square rounded border-2 transition-all text-xs font-medium flex items-center justify-center',
                              getSeatColor(seat),
                              seat.status !== 'occupied' && 'hover:scale-110'
                            )}
                            title={seat.id}
                          >
                            {seat.number}
                          </button>
                        ))}
                    </div>
                    <span className="w-8 text-sm font-bold text-muted-foreground">{row}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <BookingSidebar showClearButton={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
