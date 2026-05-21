import { list } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function GET(): Promise<NextResponse> {
  try {
    const { blobs } = await list();
    return NextResponse.json({ blobs });
  } catch (error) {
    console.error('List error:', error);
    return NextResponse.json({ blobs: [] });
  }
}
