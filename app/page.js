import Link from "next/link";

export default async function Home({ params, searchParams }) {
  console.log(await searchParams);
  console.log(await params);
  return (
    <>
      <p>My name is musab</p>
      <Link href="/about">about</Link> <Link href="/services">services</Link>{" "}
    </>
  );
}
