import { Prisma } from "@prisma/client";
import { CollegeQueryInput } from "../validations/college";

export function buildCollegeWhereClause(
  query: CollegeQueryInput
): Prisma.CollegeWhereInput {
  const where: Prisma.CollegeWhereInput = {};

  if (query.search) {
    where.OR = [
      {
        name: {
          contains: query.search,
          mode: "insensitive",
        },
      },
      {
        city: {
          contains: query.search,
          mode: "insensitive",
        },
      },
    ];
  }

  if (query.state) {
    where.state = {
      equals: query.state,
      mode: "insensitive",
    };
  }

  if (query.type) {
    where.type = query.type;
  }

  if (
    query.minFee !== undefined ||
    query.maxFee !== undefined
  ) {
    where.totalFee = {};

    if (query.minFee !== undefined) {
      where.totalFee.gte = query.minFee;
    }

    if (query.maxFee !== undefined) {
      where.totalFee.lte = query.maxFee;
    }
  }

  if (query.minRating !== undefined) {
    where.rating = {
      gte: query.minRating,
    };
  }

  return where;
}

export function buildCollegeOrderBy(
  sortBy?: string
): Prisma.CollegeOrderByWithRelationInput {
  switch (sortBy) {
    case "rating":
      return { rating: "desc" };

    case "fees_asc":
      return { totalFee: "asc" };

    case "fees_desc":
      return { totalFee: "desc" };

    case "name":
      return { name: "asc" };

    default:
      return { rating: "desc" };
  }
}