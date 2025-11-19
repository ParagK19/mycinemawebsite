import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useBooking } from '@/contexts/BookingContext';
import { Movie } from '@/types/movie';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar, Clock, Loader2, Play } from 'lucide-react';
import { format, addDays } from 'date-fns';

const fetchMovies = async (): Promise<Movie[]> => {
  const response = await fetch('https://api.sampleapis.com/movies/comedy');
  if (!response.ok) throw new Error('Failed to fetch movies');
  return response.json();
};

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { booking, setMovie, setDate, setShowtime } = useBooking();
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const { data: movies, isLoading } = useQuery({
    queryKey: ['movies'],
    queryFn: fetchMovies,
  });

  const movie = movies?.find((m) => m.id === Number(id));

  useEffect(() => {
    if (movie && !booking.movie) {
      setMovie(movie);
    }
  }, [movie, booking.movie, setMovie]);

  // Generate next 5 days
  const dates = Array.from({ length: 5 }, (_, i) => {
    const date = addDays(new Date(), i);
    return {
      full: format(date, 'EEEE, MMM dd'),
      short: format(date, 'EEE'),
      day: format(date, 'dd'),
      month: format(date, 'MMM'),
    };
  });

  // Static showtimes
  const showtimes = ['12:00 PM', '3:00 PM', '6:30 PM', '9:30 PM'];

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setDate(date);
    setSelectedTime('');
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setShowtime(time);
  };

  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      navigate(`/seats/${id}`);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-cinema-purple" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground mb-4">Movie not found</p>
        <Button onClick={() => navigate('/')}>Back to Movies</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={movie.posterURL}
            alt={movie.title}
            className="w-full h-full object-cover object-center blur-sm scale-110"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/1920x1080?text=' + encodeURIComponent(movie.title);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>
        </div>
        
        <div className="relative container h-full flex items-center px-4">
          <div className="max-w-2xl space-y-6 text-white">
            <h1 className="text-4xl md:text-6xl font-bold">{movie.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base">
              {movie.genre && movie.genre.length > 0 && (
                <span className="uppercase font-semibold">{movie.genre.slice(0, 2).join(' | ')}</span>
              )}
              {movie.duration && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{movie.duration}</span>
                </div>
              )}
            </div>

            <p className="text-gray-300 text-sm md:text-base max-w-xl">
              Synopsis: Experience an unforgettable cinematic journey with this amazing film.
            </p>

            <div className="flex gap-4">
              <Button 
                onClick={() => selectedDate && selectedTime && handleContinue()}
                disabled={!selectedDate || !selectedTime}
                className="bg-cinema-purple hover:bg-cinema-purple-dark text-white font-semibold px-8 py-6"
              >
                BOOK NOW
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                className="h-12 w-12 rounded-full border-2 border-white/20 hover:bg-white/10"
              >
                <Play className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Date & Time Selection */}
      <div className="container py-12 px-4">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Date Selection */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="h-5 w-5 text-cinema-purple" />
              <h2 className="text-2xl font-bold">Select Date</h2>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {dates.map((date) => (
                <Card
                  key={date.full}
                  onClick={() => handleDateSelect(date.full)}
                  className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                    selectedDate === date.full
                      ? 'border-cinema-purple bg-cinema-purple/10 shadow-lg'
                      : 'hover:border-cinema-purple/50'
                  }`}
                >
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">{date.short}</p>
                    <p className="text-2xl font-bold">{date.day}</p>
                    <p className="text-sm text-muted-foreground">{date.month}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          {selectedDate && (
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Clock className="h-5 w-5 text-cinema-purple" />
                <h2 className="text-2xl font-bold">Select Showtime</h2>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {showtimes.map((time) => (
                  <Button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    variant={selectedTime === time ? 'default' : 'outline'}
                    className={`h-16 text-lg font-semibold ${
                      selectedTime === time
                        ? 'bg-cinema-purple hover:bg-cinema-purple-dark text-white'
                        : 'hover:border-cinema-purple'
                    }`}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {selectedDate && selectedTime && (
            <div className="flex justify-end">
              <Button
                onClick={handleContinue}
                size="lg"
                className="bg-cinema-purple hover:bg-cinema-purple-dark text-white font-semibold px-12"
              >
                Continue to Seat Selection
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
