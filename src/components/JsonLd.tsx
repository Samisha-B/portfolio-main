// Renders structured data (schema.org) as JSON-LD. The < character is escaped so content can never close the script tag.
export default function JsonLd({ data }: { data: object }) {
  return <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
