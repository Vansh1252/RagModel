import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chunkText } from '../src/modules/ingestion/chunkers/text.chunker';
import { chunkCode } from '../src/modules/ingestion/chunkers/code.chunker';
import type { RetrievedChunk } from '../src/shared/types';

// The services read config on import. These values are never used to connect.
Object.assign(process.env, {
  DATABASE_URL: 'postgresql://unused',
  JWT_ACCESS_SECRET: 'x'.repeat(32),
  JWT_REFRESH_SECRET: 'x'.repeat(32),
  OPENAI_API_KEY: 'unused',
  PINECONE_API_KEY: 'unused',
});
const ingestion = () => import('../src/modules/ingestion/ingestion.service');
const search = () => import('../src/modules/rag/hybrid-search.service');

const chunk = (pineconeId: string, score: number, isQaPair = false) =>
  ({ pineconeId, score, content: pineconeId, metadata: { isQaPair } }) as unknown as RetrievedChunk;

test('sanitizeText removes control characters but keeps line breaks and tabs', async () => {
  const { sanitizeText } = await ingestion();
  assert.equal(sanitizeText('Refunds\n\nTake\t5\x00 days\x07.\r\nThanks'), 'Refunds\n\nTake\t5 days.\r\nThanks');
});

test('chunkText splits a long document on paragraphs', () => {
  const paragraphs = ['a', 'b', 'c'].map((c) => `${c.repeat(2400)}.`);
  const chunks = chunkText(paragraphs.join('\n\n'), 'doc.txt');
  assert.equal(chunks.length, 3);
  paragraphs.forEach((p, i) => assert.ok(chunks[i]!.content.endsWith(p)));
});

test('chunkText keeps sentences intact when one paragraph is too long', () => {
  const text = Array.from({ length: 200 }, (_, i) => `Sentence number ${i} ends here.`).join(' ');
  const chunks = chunkText(text, 'doc.txt');
  assert.ok(chunks.length > 1);
  assert.ok(chunks[0]!.content.includes('Sentence number 0 ends here. Sentence number 1 ends here.'));
});

test('chunkCode starts chunks at exported functions in .ts files', () => {
  const fn = (name: string) => `export function ${name}() {\n${'  work();\n'.repeat(350)}}`;
  const chunks = chunkCode(`${fn('first')}\n${fn('second')}`, 'a.ts', 'ts');
  assert.equal(chunks.length, 2);
  assert.ok(chunks[1]!.content.includes('\n\nexport function second'));
});

test('buildKeywordQuery uses every query, once per word, keeping names like node.js', async () => {
  const { buildKeywordQuery } = await search();
  assert.equal(buildKeywordQuery(['What is Node.js?', 'node.js "runtime"']), 'what or is or node.js or runtime');
  assert.equal(buildKeywordQuery(['रिफंड कब?']), 'रिफंड or कब');
  assert.equal(buildKeywordQuery(['?!']), '');
});

test('mergeResults scales small keyword scores and combines both searches', async () => {
  const { mergeResults } = await search();
  const merged = mergeResults([chunk('both', 0.5), chunk('vector', 0.6)], [chunk('both', 0.06), chunk('keyword', 0.03)], 10);
  assert.deepEqual(merged.map((c) => c.pineconeId), ['both', 'vector', 'keyword']);
  assert.ok(Math.abs(merged[0]!.score - 0.6) < 1e-9); // 0.6 * 0.5 + 0.3 * 1
  assert.deepEqual(mergeResults([], [], 10), []);
});
