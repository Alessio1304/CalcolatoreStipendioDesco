import html2pdf from 'html2pdf.js';

export function generatePayslipPDF(element: HTMLElement, filename: string): Promise<void> {
  return new Promise((resolve, reject) => {
    element.style.display = 'block';

    const opt = {
      margin: 10,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        element.style.display = 'none';
        resolve();
      })
      .catch((err: any) => {
        element.style.display = 'none';
        reject(err);
      });
  });
}
