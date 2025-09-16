import Link from "next/link";

export default function Services(props) {
  return (
    <>
      <p>We are providing these services</p>
      <Link href={"services/videoServices"}>Video editing</Link>
    </>
  );
}
