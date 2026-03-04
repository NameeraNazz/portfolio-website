import Image from "next/image";

export function ImageGrid({
  images,
  caption,
}: {
  images: string[];
  caption?: string;
}) {
  return (
    <figure className="my-8">
      <div
        className={`grid gap-4 ${images.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="relative aspect-video overflow-hidden rounded-lg bg-muted"
          >
            <Image
              src={src}
              alt={caption || `Image ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        ))}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-8 rounded-lg border-l-4 border-foreground bg-card px-6 py-5">
      <p className="text-base leading-relaxed text-foreground">{children}</p>
    </div>
  );
}

export const mdxComponents = {
  ImageGrid,
  Callout,
  img: (props: React.ComponentPropsWithoutRef<"img">) => (
    <figure className="my-8">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...props}
          alt={props.alt || ""}
          className="h-full w-full object-cover"
        />
      </div>
    </figure>
  ),
  a: (props: React.ComponentPropsWithoutRef<"a">) => (
    <a
      {...props}
      className="font-medium underline underline-offset-4 transition-colors hover:text-muted-foreground"
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
    />
  ),
};
