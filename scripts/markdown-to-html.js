#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function markdownToHtml(markdown) {
  let html = markdown;

  // Escape HTML
  html = html.replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Re-enable safe HTML
  html = html
    .replace(/&lt;br&gt;/g, '<br>')
    .replace(/&lt;\/br&gt;/g, '')
    .replace(/&lt;hr&gt;/g, '<hr>');

  // Code blocks
  html = html.replace(/```(.*?)```/gs, '<pre><code>$1</code></pre>');

  // Headers
  html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');

  // Bold and Italic
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
  html = html.replace(/_(.*?)_/g, '<em>$1</em>');

  // Links
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>');

  // Lists
  html = html.replace(/^\* (.*?)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

  // Paragraphs
  html = html.split('\n\n').map(para => {
    if (para.match(/^<[hpuold]/)) return para;
    if (para.trim() === '') return '';
    return `<p>${para}</p>`;
  }).join('\n\n');

  return html;
}

function generateHtml(inputFile, outputFile) {
  const markdown = fs.readFileSync(inputFile, 'utf-8');
  const htmlContent = markdownToHtml(markdown);

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NURISK Manual Book</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
        'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
      line-height: 1.6;
      color: #1a1a1a;
      background: #f5f5f5;
    }

    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 20px;
      background: white;
      box-shadow: 0 0 20px rgba(0,0,0,0.1);
    }

    header {
      background: linear-gradient(135deg, #0F6B3C 0%, #2D9B6F 100%);
      color: white;
      padding: 40px;
      margin: -40px -20px 40px -20px;
      border-radius: 8px 8px 0 0;
      text-align: center;
    }

    header h1 {
      font-size: 2.5em;
      margin-bottom: 10px;
    }

    header p {
      font-size: 1.1em;
      opacity: 0.9;
    }

    .metadata {
      font-size: 0.9em;
      opacity: 0.8;
      margin-top: 20px;
    }

    h1, h2, h3, h4, h5, h6 {
      color: #0F6B3C;
      margin-top: 30px;
      margin-bottom: 15px;
      line-height: 1.3;
    }

    h1 {
      font-size: 2em;
      border-bottom: 3px solid #2D9B6F;
      padding-bottom: 10px;
    }

    h2 {
      font-size: 1.6em;
      border-bottom: 2px solid #2D9B6F;
      padding-bottom: 8px;
    }

    h3 {
      font-size: 1.3em;
      margin-top: 20px;
    }

    p {
      margin-bottom: 15px;
      text-align: justify;
    }

    a {
      color: #0F6B3C;
      text-decoration: none;
      border-bottom: 1px solid #2D9B6F;
      transition: all 0.3s ease;
    }

    a:hover {
      background: #f0f0f0;
      padding: 2px 4px;
    }

    code {
      background: #f5f5f5;
      padding: 2px 6px;
      border-radius: 3px;
      font-family: 'Courier New', Courier, monospace;
      font-size: 0.9em;
      color: #d63384;
    }

    pre {
      background: #f5f5f5;
      border-left: 4px solid #0F6B3C;
      padding: 15px;
      margin: 20px 0;
      overflow-x: auto;
      border-radius: 4px;
    }

    pre code {
      background: none;
      padding: 0;
      color: #1a1a1a;
    }

    ul, ol {
      margin-left: 30px;
      margin-bottom: 15px;
    }

    li {
      margin-bottom: 8px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }

    table th {
      background: #0F6B3C;
      color: white;
      padding: 12px;
      text-align: left;
    }

    table td {
      border: 1px solid #ddd;
      padding: 12px;
    }

    table tr:nth-child(even) {
      background: #f9f9f9;
    }

    hr {
      border: none;
      border-top: 2px solid #2D9B6F;
      margin: 30px 0;
    }

    blockquote {
      border-left: 4px solid #2D9B6F;
      padding-left: 15px;
      margin: 20px 0;
      color: #666;
      font-style: italic;
    }

    strong {
      color: #0F6B3C;
      font-weight: 600;
    }

    em {
      font-style: italic;
    }

    .toc {
      background: #f0f8f5;
      border-left: 4px solid #0F6B3C;
      padding: 20px;
      margin: 20px 0;
      border-radius: 4px;
    }

    .toc h3 {
      margin-top: 0;
      color: #0F6B3C;
    }

    .toc ul {
      margin-left: 20px;
    }

    .toc a {
      border: none;
      text-decoration: underline;
    }

    footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
      text-align: center;
      color: #666;
      font-size: 0.9em;
    }

    @media print {
      body {
        background: white;
      }
      .container {
        box-shadow: none;
        padding: 0;
      }
      header {
        margin: 0;
        border-radius: 0;
      }
    }

    @media (max-width: 768px) {
      .container {
        padding: 20px 15px;
      }
      h1 {
        font-size: 1.5em;
      }
      h2 {
        font-size: 1.3em;
      }
      header h1 {
        font-size: 1.8em;
      }
      table {
        font-size: 0.9em;
      }
      table th, table td {
        padding: 8px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>NURISK</h1>
      <p>Sistem Manajemen Bencana LPBI NU Jawa Tengah</p>
      <div class="metadata">
        <p>Versi 2.0 | Terakhir diperbarui: Juli 2024 | Status: Production Ready</p>
      </div>
    </header>

    <main>
      ${htmlContent}
    </main>

    <footer>
      <p>NURISK Manual Book &copy; 2024 LPBI NU Jawa Tengah</p>
      <p>Untuk informasi lebih lanjut, hubungi tim teknis melalui platform NURISK</p>
    </footer>
  </div>

  <script>
    // Table of Contents Generator
    const headings = document.querySelectorAll('h1, h2, h3');
    if (headings.length > 3) {
      const toc = document.createElement('div');
      toc.className = 'toc';
      toc.innerHTML = '<h3>Daftar Isi</h3><ul></ul>';
      
      headings.forEach((heading, index) => {
        if (heading.tagName !== 'H1') {
          heading.id = 'heading-' + index;
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = '#heading-' + index;
          a.textContent = heading.textContent;
          li.appendChild(a);
          toc.querySelector('ul').appendChild(li);
        }
      });

      if (document.querySelector('h2')) {
        document.querySelector('h2').parentNode.insertBefore(toc, document.querySelector('h2'));
      }
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  </script>
</body>
</html>`;

  fs.writeFileSync(outputFile, html, 'utf-8');
  return outputFile;
}

async function main() {
  const inputFile = path.join(__dirname, '..', 'MANUAL_BOOK.md');
  const outputFile = path.join(__dirname, '..', 'MANUAL_BOOK.html');

  if (!fs.existsSync(inputFile)) {
    console.error(`Error: ${inputFile} not found`);
    process.exit(1);
  }

  console.log('Converting MANUAL_BOOK.md to HTML...');
  try {
    generateHtml(inputFile, outputFile);
    const stats = fs.statSync(outputFile);
    console.log(`✓ HTML created successfully!`);
    console.log(`  File size: ${(stats.size / 1024).toFixed(2)} KB`);
    console.log(`  Location: ${outputFile}`);
  } catch (err) {
    console.error('Error converting to HTML:', err);
    process.exit(1);
  }
}

main();
