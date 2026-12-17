import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { env } from '@/config/env';

export async function POST(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const secret = searchParams.get('secret');

    // 1. Verify Secret Token
    if (!env.REVALIDATION_SECRET) {
      return NextResponse.json(
        { message: 'Revalidation is not configured on this server' },
        { status: 503 }
      );
    }

    if (!secret || secret !== env.REVALIDATION_SECRET) {
      return NextResponse.json(
        { message: 'Invalid or missing revalidation token' },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const tag = body?.tag || searchParams.get('tag');
    const path = body?.path || searchParams.get('path');

    if (tag) {
      revalidateTag(tag, 'default');
      return NextResponse.json({
        revalidated: true,
        tag,
        now: Date.now(),
      });
    }

    if (path) {
      revalidatePath(path);
      return NextResponse.json({
        revalidated: true,
        path,
        now: Date.now(),
      });
    }

    // Default revalidate shop
    revalidatePath('/products');
    revalidatePath('/');

    return NextResponse.json({
      revalidated: true,
      paths: ['/', '/products'],
      now: Date.now(),
    });
  } catch (error) {
    console.error('Error during on-demand revalidation:', error);
    return NextResponse.json(
      { message: 'Error processing revalidation' },
      { status: 500 }
    );
  }
}
