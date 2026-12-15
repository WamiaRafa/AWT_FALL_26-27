
import Link from "next/link";

export default function RegistrationLayout({ children }: LayoutProps<"/registration">) {
  return (
    <div>
      <nav className="flex flex-wrap gap-4 border-b p-4 font-semibold">
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/courses/CSC-2106">Course Detail</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      {children}
    </div>
  );
}
