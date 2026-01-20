import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full text-center py-20">
      <Link className="text-3xl underline" href={`/chat`}>
        Lets go chat!
      </Link>
    </div>
  );
}
