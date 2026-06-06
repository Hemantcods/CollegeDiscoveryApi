import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { compareSchema } from "@/lib/validations/compare";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const parsed = compareSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten(),
        },
        {
          status: 400,
        },
      );
    }

    const { slugs } = parsed.data;

    const colleges = await prisma.college.findMany({
      where: {
        slug: {
          in: slugs,
        },
      },

      include: {
        courses: true,

        placements: {
          orderBy: {
            year: "desc",
          },
          take: 1,
        },
      },
    });

    const response = colleges.map((college) => ({
      id: college.id,
      name: college.name,
      slug: college.slug,

      rating: college.rating,
      totalFee: college.totalFee,

      latestPlacement:
        college.placements.length > 0 ? college.placements[0] : null,

      courses: college.courses,
    }));

    return NextResponse.json({
      colleges: response,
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
