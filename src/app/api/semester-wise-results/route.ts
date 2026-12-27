// app/api/semester-wise-results/route.ts
import { NextResponse } from 'next/server';
import axios, { AxiosError } from 'axios';
import { rateLimit, getClientIp } from '@/server/rate-limit';
import { getUpstreamHeaders } from '@/server/upstream';
import { bestAttempts, calcGPA, earnedCredits } from '@/lib/gpa';
import { ROLL_NUMBER_RE, normalizeRollNumber } from '@/lib/roll-number';

/**
 * Error response structure following FastAPI error format
 */
interface APIErrorResponse {
  detail: string | {
    loc: (string | number)[];
    msg: string;
    type: string;
  }[];
  statusCode: number;
}

/**
 * Interface for a subject result
 */
interface Subject {
  subjectCode: string;
  subjectName: string;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grades: string;
  credits: number;
}

/**
 * Interface for an exam result
 */
interface Exam {
  examCode: string;
  rcrv: boolean;
  subjects: Subject[];
}

/**
 * Interface for a semester result
 */
interface SemesterResult {
  semester: string;
  exams: Exam[];
  latestResults?: Subject[]; // Latest results for each subject
  semesterGPA?: number; // Calculated GPA for the semester
  totalCredits?: number; // Total credits for the semester
}

/**
 * Interface for the complete student result
 */
interface StudentResult {
  details: {
    name: string;
    rollNumber: string;
    collegeCode: string;
    fatherName: string;
  };
  results: SemesterResult[];
  overallGPA?: number; // Overall GPA across all semesters
  totalCredits?: number; // Total credits earned
}

/**
 * GET handler for semester-wise results API
 *
 * @param request - The incoming request object
 * @returns - JSON response with semester-wise results data or error details
 */
export async function GET(request: Request) {
  const rl = rateLimit(getClientIp(request), { limit: 30, windowMs: 60_000 });
  if (!rl.success) {
    return NextResponse.json(
      { detail: 'Too many requests. Please slow down.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    );
  }

  try {
    // Extract query parameters
    const { searchParams } = new URL(request.url);
    const rollNumber = normalizeRollNumber(searchParams.get('rollNumber'));

    // Validate roll number
    if (!rollNumber) {
      return NextResponse.json(
        {
          detail: [
            {
              loc: ["query", "rollNumber"],
              msg: "Roll number is required",
              type: "value_error.missing"
            }
          ]
        } as APIErrorResponse,
        { status: 422 }
      );
    }

    // Validate roll number format
    if (!ROLL_NUMBER_RE.test(rollNumber)) {
      return NextResponse.json(
        {
          detail: [
            {
              loc: ["query", "rollNumber"],
              msg: "Invalid roll number format. Expected pattern: 20J25A0501",
              type: "value_error.pattern"
            }
          ]
        } as APIErrorResponse,
        { status: 422 }
      );
    }

    // Make request to external API
    const response = await axios.get(
      `https://jntuhresults.dhethi.com/api/getAllResult?rollNumber=${rollNumber}`,
      {
        timeout: 15000, // 15 second timeout
        headers: getUpstreamHeaders(),
      }
    );

    // Check if the response is valid
    if (!response.data || typeof response.data !== 'object') {
      return NextResponse.json(
        { detail: "Invalid response from upstream API" },
        { status: 502 }
      );
    }

    // Process the data to get the latest results for each subject in each semester
    const data = response.data as StudentResult;

    // Process each semester to add the latest results for each subject
    if (data.results && Array.isArray(data.results)) {
      const allSubjects: Subject[] = [];

      data.results.forEach(semester => {
        const subjects = bestAttempts(semester.exams);
        semester.latestResults = subjects;
        semester.semesterGPA = Number(calcGPA(subjects).toFixed(2));
        semester.totalCredits = earnedCredits(subjects);
        allSubjects.push(...subjects);
      });

      data.overallGPA = Number(calcGPA(allSubjects).toFixed(2));
      data.totalCredits = earnedCredits(allSubjects);
    }

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400',
      },
    });

  } catch (error) {

    // Handle Axios errors
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;

      // Handle specific error codes
      if (axiosError.code === 'ECONNABORTED') {
        return NextResponse.json(
          { detail: "Request timed out. Please try again later." },
          { status: 504 }
        );
      }

      if (axiosError.code === 'ECONNREFUSED') {
        return NextResponse.json(
          { detail: "Unable to connect to results server. Please try again later." },
          { status: 503 }
        );
      }

      // Handle response errors
      if (axiosError.response) {
        const status = axiosError.response.status;

        if (status === 404) {
          return NextResponse.json(
            { detail: "Roll number not found" },
            { status: 404 }
          );
        }

        if (status === 429) {
          return NextResponse.json(
            { detail: "Too many requests. Please try again later." },
            { status: 429 }
          );
        }

        // Pass through other status codes
        return NextResponse.json(
          { detail: "External service error. Please try again later." },
          { status: status >= 400 && status < 600 ? status : 502 }
        );
      }
    }

    // Default error response
    return NextResponse.json(
      { detail: "Failed to fetch semester-wise results" },
      { status: 500 }
    );
  }
}