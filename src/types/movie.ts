export interface Movie {
  id: number;
  title: string;
  posterURL: string;
  imdbId?: string;
  duration?: string;
  genre?: string[];
}

export interface BookingState {
  movie: Movie | null;
  date: string | null;
  showtime: string | null;
  selectedSeats: string[];
}

export interface SeatData {
  id: string;
  row: string;
  number: number;
  status: 'available' | 'selected' | 'occupied';
  type: 'standard' | 'premium' | 'vip';
}
