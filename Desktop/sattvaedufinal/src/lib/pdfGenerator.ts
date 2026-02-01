// PDF Generator for Assessment Results
// Uses pdfmake to create branded PDF reports

import pdfMake from 'pdfmake/build/pdfmake';
// eslint-disable-next-line @typescript-eslint/no-require-imports
import pdfFonts from 'pdfmake/build/vfs_fonts';
import type { TDocumentDefinitions, Content, StyleDictionary } from 'pdfmake/interfaces';

// Register fonts - pdfFonts structure varies between versions
// @ts-expect-error - pdfMake types don't match runtime structure
pdfMake.vfs = (pdfFonts as { pdfMake?: { vfs: Record<string, string> }; default?: { pdfMake?: { vfs: Record<string, string> } } }).pdfMake?.vfs || pdfFonts;

interface DomainScore {
    domain: string;
    normalized: number;
    riskLevel: string;
    questionsSkipped?: number;
}

interface ResultData {
    userName: string;
    score: number;
    answeredQuestions: number;
    skippedQuestions: number;
    totalAssessmentsTaken: number;
    domainScores: DomainScore[];
    strengthAreas: string[];
    riskAreas: string[];
    recommendations: { title: string; description: string }[];
}

/**
 * Convert logo image to base64
 */
const getLogoBase64 = async (): Promise<string> => {
    try {
        const response = await fetch('/logo.png');
        const blob = await response.blob();
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
        });
    } catch {
        // Return a placeholder if logo fails to load
        return '';
    }
};

/**
 * Get risk level color for PDF
 */
const getRiskColor = (level: string): string => {
    switch (level) {
        case 'low': return '#22c55e';
        case 'moderate': return '#eab308';
        case 'elevated': return '#f97316';
        case 'high': return '#ef4444';
        default: return '#6b7280';
    }
};

/**
 * Generate a branded PDF report for assessment results
 */
export const generateResultPdf = async (data: ResultData): Promise<Blob> => {
    const logoBase64 = await getLogoBase64();
    const currentDate = new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const styles: StyleDictionary = {
        header: {
            fontSize: 24,
            bold: true,
            color: '#0d9488',
            margin: [0, 0, 0, 10],
        },
        subheader: {
            fontSize: 16,
            bold: true,
            color: '#1f2937',
            margin: [0, 15, 0, 8],
        },
        label: {
            fontSize: 11,
            bold: true,
            color: '#6b7280',
        },
        value: {
            fontSize: 11,
            color: '#1f2937',
        },
        scoreCircle: {
            fontSize: 48,
            bold: true,
            color: '#0d9488',
            alignment: 'center',
        },
        footer: {
            fontSize: 9,
            color: '#9ca3af',
            alignment: 'center',
            margin: [0, 20, 0, 0],
        },
        disclaimer: {
            fontSize: 8,
            color: '#9ca3af',
            italics: true,
            margin: [0, 10, 0, 0],
        },
    };

    // Build domain scores table
    const domainRows: Content[] = data.domainScores.map((d) => ({
        columns: [
            { text: d.domain, style: 'value', width: '*' },
            { text: `${Math.round(d.normalized)}%`, style: 'value', width: 50, alignment: 'center' },
            { text: d.riskLevel.toUpperCase(), style: 'value', width: 80, alignment: 'right', color: getRiskColor(d.riskLevel) },
        ],
        margin: [0, 4, 0, 4],
    }));

    // Build recommendations list
    const recItems: Content[] = data.recommendations.slice(0, 6).map((r) => ({
        text: `• ${r.title}: ${r.description}`,
        style: 'value',
        margin: [0, 2, 0, 2],
    }));

    const content: Content[] = [
        // Header with logo
        {
            columns: [
                logoBase64
                    ? { image: logoBase64, width: 60 }
                    : { text: '', width: 60 },
                {
                    stack: [
                        { text: 'Sattva Edu', style: 'header' },
                        { text: 'Mental Wellness Assessment Report', fontSize: 12, color: '#6b7280' },
                    ],
                    margin: [10, 5, 0, 0],
                },
            ],
        },
        { text: '', margin: [0, 10, 0, 10] }, // Spacer

        // User info row
        {
            columns: [
                { text: 'Name:', style: 'label', width: 100 },
                { text: data.userName || 'Anonymous', style: 'value' },
            ],
            margin: [0, 5, 0, 0],
        },
        {
            columns: [
                { text: 'Date:', style: 'label', width: 100 },
                { text: currentDate, style: 'value' },
            ],
            margin: [0, 5, 0, 0],
        },
        {
            columns: [
                { text: 'Assessments Taken:', style: 'label', width: 100 },
                { text: `${data.totalAssessmentsTaken}`, style: 'value' },
            ],
            margin: [0, 5, 0, 0],
        },

        // Overall Score
        { text: 'Overall Wellness Score', style: 'subheader' },
        {
            columns: [
                {
                    stack: [
                        { text: `${data.score}`, style: 'scoreCircle' },
                        { text: 'out of 100', fontSize: 10, color: '#6b7280', alignment: 'center' },
                    ],
                    width: 100,
                },
                {
                    stack: [
                        {
                            columns: [
                                { text: 'Questions Answered:', style: 'label', width: 130 },
                                { text: `${data.answeredQuestions}`, style: 'value' },
                            ],
                        },
                        {
                            columns: [
                                { text: 'Questions Skipped:', style: 'label', width: 130 },
                                { text: `${data.skippedQuestions}`, style: 'value' },
                            ],
                            margin: [0, 4, 0, 0],
                        },
                    ],
                    margin: [20, 10, 0, 0],
                },
            ],
        },

        // Domain Breakdown
        { text: 'Domain Breakdown', style: 'subheader' },
        ...domainRows,

        // Strength Areas
        ...(data.strengthAreas.length > 0
            ? [
                { text: 'Your Strengths', style: 'subheader' } as Content,
                { text: data.strengthAreas.join(', '), style: 'value', color: '#22c55e' } as Content,
            ]
            : []),

        // Risk Areas
        ...(data.riskAreas.length > 0
            ? [
                { text: 'Areas Needing Attention', style: 'subheader' } as Content,
                { text: data.riskAreas.join(', '), style: 'value', color: '#f97316' } as Content,
            ]
            : []),

        // Recommendations
        { text: 'Personalized Recommendations', style: 'subheader' },
        ...recItems,

        // Disclaimer
        {
            text: 'Disclaimer: This assessment is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. If you are in crisis, please contact a mental health professional or emergency services immediately.',
            style: 'disclaimer',
        },

        // Footer
        {
            text: 'Generated by Sattva Edu • smha.co.in • Your Mental Wellness Partner',
            style: 'footer',
        },
    ];

    const docDefinition: TDocumentDefinitions = {
        pageSize: 'A4',
        pageMargins: [40, 40, 40, 40],
        content,
        styles,
        info: {
            title: 'Sattva Assessment Report',
            author: 'Sattva Edu',
            subject: 'Mental Wellness Assessment',
        },
    };

    return new Promise((resolve) => {
        pdfMake.createPdf(docDefinition).getBlob((blob: Blob) => {
            resolve(blob);
        });
    });
};

/**
 * Open PDF in new tab for printing
 */
export const openPdfForPrint = async (data: ResultData): Promise<void> => {
    const blob = await generateResultPdf(data);
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
};

/**
 * Download PDF directly
 */
export const downloadPdf = async (data: ResultData, fileName = 'Sattva_Assessment_Result.pdf'): Promise<void> => {
    const blob = await generateResultPdf(data);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
};
