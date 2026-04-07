import Docxtemplater from 'docxtemplater';
import PizZip from 'pizzip';
import { saveAs } from 'file-saver';

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function extractPlaceholders(base64Content: string): string[] {
  const arrayBuffer = base64ToArrayBuffer(base64Content);
  const zip = new PizZip(arrayBuffer);
  const placeholders = new Set<string>();

  // Scan all XML files inside the .docx for {placeholder} patterns
  for (const [fileName, file] of Object.entries(zip.files)) {
    if (fileName.endsWith('.xml') && !file.dir) {
      try {
        const content = file.asText();
        // Match simple {word} placeholders — also handles cases where
        // Word splits tags across XML runs (e.g., {contratada_nome})
        const xmlClean = content.replace(/<[^>]+>/g, '');
        const matches = xmlClean.matchAll(/\{(\w+)\}/g);
        for (const match of matches) {
          placeholders.add(match[1]);
        }
      } catch {
        // skip binary files
      }
    }
  }

  return Array.from(placeholders);
}

export function generateContract(
  templateBase64: string,
  data: Record<string, string>
): { blob: Blob; base64: string } {
  const arrayBuffer = base64ToArrayBuffer(templateBase64);
  const zip = new PizZip(arrayBuffer);

  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
    nullGetter() {
      return '[A DEFINIR]';
    },
  });

  doc.render(data);

  const outputZip = doc.getZip();
  const outputBlob = outputZip.generate({
    type: 'blob',
    mimeType:
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  }) as Blob;

  const outputArrayBuffer = outputZip.generate({ type: 'arraybuffer' }) as ArrayBuffer;
  const outputBase64 = arrayBufferToBase64(outputArrayBuffer);

  return { blob: outputBlob, base64: outputBase64 };
}

export function downloadContract(base64Content: string, fileName: string): void {
  const arrayBuffer = base64ToArrayBuffer(base64Content);
  const blob = new Blob([arrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
  saveAs(blob, fileName);
}

export function downloadBlob(blob: Blob, fileName: string): void {
  saveAs(blob, fileName);
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const arrayBuffer = reader.result as ArrayBuffer;
      resolve(arrayBufferToBase64(arrayBuffer));
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}
