import "dotenv/config";
import { Prisma, PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

const baseColleges = [
  { name: "IIT Bombay", city: "Mumbai", state: "Maharashtra", type: "Public", rating: 4.9, totalFee: 850000, established: 1958, exam: "JEE Advanced", minRank: 1, maxRank: 60, avgPkg: 22, highPkg: 150 },
  { name: "IIT Delhi", city: "New Delhi", state: "Delhi", type: "Public", rating: 4.8, totalFee: 820000, established: 1961, exam: "JEE Advanced", minRank: 10, maxRank: 100, avgPkg: 20, highPkg: 120 },
  { name: "IIT Kanpur", city: "Kanpur", state: "Uttar Pradesh", type: "Public", rating: 4.8, totalFee: 800000, established: 1959, exam: "JEE Advanced", minRank: 100, maxRank: 250, avgPkg: 19, highPkg: 110 },
  { name: "IIT Kharagpur", city: "Kharagpur", state: "West Bengal", type: "Public", rating: 4.7, totalFee: 810000, established: 1951, exam: "JEE Advanced", minRank: 200, maxRank: 300, avgPkg: 18, highPkg: 100 },
  { name: "IIT Madras", city: "Chennai", state: "Tamil Nadu", type: "Public", rating: 4.9, totalFee: 830000, established: 1959, exam: "JEE Advanced", minRank: 50, maxRank: 150, avgPkg: 21, highPkg: 130 },
  { name: "IIT Roorkee", city: "Roorkee", state: "Uttarakhand", type: "Public", rating: 4.7, totalFee: 840000, established: 1847, exam: "JEE Advanced", minRank: 300, maxRank: 400, avgPkg: 18, highPkg: 90 },
  { name: "IIT Guwahati", city: "Guwahati", state: "Assam", type: "Public", rating: 4.6, totalFee: 800000, established: 1994, exam: "JEE Advanced", minRank: 400, maxRank: 600, avgPkg: 17, highPkg: 80 },
  { name: "IIT Hyderabad", city: "Hyderabad", state: "Telangana", type: "Public", rating: 4.6, totalFee: 850000, established: 2008, exam: "JEE Advanced", minRank: 500, maxRank: 700, avgPkg: 19, highPkg: 85 },
  { name: "IIT BHU", city: "Varanasi", state: "Uttar Pradesh", type: "Public", rating: 4.5, totalFee: 810000, established: 1919, exam: "JEE Advanced", minRank: 600, maxRank: 800, avgPkg: 16, highPkg: 75 },
  { name: "IIT Indore", city: "Indore", state: "Madhya Pradesh", type: "Public", rating: 4.4, totalFee: 820000, established: 2009, exam: "JEE Advanced", minRank: 800, maxRank: 1200, avgPkg: 15, highPkg: 60 },
  { name: "NIT Trichy", city: "Tiruchirappalli", state: "Tamil Nadu", type: "Public", rating: 4.7, totalFee: 600000, established: 1964, exam: "JEE Main", minRank: 500, maxRank: 2000, avgPkg: 15, highPkg: 65 },
  { name: "NIT Surathkal", city: "Mangalore", state: "Karnataka", type: "Public", rating: 4.6, totalFee: 610000, established: 1960, exam: "JEE Main", minRank: 1000, maxRank: 3000, avgPkg: 14, highPkg: 60 },
  { name: "NIT Warangal", city: "Warangal", state: "Telangana", type: "Public", rating: 4.6, totalFee: 620000, established: 1959, exam: "JEE Main", minRank: 1500, maxRank: 3500, avgPkg: 14, highPkg: 55 },
  { name: "NIT Rourkela", city: "Rourkela", state: "Odisha", type: "Public", rating: 4.5, totalFee: 600000, established: 1961, exam: "JEE Main", minRank: 2000, maxRank: 5000, avgPkg: 12, highPkg: 50 },
  { name: "NIT Calicut", city: "Kozhikode", state: "Kerala", type: "Public", rating: 4.4, totalFee: 610000, established: 1961, exam: "JEE Main", minRank: 2500, maxRank: 6000, avgPkg: 11, highPkg: 48 },
  { name: "MNNIT Allahabad", city: "Prayagraj", state: "Uttar Pradesh", type: "Public", rating: 4.5, totalFee: 620000, established: 1961, exam: "JEE Main", minRank: 3000, maxRank: 7000, avgPkg: 12, highPkg: 52 },
  { name: "MNIT Jaipur", city: "Jaipur", state: "Rajasthan", type: "Public", rating: 4.4, totalFee: 600000, established: 1963, exam: "JEE Main", minRank: 3500, maxRank: 8000, avgPkg: 11, highPkg: 49 },
  { name: "MANIT Bhopal", city: "Bhopal", state: "Madhya Pradesh", type: "Public", rating: 4.3, totalFee: 600000, established: 1960, exam: "JEE Main", minRank: 4000, maxRank: 10000, avgPkg: 10, highPkg: 45 },
  { name: "VNIT Nagpur", city: "Nagpur", state: "Maharashtra", type: "Public", rating: 4.3, totalFee: 610000, established: 1960, exam: "JEE Main", minRank: 4500, maxRank: 11000, avgPkg: 10, highPkg: 42 },
  { name: "SVNIT Surat", city: "Surat", state: "Gujarat", type: "Public", rating: 4.3, totalFee: 600000, established: 1961, exam: "JEE Main", minRank: 5000, maxRank: 12000, avgPkg: 9, highPkg: 40 },
  { name: "BITS Pilani", city: "Pilani", state: "Rajasthan", type: "Private", rating: 4.8, totalFee: 2200000, established: 1964, exam: "BITSAT", minRank: 1, maxRank: 500, avgPkg: 18, highPkg: 80 },
  { name: "BITS Goa", city: "Sancoale", state: "Goa", type: "Private", rating: 4.6, totalFee: 2200000, established: 2004, exam: "BITSAT", minRank: 500, maxRank: 1500, avgPkg: 15, highPkg: 65 },
  { name: "BITS Hyderabad", city: "Hyderabad", state: "Telangana", type: "Private", rating: 4.6, totalFee: 2200000, established: 2008, exam: "BITSAT", minRank: 1000, maxRank: 2000, avgPkg: 14, highPkg: 60 },
  { name: "DTU", city: "New Delhi", state: "Delhi", type: "Public", rating: 4.6, totalFee: 800000, established: 1941, exam: "JEE Main", minRank: 5000, maxRank: 10000, avgPkg: 15, highPkg: 65 },
  { name: "NSUT", city: "New Delhi", state: "Delhi", type: "Public", rating: 4.5, totalFee: 820000, established: 1983, exam: "JEE Main", minRank: 6000, maxRank: 12000, avgPkg: 14, highPkg: 60 },
  { name: "IIIT Hyderabad", city: "Hyderabad", state: "Telangana", type: "Public", rating: 4.8, totalFee: 1400000, established: 1998, exam: "JEE Main", minRank: 500, maxRank: 1500, avgPkg: 24, highPkg: 90 },
  { name: "IIIT Allahabad", city: "Prayagraj", state: "Uttar Pradesh", type: "Public", rating: 4.6, totalFee: 700000, established: 1999, exam: "JEE Main", minRank: 3000, maxRank: 6000, avgPkg: 16, highPkg: 70 },
  { name: "VIT Vellore", city: "Vellore", state: "Tamil Nadu", type: "Private", rating: 4.2, totalFee: 1800000, established: 1984, exam: "VITEEE", minRank: 1, maxRank: 20000, avgPkg: 8, highPkg: 55 },
  { name: "SRM Institute", city: "Chennai", state: "Tamil Nadu", type: "Private", rating: 4.1, totalFee: 1600000, established: 1985, exam: "SRMJEEE", minRank: 1, maxRank: 25000, avgPkg: 7, highPkg: 50 },
  { name: "Thapar Institute", city: "Patiala", state: "Punjab", type: "Private", rating: 4.3, totalFee: 1700000, established: 1956, exam: "JEE Main", minRank: 10000, maxRank: 40000, avgPkg: 9, highPkg: 45 },
  { name: "PEC Chandigarh", city: "Chandigarh", state: "Chandigarh", type: "Public", rating: 4.3, totalFee: 750000, established: 1921, exam: "JEE Main", minRank: 15000, maxRank: 35000, avgPkg: 10, highPkg: 42 }
];

const courseNames = [
  "B.Tech Computer Science",
  "B.Tech Information Technology",
  "B.Tech Electronics",
  "B.Tech Mechanical",
  "B.Tech Civil Engineering"
];

const reviewTemplates = [
  { title: "Excellent placements", body: "Excellent placements and faculty. Strong coding culture overall." },
  { title: "Great infrastructure", body: "Good campus life and infrastructure. Great opportunities for internships." },
  { title: "Strong coding culture", body: "The peer group is extremely competitive and coding culture is strong." },
  { title: "Good opportunities", body: "Great opportunities for internships and academic research projects." },
  { title: "Strict academics", body: "Academics are quite strict, but the campus life is good." }
];

const authors = ["Rahul", "Priya", "Amit", "Sneha", "Rohan", "Anjali", "Karan", "Pooja", "Vikram", "Neha"];

async function main() {
  console.log("Seeding started");

  // Clear existing records in correct order to avoid foreign key constraints
  await prisma.examCutoff.deleteMany({});
  await prisma.review.deleteMany({});
  await prisma.placement.deleteMany({});
  await prisma.course.deleteMany({});
  await prisma.college.deleteMany({});

  const collegesData: Prisma.CollegeCreateManyInput[] = [];
  const coursesData: Prisma.CourseCreateManyInput[] = [];
  const placementsData: Prisma.PlacementCreateManyInput[] = [];
  const reviewsData: Prisma.ReviewCreateManyInput[] = [];
  const examCutoffsData: Prisma.ExamCutoffCreateManyInput[] = [];

  // Map through our hardcoded realistic data
  for (let i = 0; i < baseColleges.length; i++) {
    const collegeId = `col_${i + 1}`; // Pre-generate IDs to link relational records manually
    const data = baseColleges[i];

    collegesData.push({
      id: collegeId,
      name: data.name,
      slug: data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      city: data.city,
      state: data.state,
      type: data.type,
      rating: data.rating,
      totalFee: data.totalFee,
      established: data.established,
      description: `A premier ${data.type.toLowerCase()} engineering institute located in ${data.city}, ${data.state}. Known for excellent academics and strong placement records.`,
    });

    // Generate 3 to 5 courses
    const numCourses = Math.floor(Math.random() * 3) + 3;
    for (let j = 0; j < numCourses; j++) {
      coursesData.push({
        collegeId,
        name: courseNames[j],
        duration: 4,
        fee: Math.floor(data.totalFee / 4), // Approximate annual fee
        seats: 60 + Math.floor(Math.random() * 120),
      });
    }

    // Generate exactly 1 placement record
    placementsData.push({
      collegeId,
      year: new Date().getFullYear() - 1,
      avgPackage: data.avgPkg,
      highestPackage: data.highPkg,
      placementRate: 80 + Math.floor(Math.random() * 20),
      topRecruiters: JSON.stringify(["Microsoft", "Google", "Amazon", "TCS", "Infosys"]),
    });

    // Generate exactly 5 reviews
    for (let k = 0; k < 5; k++) {
      reviewsData.push({
        collegeId,
        rating: Math.max(1, Math.min(5, data.rating - 0.5 + Math.random())), // Rating roughly matches college rating
        title: reviewTemplates[k].title,
        body: reviewTemplates[k].body,
        author: authors[Math.floor(Math.random() * authors.length)],
      });
    }

    // Generate Exam Cutoffs (Predictor rules)
    examCutoffsData.push({
      collegeId,
      examName: data.exam,
      category: "General",
      minRank: data.minRank,
      maxRank: data.maxRank,
      year: new Date().getFullYear(),
    });
  }

  // Execute batch inserts for performance
  await prisma.college.createMany({ data: collegesData });
  console.log("Colleges created");

  await prisma.course.createMany({ data: coursesData });
  console.log("Courses created");

  await prisma.placement.createMany({ data: placementsData });
  console.log("Placements created");

  await prisma.review.createMany({ data: reviewsData });
  console.log("Reviews created");

  await prisma.examCutoff.createMany({ data: examCutoffsData });
  console.log("Predictor rules created");

  console.log("Seeding completed");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });