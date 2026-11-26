import { getSongById, renderSongMarkdown } from "@/lib/data";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const songId = Number(id);
  if (!Number.isInteger(songId)) return new Response("Not found", { status: 404 });

  const song = getSongById(songId);
  if (!song) return new Response("Not found", { status: 404 });

  const filename = song.title
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return new Response(renderSongMarkdown(song), {
    headers: {
      "Content-Disposition": `attachment; filename="${filename || `song-${songId}`}.md"`,
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
