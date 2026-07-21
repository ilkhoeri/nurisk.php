#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import PDFDocument from 'pdfkit';

/**
 * Simple Markdown to PDF Converter
 * Converts MANUAL_BOOK.md to professional PDF
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function convertMarkdownToPdf(inputFile, outputFile) {
  const content = fs.readFileSync(inputFile, 'utf-8');
  const lines = content.split('\n');

  const doc = new PDFDocument({
    size: 'A4',
    margin: 50,
    bufferPages: true
  });

  // Pipe to file
  const stream = fs.createWriteStream(outputFile);
  doc.pipe(stream);

  // Register fonts
  doc.registerFont('Helvetica', 'Helvetica');
  doc.registerFont('Helvetica-Bold', 'Helvetica-Bold');
  doc.registerFont('Helvetica-Oblique', 'Helvetica-Oblique');
  doc.registerFont('Courier', 'Courier');

  let currentPage = 1;
  let inCodeBlock = false;
  let codeBlockContent = [];

  // Add header and footer
  const addPageNumber = () => {
    const pages = doc.bufferedPageRange().count;
    for (let i = 1; i <= pages; i++) {
      doc.switchToPage(i - 1);
      doc.fontSize(9).text(
        `NURISK Manual Book - Page ${i}`,
        50,
        doc.page.height - 30,
        { align: 'center', color: '#666666' }
      );
    }
  };

  // Color scheme (matching NURISK brand)
  const colors = {
    primary: '#0F6B3C',
    accent: '#2D9B6F',
    text: '#1A1A1A',
    lightText: '#666666',
    lightBg: '#F5F5F5',
    border: '#DDDDDD'
  };

  // Title page
  doc.fontSize(28).font('Helvetica-Bold').fillColor(colors.primary)
    .text('NURISK', { align: 'center' });
  doc.fontSize(18).fillColor(colors.text)
    .text('Manual Book - Sistem Manajemen Bencana', { align: 'center' });
  doc.fontSize(12).fillColor(colors.lightText)
    .text('LPBI NU Jawa Tengah', { align: 'center' })
    .moveDown(2)
    .text('Versi 2.0 | Juli 2024', { align: 'center' })
    .text('Production Ready', { align: 'center' });

  // Add table of contents hint
  doc.moveDown(4)
    .fontSize(10).fillColor(colors.text).font('Helvetica')
    .text('Panduan lengkap penggunaan sistem NURISK untuk manajemen bencana terintegrasi.', { align: 'justify' });

  doc.addPage();

  // Process lines
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Code block handling
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        // End code block
        if (codeBlockContent.length > 0) {
          doc.fontSize(9).font('Courier').fillColor(colors.lightBg);
          
          // Draw background
          const startY = doc.y;
          doc.rect(40, startY, 475, codeBlockContent.length * 12 + 10)
            .fill(colors.lightBg)
            .stroke(colors.border);
          
          doc.fontSize(8).fillColor(colors.text);
          codeBlockContent.forEach(codeLine => {
            doc.text(codeLine, 50, doc.y, { width: 455 });
          });
        }
        inCodeBlock = false;
        codeBlockContent = [];
      } else {
        inCodeBlock = true;
        codeBlockContent = [];
      }
      i++;
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      i++;
      continue;
    }

    // H1
    if (line.startsWith('# ') && !line.startsWith('##')) {
      doc.addPage();
      doc.fontSize(20).font('Helvetica-Bold').fillColor(colors.primary)
        .text(line.replace('# ', ''));
      doc.fontSize(10).fillColor(colors.lightText)
        .text('─'.repeat(60))
        .moveDown(0.5);
      i++;
      continue;
    }

    // H2
    if (line.startsWith('## ')) {
      doc.moveDown(0.5);
      doc.fontSize(14).font('Helvetica-Bold').fillColor(colors.primary)
        .text(line.replace('## ', ''));
      doc.fontSize(10).fillColor(colors.accent)
        .text('─'.repeat(50))
        .moveDown(0.3);
      i++;
      continue;
    }

    // H3
    if (line.startsWith('### ')) {
      doc.moveDown(0.3);
      doc.fontSize(12).font('Helvetica-Bold').fillColor(colors.accent)
        .text(line.replace('### ', ''));
      doc.moveDown(0.2);
      i++;
      continue;
    }

    // H4
    if (line.startsWith('#### ')) {
      doc.fontSize(11).font('Helvetica-Bold').fillColor(colors.text)
        .text(line.replace('#### ', ''));
      i++;
      continue;
    }

    // Bold text
    if (line.startsWith('**') && line.endsWith('**')) {
      doc.fontSize(10).font('Helvetica-Bold').fillColor(colors.text)
        .text(line.replace(/\*\*/g, ''), { align: 'left' })
        .moveDown(0.3);
      i++;
      continue;
    }

    // Tables (simple handling)
    if (line.includes('|') && !line.trim().startsWith('|---')) {
      const cells = line.split('|').map(c => c.trim()).filter(c => c);
      if (cells.length > 0) {
        doc.fontSize(9).font('Helvetica').fillColor(colors.text)
          .text(cells.join(' | '), { align: 'left' });
      }
      i++;
      continue;
    }

    // Empty lines
    if (line.trim() === '') {
      doc.moveDown(0.3);
      i++;
      continue;
    }

    // Regular paragraph
    if (line.trim().length > 0 && !line.startsWith('---')) {
      doc.fontSize(10).font('Helvetica').fillColor(colors.text)
        .text(line, { align: 'justify', width: 475 })
        .moveDown(0.2);
    }

    // Check if we need new page
    if (doc.y > doc.page.height - 100) {
      doc.addPage();
    }

    i++;
  }

  // Add page numbers
  addPageNumber();

  // Finalize
  doc.end();

  return new Promise((resolve, reject) => {
    stream.on('finish', () => {
      resolve(outputFile);
    });
    stream.on('error', reject);
  });
}

// Main execution
async function main() {
  const inputFile = path.join(__dirname, '..', 'MANUAL_BOOK.md');
  const outputFile = path.join(__dirname, '..', 'MANUAL_BOOK.pdf');

  if (!fs.existsSync(inputFile)) {
    console.error(`Error: ${inputFile} not found`);
    process.exit(1);
  }

  console.log('Converting MANUAL_BOOK.md to PDF...');
  console.log(`Input: ${inputFile}`);
  console.log(`Output: ${outputFile}`);

  try {
    await convertMarkdownToPdf(inputFile, outputFile);
    const stats = fs.statSync(outputFile);
    const fileSizeInMB = stats.size / (1024 * 1024);
    console.log(`✓ PDF created successfully!`);
    console.log(`  File size: ${fileSizeInMB.toFixed(2)} MB`);
    console.log(`  Location: ${outputFile}`);
  } catch (err) {
    console.error('Error converting to PDF:', err);
    process.exit(1);
  }
}

main();
