import Image from "next/image";
import Link from "next/link";

export const Logo = () => {
  return (
    <Link
      href="/dashboard/resumes"
      className="inline-flex rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Image
        src="/logo.svg"
        alt="Resumate"
        width={120}
        height={32}
        priority
        className="h-8 w-auto dark:hidden"
      />
      <Image
        src="/logo-dark.svg"
        alt="Resumate"
        width={120}
        height={32}
        priority
        className="hidden h-8 w-auto dark:block"
      />
    </Link>
  );
};
