import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { collegeQuerySchema } from "@/lib/validations/college";
import {
  buildCollegeOrderBy,
  buildCollegeWhereClause,
} from "@/lib/services/college.service";

export async function GET(req: NextRequest) {
  try {
    const searchParams = Object.fromEntries(req.nextUrl.searchParams.entries());

    const parsed = collegeQuerySchema.safeParse(searchParams);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const query = parsed.data;

    const page = query.page;
    const limit = query.limit;

    const skip = (page - 1) * limit;

    const where = buildCollegeWhereClause(query);

    const orderBy = buildCollegeOrderBy(query.sortBy);

    const colleges = await prisma.college.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      select: {
        id: true,
        name: true,
        slug: true,
        city: true,
        state: true,
        type: true,
        rating: true,
        totalFee: true,
        established: true,
        imageUrl: true,
      },
    });

    const total = await prisma.college.count({
      where,
    });

    return NextResponse.json({
      data: colleges,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      {
        status: 500,
      },
    );
  }
}
