import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Input, Select, SelectItem, Switch } from "@heroui/react";

export default function Pricingsettings() {
    const [price, setPrice] = React.useState('149');
    const [cycle, setCycle] = React.useState('Monthly');
    const [autoBill, setAutoBill] = React.useState(true);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Pricing</h3></CardHeader>
      <CardBody className="p-5 space-y-4">
      <Input label="Base monthly price ($)" value={price} onValueChange={setPrice} type="number" classNames={{ inputWrapper: 'bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Select label="Billing cycle" selectedKeys={[cycle]} onSelectionChange={(k) => setCycle(String(Array.from(k)[0] || 'Monthly'))} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="Monthly">Monthly</SelectItem>
      <SelectItem key="Quarterly">Quarterly</SelectItem>
      <SelectItem key="Yearly">Yearly</SelectItem>
      </Select>
      <Switch isSelected={autoBill} onValueChange={setAutoBill} size="sm"><span className="text-[var(--color-text)] ml-2">Enable auto-billing</span></Switch>
      <div className="pt-2 flex items-center gap-3">
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">Cancel</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Save changes</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Preview</h3></CardHeader>
      <CardBody className="p-5 space-y-3">
      <div className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)]">{cycle} plan</p>
      <p className="text-[var(--color-text)] text-3xl font-bold mt-1">${price}</p>
      <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] mt-3">{autoBill ? 'Auto-billing ON' : 'Auto-billing OFF'}</Chip>
      </div>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
