import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { applications, gigs, user } from '@/db/schema';
import { eq, and, desc, asc } from 'drizzle-orm';

const VALID_STATUSES = ['pending', 'accepted', 'rejected', 'withdrawn'] as const;

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    // Single record fetch by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: 'Valid ID is required',
          code: 'INVALID_ID' 
        }, { status: 400 });
      }

      const record = await db.select()
        .from(applications)
        .where(eq(applications.id, parseInt(id)))
        .limit(1);

      if (record.length === 0) {
        return NextResponse.json({ 
          error: 'Application not found',
          code: 'NOT_FOUND' 
        }, { status: 404 });
      }

      return NextResponse.json(record[0], { status: 200 });
    }

    // List with pagination and filters
    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 100);
    const offset = parseInt(searchParams.get('offset') ?? '0');
    const gigId = searchParams.get('gigId');
    const freelancerId = searchParams.get('freelancerId');
    const status = searchParams.get('status');
    const sort = searchParams.get('sort') ?? 'createdAt';
    const order = searchParams.get('order') ?? 'desc';

    let query = db.select().from(applications);

    // Build filter conditions
    const conditions = [];

    if (gigId) {
      if (isNaN(parseInt(gigId))) {
        return NextResponse.json({ 
          error: 'Valid gigId is required',
          code: 'INVALID_GIG_ID' 
        }, { status: 400 });
      }
      conditions.push(eq(applications.gigId, parseInt(gigId)));
    }

    if (freelancerId) {
      conditions.push(eq(applications.freelancerId, freelancerId));
    }

    if (status) {
      if (!VALID_STATUSES.includes(status as any)) {
        return NextResponse.json({ 
          error: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`,
          code: 'INVALID_STATUS' 
        }, { status: 400 });
      }
      conditions.push(eq(applications.status, status));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // Apply sorting
    const orderFn = order === 'asc' ? asc : desc;
    if (sort === 'createdAt') {
      query = query.orderBy(orderFn(applications.createdAt));
    } else if (sort === 'updatedAt') {
      query = query.orderBy(orderFn(applications.updatedAt));
    } else if (sort === 'proposedRate') {
      query = query.orderBy(orderFn(applications.proposedRate));
    }

    const results = await query.limit(limit).offset(offset);

    return NextResponse.json(results, { status: 200 });

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { gigId, freelancerId, coverLetter, proposedRate } = body;

    // Security check: reject if userId-like fields provided
    if ('userId' in body || 'user_id' in body) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    // Validate required fields
    if (!gigId) {
      return NextResponse.json({ 
        error: 'gigId is required',
        code: 'MISSING_GIG_ID' 
      }, { status: 400 });
    }

    if (!freelancerId) {
      return NextResponse.json({ 
        error: 'freelancerId is required',
        code: 'MISSING_FREELANCER_ID' 
      }, { status: 400 });
    }

    if (!coverLetter || typeof coverLetter !== 'string' || coverLetter.trim() === '') {
      return NextResponse.json({ 
        error: 'coverLetter is required and must be a non-empty string',
        code: 'MISSING_COVER_LETTER' 
      }, { status: 400 });
    }

    if (proposedRate === undefined || proposedRate === null) {
      return NextResponse.json({ 
        error: 'proposedRate is required',
        code: 'MISSING_PROPOSED_RATE' 
      }, { status: 400 });
    }

    // Validate proposedRate
    const rate = parseFloat(proposedRate);
    if (isNaN(rate) || rate <= 0) {
      return NextResponse.json({ 
        error: 'proposedRate must be a positive number greater than 0',
        code: 'INVALID_PROPOSED_RATE' 
      }, { status: 400 });
    }

    // Validate gigId is valid integer
    if (isNaN(parseInt(gigId))) {
      return NextResponse.json({ 
        error: 'gigId must be a valid integer',
        code: 'INVALID_GIG_ID' 
      }, { status: 400 });
    }

    // Validate gig exists
    const gigExists = await db.select()
      .from(gigs)
      .where(eq(gigs.id, parseInt(gigId)))
      .limit(1);

    if (gigExists.length === 0) {
      return NextResponse.json({ 
        error: 'Gig not found',
        code: 'GIG_NOT_FOUND' 
      }, { status: 400 });
    }

    // Validate freelancer exists
    const freelancerExists = await db.select()
      .from(user)
      .where(eq(user.id, freelancerId))
      .limit(1);

    if (freelancerExists.length === 0) {
      return NextResponse.json({ 
        error: 'Freelancer not found',
        code: 'FREELANCER_NOT_FOUND' 
      }, { status: 400 });
    }

    // Create application
    const now = new Date().toISOString();
    const newApplication = await db.insert(applications)
      .values({
        gigId: parseInt(gigId),
        freelancerId: freelancerId.trim(),
        coverLetter: coverLetter.trim(),
        proposedRate: rate,
        status: 'pending',
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    return NextResponse.json(newApplication[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: 'Valid ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    const body = await request.json();

    // Security check: reject if userId-like fields provided
    if ('userId' in body || 'user_id' in body || 'freelancerId' in body || 'freelancer_id' in body) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    // Check if record exists
    const existing = await db.select()
      .from(applications)
      .where(eq(applications.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ 
        error: 'Application not found',
        code: 'NOT_FOUND' 
      }, { status: 404 });
    }

    // Build update object with only allowed fields
    const updates: any = {
      updatedAt: new Date().toISOString(),
    };

    if (body.coverLetter !== undefined) {
      if (typeof body.coverLetter !== 'string' || body.coverLetter.trim() === '') {
        return NextResponse.json({ 
          error: 'coverLetter must be a non-empty string',
          code: 'INVALID_COVER_LETTER' 
        }, { status: 400 });
      }
      updates.coverLetter = body.coverLetter.trim();
    }

    if (body.proposedRate !== undefined) {
      const rate = parseFloat(body.proposedRate);
      if (isNaN(rate) || rate <= 0) {
        return NextResponse.json({ 
          error: 'proposedRate must be a positive number greater than 0',
          code: 'INVALID_PROPOSED_RATE' 
        }, { status: 400 });
      }
      updates.proposedRate = rate;
    }

    if (body.status !== undefined) {
      if (!VALID_STATUSES.includes(body.status as any)) {
        return NextResponse.json({ 
          error: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`,
          code: 'INVALID_STATUS' 
        }, { status: 400 });
      }
      updates.status = body.status;
    }

    const updated = await db.update(applications)
      .set(updates)
      .where(eq(applications.id, parseInt(id)))
      .returning();

    return NextResponse.json(updated[0], { status: 200 });

  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: 'Valid ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    // Check if record exists
    const existing = await db.select()
      .from(applications)
      .where(eq(applications.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ 
        error: 'Application not found',
        code: 'NOT_FOUND' 
      }, { status: 404 });
    }

    const deleted = await db.delete(applications)
      .where(eq(applications.id, parseInt(id)))
      .returning();

    return NextResponse.json({ 
      message: 'Application deleted successfully',
      data: deleted[0] 
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error as Error).message 
    }, { status: 500 });
  }
}