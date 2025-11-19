import React, { createContext, useContext, useState } from 'react';
import { BookingState, Movie } from '@/types/movie';

interface BookingContextType {
  booking: BookingState;
  setMovie: (movie: Movie) => void;
  setDate: (date: string) => void;
  setShowtime: (showtime: string) => void;
  toggleSeat: (seatId: string) => void;
  clearSeats: () => void;
  clearBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [booking, setBooking] = useState<BookingState>({
    movie: null,
    date: null,
    showtime: null,
    selectedSeats: [],
  });

  const setMovie = (movie: Movie) => {
    setBooking((prev) => ({ ...prev, movie }));
  };

  const setDate = (date: string) => {
    setBooking((prev) => ({ ...prev, date }));
  };

  const setShowtime = (showtime: string) => {
    setBooking((prev) => ({ ...prev, showtime }));
  };

  const toggleSeat = (seatId: string) => {
    setBooking((prev) => ({
      ...prev,
      selectedSeats: prev.selectedSeats.includes(seatId)
        ? prev.selectedSeats.filter((id) => id !== seatId)
        : [...prev.selectedSeats, seatId],
    }));
  };

  const clearSeats = () => {
    setBooking((prev) => ({ ...prev, selectedSeats: [] }));
  };

  const clearBooking = () => {
    setBooking({
      movie: null,
      date: null,
      showtime: null,
      selectedSeats: [],
    });
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        setMovie,
        setDate,
        setShowtime,
        toggleSeat,
        clearSeats,
        clearBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};
