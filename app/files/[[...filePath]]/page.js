import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { filePath } = await params;
  return {
    title: filePath,
  };
}
export default async function ({ params }) {
  const { filePath } = await params;
  console.log(filePath);
  if (filePath === "lol") {
    notFound();
  }
  return (
    <div>
      <h1>
        {" "}
        <b>/{filePath?.join("/")} </b>
      </h1>
    </div>
  );
}
