import { useAuth } from "../context/AuthContext";
import {
  Users,
  BookOpen,
  Calendar,
  GraduationCap,
  ClipboardCheck,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user, isAdmin, isTeacher } = useAuth();

  const adminStats = [
    {
      name: "Total Classes",
      value: "24",
      icon: BookOpen,
      color: "bg-blue-500",
      href: "/admin/classes",
    },
    {
      name: "Total Teachers",
      value: "12",
      icon: Users,
      color: "bg-green-500",
      href: "/admin/users",
    },
    {
      name: "Total Students",
      value: "480",
      icon: GraduationCap,
      color: "bg-purple-500",
      href: "/admin/users",
    },
    {
      name: "Attendance Today",
      value: "94%",
      icon: ClipboardCheck,
      color: "bg-yellow-500",
      href: "/teacher/attendance",
    },
  ];

  const teacherStats = [
    {
      name: "My Classes",
      value: "5",
      icon: BookOpen,
      color: "bg-blue-500",
      href: "/teacher/classes",
    },
    {
      name: "Students",
      value: "150",
      icon: Users,
      color: "bg-green-500",
      href: "/teacher/classes",
    },
    {
      name: "Grades to Assign",
      value: "23",
      icon: GraduationCap,
      color: "bg-purple-500",
      href: "/teacher/grades",
    },
    {
      name: "Today's Schedule",
      value: "3 classes",
      icon: Calendar,
      color: "bg-yellow-500",
      href: "/teacher/classes",
    },
  ];

  const studentStats = [
    {
      name: "My Classes",
      value: "6",
      icon: BookOpen,
      color: "bg-blue-500",
      href: "/student/schedule",
    },
    {
      name: "Average Grade",
      value: "A-",
      icon: GraduationCap,
      color: "bg-green-500",
      href: "/student/grades",
    },
    {
      name: "Attendance",
      value: "98%",
      icon: ClipboardCheck,
      color: "bg-purple-500",
      href: "/student/schedule",
    },
    {
      name: "Today's Classes",
      value: "4",
      icon: Calendar,
      color: "bg-yellow-500",
      href: "/student/schedule",
    },
  ];

  const stats = isAdmin ? adminStats : isTeacher ? teacherStats : studentStats;
  const role = user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.username}!
        </h1>
        <p className="mt-2 text-gray-600">
          Here's what's happening in your {role} dashboard today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            to={stat.href}
            className="card hover:shadow-md transition-shadow"
          >
            <div className="flex items-center">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {stat.value}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
