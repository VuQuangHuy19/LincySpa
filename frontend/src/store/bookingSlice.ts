import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BookingState {
  serviceId: string | null;
  date: string | null;
  time: string | null;
  customerInfo: {
    name: string;
    phone: string;
    email: string;
    notes: string;
  } | null;
  step: number;
}

const initialState: BookingState = {
  serviceId: null,
  date: null,
  time: null,
  customerInfo: null,
  step: 1,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setService: (state, action: PayloadAction<string>) => {
      state.serviceId = action.payload;
    },
    setDateTime: (state, action: PayloadAction<{ date: string; time: string }>) => {
      state.date = action.payload.date;
      state.time = action.payload.time;
    },
    setCustomerInfo: (state, action: PayloadAction<BookingState['customerInfo']>) => {
      state.customerInfo = action.payload;
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.step = action.payload;
    },
    resetBooking: () => initialState,
  },
});

export const { setService, setDateTime, setCustomerInfo, setStep, resetBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
