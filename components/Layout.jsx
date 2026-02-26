
        import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Badge, Switch, Tooltip } from "@heroui/react";
import { HomeIcon, StarIcon, CalendarIcon, UserCircleIcon, UserIcon, PaperAirplaneIcon, ChatBubbleLeftIcon, BellIcon, Cog6ToothIcon, AdjustmentsHorizontalIcon, BookmarkIcon, MagnifyingGlassIcon, ChevronDownIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isLight, setIsLight] = useState(false);
  const [notificationCount] = useState(3);

  const navItems = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/dashboard", label: "Dashboard", icon: StarIcon },
  { to: "/bookings", label: "Bookings", icon: CalendarIcon },
  { to: "/children", label: "Children", icon: UserCircleIcon },
  { to: "/parents", label: "Parents", icon: UserIcon },
  { to: "/communication", label: "Communication", icon: PaperAirplaneIcon },
  { to: "/messages", label: "Messages", icon: ChatBubbleLeftIcon },
  { to: "/notifications", label: "Notifications", icon: BellIcon },
  { to: "/settings", label: "Settings", icon: Cog6ToothIcon },
  { to: "/help", label: "Help", icon: BookmarkIcon },
  ];

  useEffect(() => {
  const current = document.documentElement.getAttribute('data-theme');
  setIsLight(current === 'light');
  }, []);

  const handleThemeToggle = (selected) => {
  setIsLight(selected);
  if (selected) {
  document.documentElement.setAttribute('data-theme', 'light');
  } else {
  document.documentElement.removeAttribute('data-theme');
  }
  };
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md p-4 gap-4">
    <Link to="/" className="flex items-center gap-2 px-2 py-3 rounded-xl hover:bg-[var(--color-primary)]/10 transition-colors">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center shadow-primary">
    <StarIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <span className="text-[var(--color-text)] text-lg font-bold">LittleNest Pro</span>
    </Link>

    <div className="flex flex-col gap-1 mt-2">
    {navItems.map((item) => (
    <NavLink key={item.to} to={item.to} end className={({isActive}) => `group flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary)]' : 'text-[var(--color-text)]/80 hover:text-[var(--color-text)] hover:bg-[var(--color-background)]/40'}`}>
    <item.icon className={`w-5 h-5 ${location.pathname === item.to ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]/80 group-hover:text-[var(--color-text)]'}`} />
    <span className={`${location.pathname === item.to ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]/90'}`}>{item.label}</span>
    </NavLink>
    ))}
    </div>

    <div className="mt-auto p-3 rounded-xl bg-[var(--color-background)]/50 border border-[var(--color-border)]">
    <p className="text-[var(--color-text)] text-sm font-semibold mb-1">Tip</p>
    <p className="text-[var(--color-text)]/80 text-xs">Use the search bar above to quickly find children, parents, and bookings.</p>
    </div>
    </aside>

    {/* Main content area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)] px-2">
    <NavbarContent justify="start" className="gap-2">
    <NavbarMenuToggle className="text-[var(--color-text)] md:hidden" />
    <NavbarBrand className="md:hidden">
    <Link to="/" className="text-[var(--color-text)] font-bold">LittleNest Pro</Link>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent justify="center" className="hidden sm:flex flex-1">
    <Input
    aria-label="Search"
    placeholder="Search bookings, children, parents..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    base: "w-full max-w-xl",
    inputWrapper: "input-focus-primary bg-[var(--color-surface)]/70 border border-[var(--color-border)] rounded-2xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarContent>

    <NavbarContent justify="end" className="gap-2">
    <Tooltip content={isLight ? 'Switch to dark' : 'Switch to light'} className="text-[var(--color-text)]">
    <Switch
    isSelected={isLight}
    onValueChange={handleThemeToggle}
    size="sm"
    className="text-[var(--color-text)]"
    thumbIcon={({isSelected, className}) => (
    isSelected ? <SunIcon className={`${className} text-[var(--color-text)]`} /> : <MoonIcon className={`${className} text-[var(--color-text)]`} />
    )}
    />
    </Tooltip>

    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly className="rounded-xl bg-transparent hover:bg-[var(--color-background)]/40">
    <div className="relative">
    <BellIcon className="w-6 h-6 text-[var(--color-text)]" />
    {notificationCount > 0 && (
    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[var(--color-accent)] text-[var(--color-text)] text-[10px]">{notificationCount}</span>
    )}
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[280px]" }}>
    <DropdownItem key="new-booking" className="text-[var(--color-text)]">New booking requested</DropdownItem>
    <DropdownItem key="message" className="text-[var(--color-text)]">New message from a parent</DropdownItem>
    <DropdownItem key="report" className="text-[var(--color-text)]">Daily report submitted</DropdownItem>
    </DropdownMenu>
    </Dropdown>

    <Dropdown>
    <DropdownTrigger>
    <Button className="px-2 rounded-xl bg-transparent hover:bg-[var(--color-background)]/40">
    <div className="flex items-center gap-2">
    <Avatar name="EM" className="w-7 h-7" />
    <ChevronDownIcon className="w-4 h-4 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" className="text-[var(--color-text)]">Log out</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>

    <NavbarMenu className="bg-[var(--color-background)]/95 backdrop-blur-md border-t border-[var(--color-border)] md:hidden">
    {navItems.map((item) => (
    <NavbarMenuItem key={`m-${item.to}`}> 
    <NavLink to={item.to} className={({isActive}) => `flex items-center gap-3 px-2 py-2 rounded-lg ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]/90'}`}>
    <item.icon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">{item.label}</span>
    </NavLink>
    </NavbarMenuItem>
    ))}
    </NavbarMenu>
    </Navbar>

    <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
    </div>
        );
        }
