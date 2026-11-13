import React, { useRef, useState, useEffect } from 'react';
import { Download, X, Copy, Check } from 'lucide-react';
import { Quote } from '../types';

interface QuoteDownloadModalProps {
  quote: Quote | null;
  onClose: () => void;
}

type CardStyle = 'brand' | 'charcoal' | 'parchment' | 'light';

export const QuoteDownloadModal: React.FC<QuoteDownloadModalProps> = ({ quote, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<CardStyle>('brand');
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!quote) return;
    renderCanvas();
  }, [quote, selectedStyle]);

  const renderCanvas = () => {
    if (!quote || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set resolution to 1080x1080 (HD square for social sharing)
    canvas.width = 1080;
    canvas.height = 1080;

    // Background gradient / solid based on style
    if (selectedStyle === 'brand') {
      ctx.fillStyle = '#780202';
      ctx.fillRect(0, 0, 1080, 1080);
    } else if (selectedStyle === 'charcoal') {
      ctx.fillStyle = '#121212';
      ctx.fillRect(0, 0, 1080, 1080);
    } else if (selectedStyle === 'light') {
      ctx.fillStyle = '#fafaf9';
      ctx.fillRect(0, 0, 1080, 1080);
    } else {
      // Parchment
      ctx.fillStyle = '#f4f1ea';
      ctx.fillRect(0, 0, 1080, 1080);
    }

    // Outer subtle frame
    const frameColor = selectedStyle === 'light' || selectedStyle === 'parchment' ? '#780202' : 'rgba(255, 255, 255, 0.4)';
    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(60, 60, 960, 960);

    // Inner hairline frame
    ctx.strokeStyle = selectedStyle === 'light' || selectedStyle === 'parchment' ? 'rgba(120, 2, 2, 0.3)' : 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(76, 76, 928, 928);

    // Header: Risale-i Nur Külliyatından
    ctx.fillStyle = selectedStyle === 'light' || selectedStyle === 'parchment' ? '#780202' : '#ffffff';
    ctx.font = '700 26px "Gilroy", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Risale-i Nur Külliyatından', 540, 160);

    // Subtle divider under header
    ctx.strokeStyle = selectedStyle === 'light' || selectedStyle === 'parchment' ? '#780202' : 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(420, 190);
    ctx.lineTo(660, 190);
    ctx.stroke();

    // Decorative symbol
    ctx.font = '700 48px "Gilroy", sans-serif';
    ctx.fillStyle = selectedStyle === 'light' || selectedStyle === 'parchment' ? '#780202' : '#ffffff';
    ctx.fillText('“', 540, 280);

    // Main Quote Text with word wrap
    const textColor = selectedStyle === 'light' || selectedStyle === 'parchment' ? '#1c1c1e' : '#ffffff';
    ctx.fillStyle = textColor;
    ctx.font = '500 40px "Gilroy", sans-serif';
    ctx.textAlign = 'center';

    const words = quote.text.split(' ');
    let line = '';
    const lines: string[] = [];
    const maxWidth = 800;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        lines.push(line);
        line = words[n] + ' ';
      } else {
        line = testLine;
      }
    }
    lines.push(line);

    const lineHeight = 64;
    const totalTextHeight = lines.length * lineHeight;
    let startY = 470 - totalTextHeight / 2;

    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i].trim(), 540, startY + i * lineHeight);
    }

    const sourceY = startY + totalTextHeight + 70;

    ctx.strokeStyle = selectedStyle === 'light' || selectedStyle === 'parchment' ? '#780202' : 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(470, sourceY - 35);
    ctx.lineTo(610, sourceY - 35);
    ctx.stroke();

    ctx.fillStyle = selectedStyle === 'light' || selectedStyle === 'parchment' ? '#780202' : '#ffffff';
    ctx.font = '700 28px "Gilroy", sans-serif';
    ctx.fillText(`— ${quote.source} —`, 540, sourceY);

    ctx.fillStyle = selectedStyle === 'light' || selectedStyle === 'parchment' ? 'rgba(28, 28, 30, 0.6)' : 'rgba(255, 255, 255, 0.6)';
    ctx.font = '400 18px "Gilroy", sans-serif';
    ctx.fillText('@katrebandirma', 540, 960);
  };

  const handleDownload = () => {
    if (!canvasRef.current || !quote) return;
    setIsGenerating(true);
    setTimeout(() => {
      const link = document.createElement('a');
      link.download = `Risale-Vecize-${quote.id}-${selectedStyle}.png`;
      link.href = canvasRef.current!.toDataURL('image/png');
      link.click();
      setIsGenerating(false);
    }, 150);
  };

  const handleCopyText = async () => {
    if (!quote) return;
    try {
      await navigator.clipboard.writeText(`"${quote.text}"\n\n— ${quote.source}\n(@katrebandirma)`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  if (!quote) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-opacity"
    >
      <div className="relative w-full max-w-md bg-white dark:bg-[#1c1c1e] rounded-2xl shadow-2xl border border-[#e7e5e4] dark:border-neutral-800 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#e7e5e4] dark:border-neutral-800">
          <h3 id="modal-title" className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            Görsel Vecize Kartı
          </h3>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="p-1.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 rounded-lg hover:bg-[#fafaf9] dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
              Kart Tasarım Teması
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedStyle('brand')}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                  selectedStyle === 'brand'
                    ? 'border-[#780202] bg-[#780202]/10 text-[#780202] dark:text-white font-semibold'
                    : 'border-[#e7e5e4] dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Vakıf Kırmızı
              </button>
              <button
                type="button"
                onClick={() => setSelectedStyle('charcoal')}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                  selectedStyle === 'charcoal'
                    ? 'border-neutral-900 bg-neutral-900 text-white font-semibold'
                    : 'border-[#e7e5e4] dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Koyu Antrasit
              </button>
              <button
                type="button"
                onClick={() => setSelectedStyle('light')}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                  selectedStyle === 'light'
                    ? 'border-[#780202] bg-[#fafaf9] text-neutral-900 font-semibold shadow-xs'
                    : 'border-[#e7e5e4] dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Açık Kanvas
              </button>
              <button
                type="button"
                onClick={() => setSelectedStyle('parchment')}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                  selectedStyle === 'parchment'
                    ? 'border-[#780202] bg-[#f4f1ea] text-neutral-900 font-semibold'
                    : 'border-[#e7e5e4] dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                }`}
              >
                Parşömen
              </button>
            </div>
          </div>

          <div className="flex justify-center bg-[#fafaf9] dark:bg-neutral-950 p-2.5 rounded-xl border border-[#e7e5e4] dark:border-neutral-800">
            <canvas
              ref={canvasRef}
              className="max-h-[260px] w-auto aspect-square rounded-lg shadow-sm border border-black/10"
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400 px-1">
            <span>Çözünürlük: 1080 × 1080 HD Kare</span>
            <span>Instagram / WhatsApp</span>
          </div>
        </div>

        <div className="px-4 py-3 bg-[#fafaf9] dark:bg-[#1c1c1e] border-t border-[#e7e5e4] dark:border-neutral-800 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleCopyText}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-800 border border-[#e7e5e4] dark:border-neutral-700 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-750 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#780202]" />
                <span>Kopyalandı!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-neutral-500" />
                <span>Metni Kopyala</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isGenerating}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#780202] hover:bg-[#5a0101] rounded-lg shadow-xs transition-all active:scale-[0.98] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isGenerating ? 'Hazırlanıyor...' : 'Görseli İndir (PNG)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
