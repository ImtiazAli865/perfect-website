import Image from "next/image";
import {
  getCategoryFeatures,
  getCategoryFilenames,
  getCategorySlugs,
  getCategoryTitle,
  getLogoFilename,
} from "@/lib/gallery";

async function loadImage(slug: string, filename: string) {
  const mod = await import(`../images/${slug}/${filename}`);
  return mod.default;
}

export default async function Home() {
  const logoFilename = getLogoFilename();
  const logo = logoFilename ? await loadImage("logo", logoFilename) : null;

  const categories = await Promise.all(
    getCategorySlugs().map(async (slug) => {
      const filenames = getCategoryFilenames(slug);
      const images = await Promise.all(
        filenames.map(async (filename) => ({
          filename,
          src: await loadImage(slug, filename),
        }))
      );
      return {
        slug,
        title: getCategoryTitle(slug),
        features: getCategoryFeatures(slug),
        images,
      };
    })
  );

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-stone-50/90 backdrop-blur">
        <div className="flex items-center gap-3 px-6 py-4 sm:px-10">
          {logo && (
            <Image
              src={logo}
              alt="The Perfect logo"
              className="h-10 w-10 rounded-full object-cover"
              priority
            />
          )}
          <span className="text-xl font-semibold tracking-tight">
            The Perfect
          </span>
        </div>
        <nav className="flex gap-5 overflow-x-auto border-t border-stone-200 px-6 py-2.5 text-sm text-stone-600 sm:px-10">
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`#${category.slug}`}
              className="whitespace-nowrap transition-colors hover:text-stone-950"
            >
              {category.title}
            </a>
          ))}
          <a
            href="#contact"
            className="whitespace-nowrap transition-colors hover:text-stone-950"
          >
            Contact
          </a>
        </nav>
      </header>

      <section className="border-b border-stone-200 px-6 py-16 text-center sm:px-10 sm:py-24">
        <h1 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          The Perfect
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
          Quality home textile products — pillows, wash cloths, towels, bags
          and more.
        </p>
      </section>

      <main className="flex-1 px-6 py-12 sm:px-10">
        {categories.map((category) => (
          <section
            key={category.slug}
            id={category.slug}
            className="mb-16 scroll-mt-28 last:mb-0"
          >
            <h2 className="mb-3 text-2xl font-semibold tracking-tight">
              {category.title}
            </h2>
            {category.features.length > 0 && (
              <ul className="mb-6 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-stone-600">
                {category.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-stone-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
              {category.images.map((image) => (
                <div
                  key={image.filename}
                  className="mb-4 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 break-inside-avoid"
                >
                  <Image
                    src={image.src}
                    alt={`${category.title} — The Perfect`}
                    className="h-auto w-full"
                    placeholder="blur"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      <section
        id="contact"
        className="scroll-mt-24 border-t border-stone-200 bg-white px-6 py-16 sm:px-10"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight">
            Get in Touch
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-stone-600">
            Interested in our products or want to place a bulk order? Reach
            out to us.
          </p>
          <div className="mx-auto mt-8 grid max-w-xl gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-stone-50 p-5 ring-1 ring-stone-200">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                Email
              </p>
              <a
                href="mailto:imtiazkind143@gmail.com"
                className="mt-1 block text-sm font-medium text-stone-900 hover:text-stone-600"
              >
                imtiazkind143@gmail.com
              </a>
            </div>
            <div className="rounded-xl bg-stone-50 p-5 ring-1 ring-stone-200">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                Phone
              </p>
              <a
                href="tel:+10000000000"
                className="mt-1 block text-sm font-medium text-stone-900 hover:text-stone-600"
              >
                +1 (000) 000-0000
              </a>
            </div>
            <div className="rounded-xl bg-stone-50 p-5 ring-1 ring-stone-200">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                Address
              </p>
              <p className="mt-1 text-sm font-medium text-stone-900">
                Your Business Address
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 px-6 py-8 text-center text-sm text-stone-500 sm:px-10">
        © {new Date().getFullYear()} The Perfect. All rights reserved.
      </footer>
    </div>
  );
}
