export default async function ({ params }) {
  const { blog } = await params;
  return <h1>editing {blog} </h1>;
}

export const metadata = {
  title: `blog`,
};
