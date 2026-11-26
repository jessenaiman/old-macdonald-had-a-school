import { permanentRedirect } from "next/navigation";

export default async function PreschoolLessonAliasPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/grade/pre-school/${slug}`);
}
