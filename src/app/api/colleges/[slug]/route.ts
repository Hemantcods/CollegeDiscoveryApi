import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface RouteParams {
  params: Promise<{
    slug: string;
  }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;

    const college = await prisma.college.findUnique({
      where: {
        slug,
      },

      include: {
        courses: true,

        placements: {
          orderBy: {
            year: "desc",
          },
        },

        reviews: {
          orderBy: {
            createdAt: "desc",
          },
        },

        examCutoffs: {
          orderBy: {
            year: "desc",
          },
        },
      },
    });

    if (!college) {
      return NextResponse.json(
        {
          success: false,
          message: "College not found",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(college);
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


