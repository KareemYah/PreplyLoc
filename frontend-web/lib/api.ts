import axios from 'axios';

const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000',
});

export async function fetchTutors(params: Record<string, any> = {}) {
  const response = await client.get('/tutors', { params });
  return response.data;
}

export async function fetchTutor(id: string) {
  const response = await client.get(`/tutors/${id}`);
  return response.data;
}

export async function createBooking(payload: any) {
  const response = await client.post('/bookings', payload);
  return response.data;
}

export async function confirmPayment(payload: any) {
  const response = await client.post('/payments/confirm', payload);
  return response.data;
}

export async function fetchConversations(userId: string) {
  const response = await client.get(`/messaging/conversations/${userId}`);
  return response.data;
}
