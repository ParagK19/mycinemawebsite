import { useQuery } from '@tanstack/react-query';
import { Movie } from '@/types/movie';
import MovieCard from '@/components/MovieCard';
import { Loader2 } from 'lucide-react';

const fetchMovies = async (): Promise<Movie[]> => {
  const response = await fetch('https://api.sampleapis.com/movies/comedy');
  if (!response.ok) throw new Error('Failed to fetch movies');
  return response.json();
};

const Movies = () => {
  const { data: movies, isLoading, error } = useQuery({
    queryKey: ['movies'],
    queryFn: fetchMovies,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-cinema-purple" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-destructive">Failed to load movies. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12 px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Now Showing</h1>
          <p className="text-muted-foreground">Select a movie to book your tickets</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies?.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Movies;
