"use client";

import { Card } from "@/components/card";
import { t } from "@/lib/i18n";
import { AmbienceItem } from "@/lib/types";
import { useAppState } from "@/providers/app-state-provider";

type AmbienceTastePickerProps = {
  items: AmbienceItem[];
  selectedIds: string[];
  onToggle: (ambienceId: string) => void;
};

export function AmbienceTastePicker({
  items,
  selectedIds,
  onToggle,
}: AmbienceTastePickerProps) {
  const { state } = useAppState();
  const copy = t(state.user.language);
  const safeSelectedIds = Array.isArray(selectedIds) ? selectedIds : [];

  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-1">
      <div className="flex gap-3">
        {items.map((item) => {
          const selected = safeSelectedIds.includes(item.id);

          return (
            <Card
              key={item.id}
              className={`w-[16rem] shrink-0 space-y-4 transition ${
                selected
                  ? "border-tide/35 bg-tide/10"
                  : "bg-gradient-to-b from-white/8 to-slate-950/30"
              }`}
            >
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-mist">{item.mood}</p>
                <h3 className="mt-2 text-lg font-medium text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">{item.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggle(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selected
                    ? "bg-tide text-slate-950"
                    : "border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                }`}
              >
                {selected ? copy.commonSelected : copy.commonChoose}
              </button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
