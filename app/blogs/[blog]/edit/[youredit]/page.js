export default async function ({ params }) {
  const paramsobj = await params;
  const { blog, youredit } = paramsobj;

  console.log(blog);
  return (
    <h1>
      {blog} editing {youredit}
    </h1>
  );
}

export const metadata = {
  title: "heavy",
};
