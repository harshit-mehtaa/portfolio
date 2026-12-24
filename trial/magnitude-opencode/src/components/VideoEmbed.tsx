import { youtubeId } from "@/lib/content";

export default function VideoEmbed({
  url,
  title,
}: {
  url?: string;
  title: string;
}) {
  const id = youtubeId(url);

  if (!id) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-900 text-sm text-zinc-500">
        <p className="px-6 text-center">
          Video coming soon — walkthrough footage will be embedded here (YouTube
          unlisted, 4K).
        </p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg border border-zinc-800">
      <iframe
        src={`https://www.youtube.com/embed/${id}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
