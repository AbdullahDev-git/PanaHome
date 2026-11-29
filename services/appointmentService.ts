import { supabase } from './supabase';
import { Appointment } from '@/types/appointment';

export async function getAppointments(userId: string, role: 'buyer' | 'seller'): Promise<Appointment[]> {
  const column = role === 'buyer' ? 'buyer_id' : 'seller_id';
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq(column, userId);

  if (error) {
    throw error;
  }

  return data as Appointment[];
}

export async function createAppointment(appointment: Partial<Appointment>): Promise<Appointment> {
  const { data, error } = await supabase
    .from('appointments')
    .insert(appointment)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data as Appointment;
}

export async function updateAppointment(id: string, updates: Partial<Appointment>): Promise<Appointment> {
  const { data, error } = await supabase
    .from('appointments')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data as Appointment;
}

export async function cancelAppointment(id: string): Promise<void> {
  const { error } = await supabase
    .from('appointments')
    .update({ status: 'cancelled' })
    .eq('id', id);
  if (error) {
    throw error;
  }
}

export async function saveSellerAvailability(
  sellerId: string,
  availableDays: number[]
): Promise<void> {
  // Replace existing availability for this seller
  const { error: delErr } = await supabase
    .from('seller_availability')
    .delete()
    .eq('seller_id', sellerId);
  if (delErr) throw delErr;

  if (availableDays.length === 0) return;

  const rows = availableDays.map((day) => ({
    seller_id: sellerId,
    day_of_week: day,
    start_time: '09:00',
    end_time: '17:00',
    is_available: true,
  }));

  const { error: insErr } = await supabase.from('seller_availability').insert(rows);
  if (insErr) throw insErr;
}

export async function getSellerAvailability(sellerId: string): Promise<number[]> {
  const { data, error } = await supabase
    .from('seller_availability')
    .select('day_of_week')
    .eq('seller_id', sellerId)
    .eq('is_available', true);

  if (error) throw error;
  return (data ?? []).map((r: any) => r.day_of_week);
}

export async function getUpcomingAppointments(userId: string): Promise<Appointment[]> {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('buyer_id', userId)
    .gte('scheduled_at', new Date().toISOString())
    .order('scheduled_at', { ascending: true });

  if (error) {
    throw error;
  }

  return data as Appointment[];
}