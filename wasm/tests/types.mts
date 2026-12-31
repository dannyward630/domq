import { Document, parse } from "domq-wasm";
import { Document as ExtractDocument, links, toMarkdownChunks } from "domq-wasm/extract";
import type { Link, Chunk } from "domq-wasm/extract";

const html = "<p>Hello</p>";
using document = new Document(new Uint8Array());
parse(html);

// @ts-expect-error The core export has no extraction methods.
document.links();

const extractDocument = new ExtractDocument(html);
const docLinks: Link[] = extractDocument.links("https://example.com/");
const allLinks: Link[] = links(html);
const docChunks: Chunk[] = extractDocument.toMarkdownChunks();
const chunks: Chunk[] = toMarkdownChunks(html, 10);
extractDocument.free();

// @ts-expect-error Chunk limits are numbers in the public types.
toMarkdownChunks(html, "10");
