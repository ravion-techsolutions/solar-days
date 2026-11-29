import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { products } from '../data/products';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function ProductCatalog() {
  return (
    <section id="products" className="section bg-mist">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Solar product catalog"
          title="Solar systems and components explained simply"
          copy="Browse the solar options we can discuss with you. Each item focuses on the practical use case, not technical claims or unverified specifications."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={(index % 3) * 0.06} className="h-full">
              <article className="card flex h-full flex-col overflow-hidden">
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    width="1600"
                    height="1067"
                    loading="lazy"
                    alt={product.alt}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-navy-900">{product.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{product.description}</p>
                  <p className="mt-5 text-xs font-semibold text-navy-900">Suitable for: {product.suitable}</p>
                  <ul className="mt-4 space-y-2.5">
                    {product.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-6 text-muted">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={buildWhatsAppUrl(`Hello Solar Days, I would like to enquire about ${product.title.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 self-start pt-7 text-sm font-semibold text-royal transition-colors hover:text-navy-900"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Enquire on WhatsApp
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
