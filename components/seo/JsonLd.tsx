import { serializeJsonLd } from '@/lib/seo'

// Dados estruturados para o Google. É dado, não código: vai num <script>
// comum, não no next/script.
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
