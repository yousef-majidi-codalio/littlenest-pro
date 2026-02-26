import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, Chip, DatePicker, Select, SelectItem, Tooltip } from "@heroui/react";

export default function Bookingscalendar() {
    const [view, setView] = React.useState('month');
    const [date, setDate] = React.useState(new Date());
    const [monthOffset, setMonthOffset] = React.useState(0);
    const baseDate = new Date();
    const shifted = new Date(baseDate.getFullYear(), baseDate.getMonth() + monthOffset, 1);
    const currentLabel = shifted.toLocaleString('default', { month: 'long', year: 'numeric' });
    const shiftMonth = (delta) => setMonthOffset((v) => v + delta);
    const days = Array.from({ length: 35 }).map((_, i) => ({
      label: String((i % 30) + 1),
      items: i % 7 === 0 ? [{ child: 'Ava', room: 'Sunshine' }] : i % 5 === 0 ? [{ child: 'Leo', room: 'Explorer' }, { child: 'Nora', room: 'Rainbow' }] : []
    }));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardBody className="flex flex-wrap items-center gap-3 p-5">
      <div className="flex items-center gap-2">
      <Button isIconOnly className="rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]" onPress={() => shiftMonth(-1)}>
      <ChevronLeftIcon className="w-5 h-5 text-[var(--color-text)]" />
      </Button>
      <Button isIconOnly className="rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]" onPress={() => shiftMonth(1)}>
      <ChevronRightIcon className="w-5 h-5 text-[var(--color-text)]" />
      </Button>
      </div>
      <h3 className="text-[var(--color-text)] font-semibold text-lg flex-1">{currentLabel}</h3>
      <Select
      label="View"
      selectedKeys={[view]}
      onSelectionChange={(k) => setView(String(Array.from(k)[0] || 'month'))}
      classNames={{
      trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      <SelectItem key="month">Month</SelectItem>
      <SelectItem key="week">Week</SelectItem>
      </Select>
      <DatePicker label="Go to" value={date} onChange={setDate} className="min-w-[220px]" />
      </CardBody>
      </Card>
  <Card className="rounded-2xl bg-[var(--color-background)]/40 border border-[var(--color-border)]">
      <CardBody className="p-4">
      <div className="grid grid-cols-7 gap-2">
      {days.map((d, idx) => (
      <div key={idx} className="aspect-square rounded-xl p-2 border border-[var(--color-border)] bg-[var(--color-surface)]/60 flex flex-col">
      <span className="text-[var(--color-text)] text-xs font-semibold">{d.label}</span>
      <div className="mt-1 flex-1 flex flex-col gap-1 overflow-hidden">
      {d.items.map((it, i) => (
      <Tooltip key={i} content={`${it.child} - ${it.room}`} className="text-[var(--color-text)]">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] truncate">{it.child}</Chip>
      </Tooltip>
      ))}
      </div>
      </div>
      ))}
      </div>
      </CardBody>
      </Card>
      </div>
    </div>
  );
}
