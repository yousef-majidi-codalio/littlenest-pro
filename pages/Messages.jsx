import React from "react";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Textarea } from "@heroui/react";

export default function Messages() {
    const [selected, setSelected] = React.useState(0);
    const [draft, setDraft] = React.useState('');
    const threads = [
      { parent: 'Maria W.', preview: 'Thanks so much!' },
      { parent: 'Jon P.', preview: 'Can we switch days?' },
      { parent: 'Sam B.', preview: 'Allergy note' },
    ];
    const [messages, setMessages] = React.useState([
      { text: 'Hello! Welcome to LittleNest Pro', me: false },
      { text: 'Thanks so much!', me: true },
    ]);
    const sendMessage = () => {
      if (!draft.trim()) return;
      setMessages((m) => [...m, { text: draft, me: true }]);
      setDraft('');
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      {/* Thread list */}
      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] lg:col-span-1">
      <CardHeader className="p-5"><h3 className="text-[var(--color-text)] text-lg font-semibold">Conversations</h3></CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Thread list" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">PARENT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">LAST MESSAGE</TableColumn>
      </TableHeader>
      <TableBody>
      {threads.map((t, i) => (
      <TableRow key={i} className={`hover:bg-[var(--color-background)]/40 ${selected===i ? 'bg-[var(--color-background)]/40' : ''}`} onClick={() => setSelected(i)}>
      <TableCell>
      <div className="flex items-center gap-2">
      <Avatar src={`https://i.pravatar.cc/150?img=${60+i}`} className="w-7 h-7" />
      <span className="text-[var(--color-text)]">{t.parent}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]/70 truncate max-w-[160px]">{t.preview}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      {/* Chat window */}
      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-5 flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Avatar src={`https://i.pravatar.cc/150?img=${60+selected}`} className="w-8 h-8" />
      <h3 className="text-[var(--color-text)] font-semibold">{threads[selected].parent}</h3>
      </div>
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Open</Chip>
      </CardHeader>
      <CardBody className="p-0">
      <div className="h-[360px] overflow-y-auto p-4 space-y-3">
      {messages.map((m, i) => (
      <div key={i} className={`max-w-[70%] p-3 rounded-2xl ${m.me ? 'ml-auto bg-[var(--color-primary)]/20 text-[var(--color-primary)]' : 'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]'}`}>{m.text}</div>
      ))}
      </div>
      <div className="p-4 border-t border-[var(--color-border)] flex items-end gap-2">
      <Textarea value={draft} onValueChange={setDraft} minRows={1} placeholder="Type a message..." classNames={{ inputWrapper: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }} />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={sendMessage}>Send</Button>
      </div>
      </CardBody>
      </Card>
      </>
      </div>
    </div>
  );
}
