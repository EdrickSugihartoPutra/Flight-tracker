import { NextResponse } from 'next/server';
import type { AviationstackResponse } from '@/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const flightNumber = searchParams.get('flight_iata'); // e.g., DL2379 or just 2379

  if (!flightNumber) {
    return NextResponse.json({ error: 'Flight number is required' }, { status: 400 });
  }

  const apiKey = process.env.AVIATIONSTACK_API_KEY;

  if (!apiKey) {
    console.error('Missing Aviationstack API Key configuration.');
    return NextResponse.json({ error: 'Server API key configuration is missing' }, { status: 500 });
  }

  try {
    // Aviationstack free tier only works over HTTP, but using a server proxy resolves mixed content issues in Next
    const aviationURL = `http://api.aviationstack.com/v1/flights?access_key=${apiKey}&flight_iata=${encodeURIComponent(flightNumber)}&limit=10`;
    
    // Fallback: If the user provides just 4 numbers (like 2379), aviationstack uses 'flight_number' internally maybe, 
    // but the API docs recommend 'flight_iata' as a catchall or 'flight_number'. Let's just pass flight_iata or fallback to flight_number depending on input
    // If it's purely letters and numbers, we use flight_iata.
    
    // We'll trust flight_iata to find it, or we could also allow query parameter `flight_num`. For simplicity let's test `flight_iata` and fallback if empty.
    
    const res = await fetch(aviationURL, { cache: 'no-store' });
    
    if (!res.ok) {
      throw new Error(`Aviationstack returned status ${res.status}`);
    }

    const data: AviationstackResponse = await res.json();
    
    if (data.error) {
      return NextResponse.json({ error: data.error.message }, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error fetching flights:', error.message);
    return NextResponse.json({ error: 'Failed to fetch flight data from remote service' }, { status: 500 });
  }
}
