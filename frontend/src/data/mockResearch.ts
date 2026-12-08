import type { AssistantReply } from '../types/research'

// DEMO DATA: the answer is a fixed template and the sources are invented samples.
// No model is called and no document is read. Replaced by the real RAG pipeline later.
export function buildMockReply(question: string): AssistantReply {
  const shown = question.length > 200 ? `${question.slice(0, 200)}...` : question

  const answer = [
    `You asked: "${shown}"`,
    'This is a demo response. NEXOVARA is not connected to a language model or to your documents yet, so nothing here is real analysis.',
    'This is the shape a grounded answer will take: a short summary of the evidence, with numbered citations that point to the exact passage in a source document [1] [2].',
    'When the sources do not support an answer, NEXOVARA will say so instead of guessing [3].',
  ].join('\n\n')

  return {
    answer,
    sources: [
      {
        id: 's1',
        title: 'Sample source A (demo)',
        location: 'Page 4',
        excerpt:
          'Placeholder passage. In the real product, this is the exact text retrieved from your document.',
      },
      {
        id: 's2',
        title: 'Sample source B (demo)',
        location: 'Page 12',
        excerpt:
          'Placeholder passage. Citations will link each claim to a real span like this one.',
      },
      {
        id: 's3',
        title: 'Sample source C (demo)',
        location: 'Page 7',
        excerpt:
          'Placeholder passage. Sources that do not support a claim will be flagged rather than cited.',
      },
    ],
  }
}