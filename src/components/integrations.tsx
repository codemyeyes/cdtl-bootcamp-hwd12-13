import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CourseResponse } from "@/types/course";

async function fetchCourses(): Promise<CourseResponse> {
  const response = await fetch("https://api.codingthailand.com/api/course");
  if (!response.ok) {
    throw new Error("เกิดข้อผิดพลาด ไม่สามารถดึงข้อมูลคอร์สได้");
  }
  const json: unknown = await response.json(); // Array
  return json as CourseResponse; // แปลงเป็น Course[] โดยตรงไม่ได้เพราะไม่มี type definition ของ Course ในที่นี้
}

export default async function Integrations() {
  const courses = await fetchCourses();

  return (
    <div className="mx-auto flex max-w-7xl flex-col px-6 py-12 sm:py-14">
      <h2 className="text-center font-medium text-4xl tracking-[-0.04em] sm:text-[2.75rem]">
        Courses List
      </h2>
      <p className="mt-3 text-pretty text-center text-muted-foreground text-xl -tracking-[0.01em] sm:text-2xl">
        Explore our wide range of courses to enhance your skills and knowledge.
      </p>
      <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
        {courses.data.map((course) => (
          <div
            className="flex items-center gap-4 rounded-lg border border-border/85 bg-card pe-4 shadow-xs/2"
            key={course.id}
          >
            <div className="border-e border-dashed p-4">
              <img
                alt={course.title}
                className="size-8 rounded"
                src={course.picture}
              />
            </div>
            <h3 className="font-medium text-lg">{course.title}</h3>

            <Badge className="ms-auto h-7 min-w-26 rounded-lg bg-emerald-600/10 px-3 text-emerald-600 text-sm">
              {course.view} views
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
