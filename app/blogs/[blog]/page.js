export default async function ({ params }) {
  const { blog } = await params;
  console.log(blog);
  return <h1>{blog}</h1>;
}

export const metadata = {
  title: "blogs",
};
