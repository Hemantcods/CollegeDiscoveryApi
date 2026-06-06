import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { predictorSchema } from "@/lib/validations/predictor";
import { calculateMatchStrength } from "@/lib/services/predictor.service";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const parsed = predictorSchema.safeParse(body);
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
    const { examName, rank, category } = parsed.data;
    const cutoffs = await prisma.examCutoff.findMany({
      where: {
        examName,
        category,
        minRank: {
          lte: rank,
        },
        maxRank: {
          gte: rank,
        },
      },
      include: {
        college: true,
      },
    });
    // Sort by college rating in descending order
    cutoffs.sort((a, b) => b.college.rating - a.college.rating);
    const topResults = cutoffs.slice(0, 10);
    return NextResponse.json({
      exam: examName,
      rank,
      category,
      recommendations: topResults.map((cutoff) => ({
        college: {
          name: cutoff.college.name,
          slug: cutoff.college.slug,
          rating: cutoff.college.rating,
        },

        cutoff: {
          minRank: cutoff.minRank,
          maxRank: cutoff.maxRank,
          year: cutoff.year,
        },

        matchStrength: calculateMatchStrength(
          rank,
          cutoff.minRank,
          cutoff.maxRank,
        ),
      })),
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
