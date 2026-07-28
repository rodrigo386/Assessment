import type { Lead } from '@/types/assessment';
import { SITE_CONFIG } from '@/data/site-config';

function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40);
}

export function buildPdfFilename(lead: Lead): string {
  const today = new Date().toISOString().slice(0, 10);
  return `ia-spend-lab-diagnostico-${slugify(lead.company)}-${today}.pdf`;
}

/**
 * Renderiza o bloco #pdf-content em um PDF A4 de página única.
 * Retorna a instância jsPDF para que o chamador decida salvar e/ou serializar.
 */
async function renderPdf(): Promise<import('jspdf').jsPDF> {
  const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
    import('html2canvas-pro'),
    import('jspdf'),
  ]);

  const container = document.getElementById('pdf-content');
  if (!container || container.offsetHeight === 0) {
    throw new Error('Nada para exportar: conteúdo do relatório não encontrado.');
  }

  // Wait for fonts to be loaded
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await (document as Document & { fonts: { ready: Promise<void> } }).fonts.ready;
  }

  document.body.classList.add('pdf-export');
  try {
    const canvas = await html2canvas(container, {
      scale: 2,
      backgroundColor: '#f7f9fc', // cloud — matches the light app theme
      useCORS: true,
    });

    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 8;
    const contentWidth = pageWidth - margin * 2;
    const maxContentHeight = pageHeight - margin * 2 - 10; // reserve footer

    // Scale image to fit A4 single page, maintaining aspect ratio
    const canvasAR = canvas.width / canvas.height;
    let imgWidth = contentWidth;
    let imgHeight = imgWidth / canvasAR;

    if (imgHeight > maxContentHeight) {
      imgHeight = maxContentHeight;
      imgWidth = imgHeight * canvasAR;
    }

    // Center horizontally if scaled down
    const xOffset = margin + (contentWidth - imgWidth) / 2;

    // JPEG comprimido: mantém a leitura nítida e deixa o arquivo leve o bastante
    // para ser enviado como anexo de e-mail (PNG gerava ~20 MB).
    const imgData = canvas.toDataURL('image/jpeg', 0.85);

    // Fill the PDF background with the cream theme color
    pdf.setFillColor(247, 249, 252); // #f7f9fc
    pdf.rect(0, 0, pageWidth, pageHeight, 'F');

    pdf.addImage(imgData, 'JPEG', xOffset, margin, imgWidth, imgHeight, undefined, 'FAST');

    // Footer — dark text on light background
    pdf.setFontSize(7);
    pdf.setTextColor(108, 111, 147); // brand-muted
    pdf.text(
      `Diagnóstico IA Spend Lab — gerado por ${SITE_CONFIG.companyName} | www.iagentics.com.br`,
      pageWidth / 2,
      pageHeight - 5,
      { align: 'center' },
    );

    return pdf;
  } finally {
    document.body.classList.remove('pdf-export');
  }
}

/** Gera o PDF e dispara o download no navegador. */
export async function exportResultsPDF(lead: Lead): Promise<void> {
  const pdf = await renderPdf();
  pdf.save(buildPdfFilename(lead));
}

/** Gera o PDF e devolve o conteúdo em base64 (sem baixar) — usado no envio por e-mail. */
export async function generateResultsPDFBase64(): Promise<string> {
  const pdf = await renderPdf();
  const dataUri = pdf.output('datauristring');
  return dataUri.slice(dataUri.indexOf(',') + 1);
}
