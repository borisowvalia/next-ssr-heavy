import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { MarkdownView } from './MarkdownView';

export const dynamic = 'force-dynamic';

const MD_CONTENT = `
# Documentation

Welcome to our **comprehensive product documentation**. This page is server-rendered
on each request to ensure freshness.

## Features

- Server-side rendering with React Server Components
- Material UI for consistent design
- Markdown content rendered via react-markdown
- Chart visualizations powered by recharts

### Quick start

\`\`\`bash
npm install
npm run build
npm start
\`\`\`

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier |
| name | string | Display name |
| price | number | Price in cents |
| tags | string[] | Tag list |

` + '## Long content\n\n' + Array.from({ length: 50 }, (_, i) => `### Section ${i + 1}

This is paragraph **${i + 1}** of the documentation. It contains *emphasized* text,
inline \`code\`, and [links](https://example.com). The content is sufficiently long
to exercise the markdown parser and SSR renderer.

- bullet item one for section ${i + 1}
- bullet item two for section ${i + 1}
- bullet item three for section ${i + 1}

> Blockquote in section ${i + 1}. Often important for visual hierarchy.

`).join('\n');

async function loadDocs() {
  await new Promise((r) => setTimeout(r, 50));
  return MD_CONTENT;
}

export default async function DocsPage() {
  const md = await loadDocs();
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom>Docs</Typography>
      <Paper sx={{ p: 4 }} elevation={1}>
        <MarkdownView source={md} />
      </Paper>
    </Container>
  );
}
