import { useState } from "react";
import { Plus } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import AssignmentForm from "@/components/AssignmentForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

export default function QuickAddBar({ onCreate }) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();

  const handleSubmit = (values) => {
    onCreate?.(values);
    setOpen(false);
  };

  return (
    <>
      {isMobile ? (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-[74px] right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-primary px-5 text-[11px] font-bold uppercase tracking-[0.08em] text-primary-foreground shadow-xl shadow-primary/30 transition active:scale-95"
        >
          <Plus className="h-5 w-5" strokeWidth={3} />
          Log homework
        </button>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-primary/40 bg-card/90 px-5 py-2.5 backdrop-blur-xl glow-violet transition hover:border-primary md:flex"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Plus className="h-4 w-4" strokeWidth={3} />
          </span>
          <span className="text-left">
            <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-foreground">
              Log new homework
            </span>
            <span className="block text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              Subject · deadline · effort
            </span>
          </span>
        </button>
      )}

      {isMobile ? (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent className="max-h-[88vh]">
            <DrawerHeader className="text-left">
              <DrawerTitle className="font-display text-xl font-extrabold">
                Log new homework
              </DrawerTitle>
            </DrawerHeader>
            <div className="overflow-y-auto px-4 pb-8">
              <AssignmentForm onSubmit={handleSubmit} />
            </div>
          </DrawerContent>
        </Drawer>
      ) : (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display text-xl font-extrabold">
                Log new homework
              </DialogTitle>
            </DialogHeader>
            <AssignmentForm onSubmit={handleSubmit} />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
