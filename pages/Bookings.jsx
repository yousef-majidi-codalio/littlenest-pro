import React from "react";
import { AdjustmentsHorizontalIcon, CalendarIcon, MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Tab, Tabs } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Bookings() {
    const [selectedTab, setSelectedTab] = React.useState('all');
    const [query, setQuery] = React.useState('');
    const [room, setRoom] = React.useState('Any');
    const [status, setStatus] = React.useState('Any');
    const [open, setOpen] = React.useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <>
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]"><Link to="/" className="text-[var(--color-text)]/80 hover:text-[var(--color-text)]">Home</Link></BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Bookings</BreadcrumbItem>
      </Breadcrumbs>

      <Card className="rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)]">
      <CardHeader className="flex items-center justify-between p-5">
      <div>
      <h2 className="text-[var(--color-text)] text-xl font-bold">Bookings</h2>
      <p className="text-[var(--color-text)]/70 text-sm">Manage requests and schedules</p>
      </div>
      <div className="flex items-center gap-2">
      <Link to="/bookings/calendar">
      <Button variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-text)]/40">
      <CalendarIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" /> Calendar view
      </Button>
      </Link>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">
      <PlusIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" /> New booking
      </Button>
      </div>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <Tabs
      selectedKey={selectedTab}
      onSelectionChange={(k) => setSelectedTab(String(k))}
      classNames={{
      tabList: "bg-[var(--color-background)]/50 border border-[var(--color-border)] rounded-xl p-1",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}
      >
      <Tab key="all" title="All" />
      <Tab key="pending" title="Pending" />
      <Tab key="calendar" title="Calendar" />
      </Tabs>
      </CardBody>
      </Card>
      </>
  <>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
      <Input
      aria-label="Search bookings"
      placeholder="Search by child or parent"
      value={query}
      onValueChange={setQuery}
      classNames={{
      inputWrapper: "bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      className="lg:col-span-2"
      />
      <Select
      label="Room"
      selectedKeys={room ? [room] : []}
      onSelectionChange={(k) => setRoom(Array.from(k)[0] || '')}
      classNames={{
      trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      {['Any','Sunshine','Explorer','Rainbow'].map((r) => <SelectItem key={r}>{r}</SelectItem>)}
      </Select>
      <Select
      label="Status"
      selectedKeys={status ? [status] : []}
      onSelectionChange={(k) => setStatus(Array.from(k)[0] || '')}
      classNames={{
      trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      {['Any','Approved','Pending','Declined'].map((s) => <SelectItem key={s}>{s}</SelectItem>)}
      </Select>
      <Dropdown>
      <DropdownTrigger>
      <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">
      <AdjustmentsHorizontalIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />
      More filters
      </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="More filters" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      <DropdownItem key="today" className="text-[var(--color-text)]">Today</DropdownItem>
      <DropdownItem key="this-week" className="text-[var(--color-text)]">This week</DropdownItem>
      <DropdownItem key="this-month" className="text-[var(--color-text)]">This month</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      </div>

      <div className="flex items-center gap-3">
      <Button onPress={() => setOpen(true)} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 mr-2 text-[var(--color-text)]" />Quick create</Button>
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)]">Export</Button>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalContent>
      <ModalHeader>New Booking</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)]/80 text-sm">Start a quick booking for a child.</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="bordered" className="rounded-xl border-[var(--color-text)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Create</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </>
      </div>
    </div>
  );
}
