export interface BookingOption {
  id: string;
  name: string;
}

export interface BookingFormPayload {
  serviceId: string;
  specialistId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  comment: string;
}