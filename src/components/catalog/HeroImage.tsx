/** Photo under the intro on category pages. Hidden on small screens so the quote form stays near the top. */
export default function HeroImage({ src, alt }: { src?: string; alt?: string }) {
  if (!src) return null
  return (
    <img
      src={src}
      alt={alt ?? ''}
      width={1200}
      height={800}
      className="mt-8 hidden aspect-[3/2] w-full max-w-2xl rounded-lg bg-paper object-cover lg:block"
    />
  )
}
