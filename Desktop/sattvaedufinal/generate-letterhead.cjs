const { Document, Packer, Paragraph, TextRun, Header, Footer, Table, TableRow, TableCell, BorderStyle, AlignmentType, WidthType, VerticalAlign, convertInchesToTwip } = require('docx');
const fs = require('fs');
const path = require('path');

async function generateLetterhead() {
    const doc = new Document({
        styles: {
            default: {
                document: {
                    run: {
                        font: "Calibri",
                        size: 24,
                    },
                },
            },
        },
        sections: [{
            properties: {
                page: {
                    margin: {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                    },
                },
            },
            children: [
                // ==================== HEADER SECTION ====================
                // Main gradient header bar
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    borders: {
                        top: { style: BorderStyle.NONE },
                        bottom: { style: BorderStyle.NONE },
                        left: { style: BorderStyle.NONE },
                        right: { style: BorderStyle.NONE },
                        insideHorizontal: { style: BorderStyle.NONE },
                        insideVertical: { style: BorderStyle.NONE },
                    },
                    rows: [
                        new TableRow({
                            height: { value: convertInchesToTwip(1.1), rule: "exact" },
                            children: [
                                // Left side - Blue with Logo and Company Name
                                new TableCell({
                                    shading: { fill: "6B9AC4" },
                                    width: { size: 55, type: WidthType.PERCENTAGE },
                                    verticalAlign: VerticalAlign.CENTER,
                                    margins: { top: 150, bottom: 150, left: 400, right: 100 },
                                    children: [
                                        new Paragraph({
                                            children: [
                                                new TextRun({
                                                    text: "Sattva",
                                                    font: "Georgia",
                                                    size: 64,
                                                    bold: true,
                                                    color: "FFFFFF",
                                                }),
                                            ],
                                        }),
                                        new Paragraph({
                                            spacing: { before: 50 },
                                            children: [
                                                new TextRun({
                                                    text: "Mental Health & Wellness Initiative",
                                                    font: "Calibri",
                                                    size: 24,
                                                    color: "FFFFFF",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                // Right side - Green with Contact Info
                                new TableCell({
                                    shading: { fill: "8FAE8B" },
                                    width: { size: 45, type: WidthType.PERCENTAGE },
                                    verticalAlign: VerticalAlign.CENTER,
                                    margins: { top: 150, bottom: 150, left: 100, right: 400 },
                                    children: [
                                        new Paragraph({
                                            alignment: AlignmentType.RIGHT,
                                            spacing: { after: 40 },
                                            children: [
                                                new TextRun({
                                                    text: "✉  contact@smha.co.in",
                                                    font: "Calibri",
                                                    size: 20,
                                                    color: "FFFFFF",
                                                }),
                                            ],
                                        }),
                                        new Paragraph({
                                            alignment: AlignmentType.RIGHT,
                                            spacing: { after: 40 },
                                            children: [
                                                new TextRun({
                                                    text: "🌐  www.smha.co.in",
                                                    font: "Calibri",
                                                    size: 20,
                                                    color: "FFFFFF",
                                                }),
                                            ],
                                        }),
                                        new Paragraph({
                                            alignment: AlignmentType.RIGHT,
                                            children: [
                                                new TextRun({
                                                    text: "📍  Bengaluru, Karnataka, India",
                                                    font: "Calibri",
                                                    size: 20,
                                                    color: "FFFFFF",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),

                // Accent gradient bar (triple color)
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    borders: {
                        top: { style: BorderStyle.NONE },
                        bottom: { style: BorderStyle.NONE },
                        left: { style: BorderStyle.NONE },
                        right: { style: BorderStyle.NONE },
                        insideHorizontal: { style: BorderStyle.NONE },
                        insideVertical: { style: BorderStyle.NONE },
                    },
                    rows: [
                        new TableRow({
                            height: { value: 120, rule: "exact" },
                            children: [
                                new TableCell({
                                    shading: { fill: "A7C4A0" },
                                    width: { size: 33, type: WidthType.PERCENTAGE },
                                    children: [new Paragraph("")],
                                }),
                                new TableCell({
                                    shading: { fill: "6B9AC4" },
                                    width: { size: 34, type: WidthType.PERCENTAGE },
                                    children: [new Paragraph("")],
                                }),
                                new TableCell({
                                    shading: { fill: "8FAE8B" },
                                    width: { size: 33, type: WidthType.PERCENTAGE },
                                    children: [new Paragraph("")],
                                }),
                            ],
                        }),
                    ],
                }),

                // ==================== CONTENT AREA ====================
                // Wrapper table for content with margins
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    borders: {
                        top: { style: BorderStyle.NONE },
                        bottom: { style: BorderStyle.NONE },
                        left: { style: BorderStyle.NONE },
                        right: { style: BorderStyle.NONE },
                    },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    margins: { top: 400, bottom: 200, left: 600, right: 600 },
                                    children: [
                                        // Date and Reference Row
                                        new Table({
                                            width: { size: 100, type: WidthType.PERCENTAGE },
                                            borders: {
                                                top: { style: BorderStyle.SINGLE, size: 6, color: "D4E5F2" },
                                                bottom: { style: BorderStyle.SINGLE, size: 6, color: "D4E5F2" },
                                                left: { style: BorderStyle.SINGLE, size: 6, color: "D4E5F2" },
                                                right: { style: BorderStyle.SINGLE, size: 6, color: "D4E5F2" },
                                                insideVertical: { style: BorderStyle.SINGLE, size: 6, color: "D4E5F2" },
                                            },
                                            rows: [
                                                new TableRow({
                                                    children: [
                                                        new TableCell({
                                                            shading: { fill: "F0F7FC" },
                                                            width: { size: 50, type: WidthType.PERCENTAGE },
                                                            margins: { top: 120, bottom: 120, left: 200, right: 200 },
                                                            children: [
                                                                new Paragraph({
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "DATE",
                                                                            font: "Calibri",
                                                                            size: 18,
                                                                            bold: true,
                                                                            color: "6B9AC4",
                                                                        }),
                                                                    ],
                                                                }),
                                                                new Paragraph({
                                                                    spacing: { before: 60 },
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "[DD/MM/YYYY]",
                                                                            font: "Calibri",
                                                                            size: 24,
                                                                            color: "334155",
                                                                        }),
                                                                    ],
                                                                }),
                                                            ],
                                                        }),
                                                        new TableCell({
                                                            shading: { fill: "F0F7FC" },
                                                            width: { size: 50, type: WidthType.PERCENTAGE },
                                                            margins: { top: 120, bottom: 120, left: 200, right: 200 },
                                                            children: [
                                                                new Paragraph({
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "REFERENCE NO.",
                                                                            font: "Calibri",
                                                                            size: 18,
                                                                            bold: true,
                                                                            color: "6B9AC4",
                                                                        }),
                                                                    ],
                                                                }),
                                                                new Paragraph({
                                                                    spacing: { before: 60 },
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "[SATTVA/2026/XXX]",
                                                                            font: "Calibri",
                                                                            size: 24,
                                                                            color: "334155",
                                                                        }),
                                                                    ],
                                                                }),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),

                                        // Spacing
                                        new Paragraph({ spacing: { before: 400 } }),

                                        // To Section
                                        new Paragraph({
                                            children: [
                                                new TextRun({ text: "To,", bold: true, size: 26, font: "Calibri" }),
                                            ],
                                        }),
                                        new Paragraph({
                                            spacing: { before: 60 },
                                            children: [
                                                new TextRun({ text: "[Recipient Name]", italics: true, color: "94A3B8", size: 26, font: "Calibri" }),
                                            ],
                                        }),
                                        new Paragraph({
                                            children: [
                                                new TextRun({ text: "[Designation]", italics: true, color: "94A3B8", size: 26, font: "Calibri" }),
                                            ],
                                        }),
                                        new Paragraph({
                                            children: [
                                                new TextRun({ text: "[Organization/Address]", italics: true, color: "94A3B8", size: 26, font: "Calibri" }),
                                            ],
                                        }),

                                        // Spacing
                                        new Paragraph({ spacing: { before: 400 } }),

                                        // Subject Box with left border accent
                                        new Table({
                                            width: { size: 100, type: WidthType.PERCENTAGE },
                                            borders: {
                                                top: { style: BorderStyle.SINGLE, size: 6, color: "D4E5F2" },
                                                bottom: { style: BorderStyle.SINGLE, size: 6, color: "D4E5F2" },
                                                left: { style: BorderStyle.SINGLE, size: 24, color: "6B9AC4" },
                                                right: { style: BorderStyle.SINGLE, size: 6, color: "D4E5F2" },
                                            },
                                            rows: [
                                                new TableRow({
                                                    children: [
                                                        new TableCell({
                                                            shading: { fill: "F0F7FC" },
                                                            margins: { top: 150, bottom: 150, left: 250, right: 200 },
                                                            children: [
                                                                new Paragraph({
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "SUBJECT",
                                                                            font: "Calibri",
                                                                            size: 18,
                                                                            bold: true,
                                                                            color: "6B9AC4",
                                                                        }),
                                                                    ],
                                                                }),
                                                                new Paragraph({
                                                                    spacing: { before: 60 },
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "[Subject of the letter]",
                                                                            font: "Calibri",
                                                                            size: 26,
                                                                            bold: true,
                                                                            color: "1E293B",
                                                                        }),
                                                                    ],
                                                                }),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),

                                        // Spacing
                                        new Paragraph({ spacing: { before: 400 } }),

                                        // Body content
                                        new Paragraph({
                                            children: [
                                                new TextRun({ text: "Dear ", size: 26, font: "Calibri" }),
                                                new TextRun({ text: "[Sir/Madam/Name]", italics: true, color: "94A3B8", size: 26, font: "Calibri" }),
                                                new TextRun({ text: ",", size: 26, font: "Calibri" }),
                                            ],
                                        }),

                                        new Paragraph({ spacing: { before: 300 } }),

                                        new Paragraph({
                                            alignment: AlignmentType.JUSTIFIED,
                                            spacing: { line: 360 },
                                            children: [
                                                new TextRun({
                                                    text: "[Your letter content goes here. This letterhead is designed for official communications from Sattva - Mental Health & Wellness Initiative. Use this template for formal correspondence, announcements, partnerships, and other official purposes.]",
                                                    italics: true,
                                                    color: "94A3B8",
                                                    size: 26,
                                                    font: "Calibri",
                                                }),
                                            ],
                                        }),

                                        new Paragraph({ spacing: { before: 300 } }),

                                        new Paragraph({
                                            alignment: AlignmentType.JUSTIFIED,
                                            spacing: { line: 360 },
                                            children: [
                                                new TextRun({
                                                    text: "[Continue with additional paragraphs as needed. The design maintains a professional appearance while reflecting Sattva's calming and supportive brand identity.]",
                                                    italics: true,
                                                    color: "94A3B8",
                                                    size: 26,
                                                    font: "Calibri",
                                                }),
                                            ],
                                        }),

                                        new Paragraph({ spacing: { before: 300 } }),

                                        new Paragraph({
                                            children: [
                                                new TextRun({ text: "Thank you for your attention to this matter.", size: 26, font: "Calibri" }),
                                            ],
                                        }),

                                        // Spacing before signature
                                        new Paragraph({ spacing: { before: 500 } }),

                                        // Yours sincerely
                                        new Paragraph({
                                            children: [
                                                new TextRun({ text: "Yours sincerely,", size: 26, font: "Calibri" }),
                                            ],
                                        }),

                                        new Paragraph({ spacing: { before: 200 } }),

                                        // Signature Card
                                        new Table({
                                            width: { size: 45, type: WidthType.PERCENTAGE },
                                            borders: {
                                                top: { style: BorderStyle.SINGLE, size: 6, color: "D8ECD8" },
                                                bottom: { style: BorderStyle.SINGLE, size: 6, color: "D8ECD8" },
                                                left: { style: BorderStyle.SINGLE, size: 6, color: "D8ECD8" },
                                                right: { style: BorderStyle.SINGLE, size: 6, color: "D8ECD8" },
                                            },
                                            rows: [
                                                new TableRow({
                                                    children: [
                                                        new TableCell({
                                                            shading: { fill: "F5FAF5" },
                                                            margins: { top: 200, bottom: 200, left: 250, right: 250 },
                                                            children: [
                                                                // Space for signature
                                                                new Paragraph({ spacing: { before: 500 } }),
                                                                // Signature line
                                                                new Table({
                                                                    width: { size: 100, type: WidthType.PERCENTAGE },
                                                                    borders: {
                                                                        top: { style: BorderStyle.NONE },
                                                                        bottom: { style: BorderStyle.SINGLE, size: 12, color: "8FAE8B" },
                                                                        left: { style: BorderStyle.NONE },
                                                                        right: { style: BorderStyle.NONE },
                                                                    },
                                                                    rows: [
                                                                        new TableRow({
                                                                            children: [
                                                                                new TableCell({
                                                                                    children: [new Paragraph("")],
                                                                                }),
                                                                            ],
                                                                        }),
                                                                    ],
                                                                }),
                                                                new Paragraph({
                                                                    spacing: { before: 120 },
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "[Name]",
                                                                            bold: true,
                                                                            size: 26,
                                                                            font: "Calibri",
                                                                            color: "1E293B",
                                                                        }),
                                                                    ],
                                                                }),
                                                                new Paragraph({
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "[Designation]",
                                                                            size: 24,
                                                                            font: "Calibri",
                                                                            color: "64748B",
                                                                        }),
                                                                    ],
                                                                }),
                                                                new Paragraph({
                                                                    spacing: { before: 60 },
                                                                    children: [
                                                                        new TextRun({
                                                                            text: "Sattva - Mental Health & Wellness",
                                                                            size: 22,
                                                                            bold: true,
                                                                            font: "Calibri",
                                                                            color: "6B9AC4",
                                                                        }),
                                                                    ],
                                                                }),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),

                // Spacer to push footer to bottom
                new Paragraph({ spacing: { before: 1200 } }),

                // ==================== FOOTER SECTION ====================
                // Bottom accent bar
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    borders: {
                        top: { style: BorderStyle.NONE },
                        bottom: { style: BorderStyle.NONE },
                        left: { style: BorderStyle.NONE },
                        right: { style: BorderStyle.NONE },
                        insideHorizontal: { style: BorderStyle.NONE },
                        insideVertical: { style: BorderStyle.NONE },
                    },
                    rows: [
                        new TableRow({
                            height: { value: 120, rule: "exact" },
                            children: [
                                new TableCell({
                                    shading: { fill: "6B9AC4" },
                                    width: { size: 33, type: WidthType.PERCENTAGE },
                                    children: [new Paragraph("")],
                                }),
                                new TableCell({
                                    shading: { fill: "8FAE8B" },
                                    width: { size: 34, type: WidthType.PERCENTAGE },
                                    children: [new Paragraph("")],
                                }),
                                new TableCell({
                                    shading: { fill: "A7C4A0" },
                                    width: { size: 33, type: WidthType.PERCENTAGE },
                                    children: [new Paragraph("")],
                                }),
                            ],
                        }),
                    ],
                }),

                // Footer content
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    borders: {
                        top: { style: BorderStyle.SINGLE, size: 6, color: "E2E8F0" },
                        bottom: { style: BorderStyle.NONE },
                        left: { style: BorderStyle.NONE },
                        right: { style: BorderStyle.NONE },
                    },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({
                                    shading: { fill: "F8FAFC" },
                                    width: { size: 100, type: WidthType.PERCENTAGE },
                                    margins: { top: 150, bottom: 150, left: 400, right: 400 },
                                    children: [
                                        new Paragraph({
                                            alignment: AlignmentType.CENTER,
                                            children: [
                                                new TextRun({
                                                    text: "A non-profit mental health initiative  |  ",
                                                    font: "Calibri",
                                                    size: 20,
                                                    color: "64748B",
                                                }),
                                                new TextRun({
                                                    text: "www.smha.co.in",
                                                    font: "Calibri",
                                                    size: 20,
                                                    bold: true,
                                                    color: "6B9AC4",
                                                }),
                                                new TextRun({
                                                    text: "  |  ",
                                                    font: "Calibri",
                                                    size: 20,
                                                    color: "64748B",
                                                }),
                                                new TextRun({
                                                    text: '"Your Mind Matters"',
                                                    font: "Calibri",
                                                    size: 20,
                                                    italics: true,
                                                    color: "8FAE8B",
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        }],
    });

    // Generate and save the document
    const buffer = await Packer.toBuffer(doc);
    const outputPath = path.join(__dirname, 'public', 'Sattva_Letterhead.docx');
    fs.writeFileSync(outputPath, buffer);
    console.log(`✅ Letterhead saved to: ${outputPath}`);
}

generateLetterhead().catch(console.error);
