import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { siteConfig, wartaData } from "@/lib/cms";
import { ShareButtons } from "./ShareButtons";

export function generateStaticParams() {
  return wartaData.map((artikel) => ({
    slug: artikel.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artikel = wartaData.find((item) => item.slug === slug);

  if (!artikel) {
    return {
      title: "Artikel Tidak Ditemukan",
    };
  }

  return {
    title: artikel.title,
    description: artikel.excerpt,
    openGraph: {
      title: artikel.title,
      description: artikel.excerpt,
      type: "article",
      publishedTime: artikel.isoDate,
      authors: [artikel.author],
      images: [
        {
          url: artikel.image,
          width: 1200,
          height: 750,
          alt: artikel.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: artikel.title,
      description: artikel.excerpt,
      images: [artikel.image],
    },
  };
}

export default async function WartaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artikel = wartaData.find((item) => item.slug === slug);

  if (!artikel) {
    notFound();
  }

  const shareUrl = `${siteConfig.siteUrl.replace(/\/$/, "")}/warta/${artikel.slug}`;

  return (
    <div className="flex flex-col flex-1 bg-white py-10 lg:py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full">
        <nav className="mb-8">
          <Link
            href="/warta"
            className="inline-flex items-center gap-2 min-h-11 text-emerald-700 hover:text-emerald-900 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Warta &amp; Prestasi</span>
          </Link>
        </nav>

        <article>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-md">
              {artikel.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <Calendar className="w-3.5 h-3.5" />
              {artikel.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <Clock className="w-3.5 h-3.5" />
              {artikel.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-emerald-950 mb-5 leading-tight">
            {artikel.title}
          </h1>

          <div className="flex items-center gap-2 text-sm text-emerald-800 mb-6 pb-4 border-b border-emerald-100">
            <User className="w-4 h-4 text-emerald-700" />
            <span className="font-semibold">{artikel.author}</span>
          </div>

          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-emerald-100 mb-8 bg-emerald-50">
            <Image
              src={artikel.image}
              alt={artikel.title}
              fill
              preload
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 text-emerald-950/90 text-base sm:text-lg leading-relaxed">
            {artikel.content.map((paragraf, idx) => (
              <p key={idx}>{paragraf}</p>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl border border-emerald-200 bg-emerald-50">
            <h2 className="font-bold text-emerald-950 mb-3 text-base sm:text-lg">
              Bagikan Informasi Ini
            </h2>
            <ShareButtons title={artikel.title} url={shareUrl} />
          </div>
        </article>
      </div>
    </div>
  );
}
