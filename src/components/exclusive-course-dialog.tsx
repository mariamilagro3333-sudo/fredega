'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Download, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useInscribe } from './inscribe-context';

interface ExclusiveCourseDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ExclusiveCourseDialog({ isOpen, onOpenChange }: ExclusiveCourseDialogProps) {
  const { triggerFreeDownloadFunnel } = useInscribe();

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-[#020617] border-white/10 text-white rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black uppercase tracking-tight text-center">
            Material Disponible Gratis
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-300 text-center pt-1">
            Liberamos nuestro archivo clásico de edición gratuitamente. Si quieres dominar la creación de video, reels y marketing con IA desde Antigravity, revisa el nuevo Curso de IA.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-3 text-center">
          <Button
            size="lg"
            onClick={() => {
              onOpenChange(false);
              triggerFreeDownloadFunnel(
                'https://drive.google.com/drive/folders/18eHX-vTZkvUEs3Y_VlakqwrymIFjKyo4?usp=sharing',
                'Lecciones y Materiales Clásicos'
              );
            }}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase text-xs h-12 rounded-xl"
          >
            <Download className="mr-2 h-4 w-4" />
            Descargar Material Gratis
          </Button>
        </div>
        <DialogFooter className="sm:justify-center gap-2">
          <Button
            asChild
            onClick={() => onOpenChange(false)}
            className="w-full bg-primary hover:bg-primary/90 font-black uppercase text-xs h-11 rounded-xl"
          >
            <Link href="/ia">
              <Sparkles className="mr-2 h-4 w-4" />
              Conocer el Curso de IA
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
