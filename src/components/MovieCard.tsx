import { Movie } from '@/types/movie';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '@/contexts/BookingContext';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const navigate = useNavigate();
  const { setMovie } = useBooking();

  const handleBookNow = () => {
    setMovie(movie);
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="group relative overflow-hidden rounded-lg bg-card border shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="aspect-[2/3] overflow-hidden">
        <img
          src={movie.posterURL}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/300x450?text=' + encodeURIComponent(movie.title);
          }}
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-xl font-bold mb-2 line-clamp-2">{movie.title}</h3>
          {movie.genre && movie.genre.length > 0 && (
            <p className="text-sm text-gray-300 mb-4">
              {movie.genre.slice(0, 2).join(' | ')}
            </p>
          )}
          <Button 
            onClick={handleBookNow}
            className="w-full bg-cinema-purple hover:bg-cinema-purple-dark text-white font-semibold"
          >
            BOOK NOW
          </Button>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1">{movie.title}</h3>
        {movie.duration && (
          <p className="text-sm text-muted-foreground mt-1">{movie.duration}</p>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
