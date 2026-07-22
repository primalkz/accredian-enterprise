import { NextResponse } from "next/server";

/**
 * Mock content API for the "Our Track Record" section.
 * In production these figures would come from a CMS or analytics service.
 */
export async function GET() {
  return NextResponse.json({
    stats: [
      {
        value: 10000,
        suffix: "+",
        label: "Professionals trained for exceptional career success",
      },
      {
        value: 200,
        suffix: "+",
        label: "Sessions delivered with unmatched learning excellence",
      },
      {
        value: 5000,
        suffix: "+",
        label: "Active learners engaged in dynamic courses",
      },
    ],
  });
}
