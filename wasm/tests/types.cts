import core = require("domq-wasm");
import extract = require("domq-wasm/extract");

const html = "<p>Hello</p>";
const document = new core.Document(html);
document.free();

const chunks: extract.Chunk[] = extract.toMarkdownChunks(html);
