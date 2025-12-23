import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Play, Award } from "lucide-react";
import { Link } from "react-router-dom";

const MyCourses = () => {
  // Mock enrolled courses (in a real app, this would come from a database)
  const enrolledCourses: any[] = [];

  return (
    <>
      <Helmet>
        <title>My Learning | EduLearn</title>
        <meta name="description" content="Track your learning progress and continue your courses." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">My Learning</h1>
            <p className="mt-2 text-muted-foreground">
              Track your progress and continue learning
            </p>
          </div>

          {enrolledCourses.length === 0 ? (
            <div className="animate-fade-in py-20 text-center">
              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                <BookOpen className="h-12 w-12 text-primary" />
              </div>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                No Courses Yet
              </h2>
              <p className="mx-auto mb-8 max-w-md text-muted-foreground">
                Start your learning journey today. Explore our catalog of
                courses taught by industry experts.
              </p>
              <Link to="/">
                <Button variant="hero">Browse Courses</Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {enrolledCourses.map((course, index) => (
                <div
                  key={course.id}
                  className="animate-fade-in overflow-hidden rounded-2xl border border-border bg-card shadow-md"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative aspect-video">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                    <button className="absolute inset-0 flex items-center justify-center bg-foreground/20 opacity-0 transition-opacity hover:opacity-100">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Play className="h-8 w-8" />
                      </div>
                    </button>
                  </div>
                  <div className="p-5">
                    <h3 className="mb-2 font-semibold text-foreground line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="mb-4 text-sm text-muted-foreground">
                      {course.instructor}
                    </p>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-foreground">
                        {course.progress}%
                      </span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                    {course.progress === 100 && (
                      <div className="mt-4 flex items-center gap-2 text-sm text-success">
                        <Award className="h-4 w-4" />
                        <span>Completed - Certificate Available</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="border-t border-border bg-card py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 EduLearn. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default MyCourses;
