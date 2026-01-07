import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Terminal, FileCode, Cpu, Layers, ArrowRight } from "lucide-react";
import { useRouter } from "next/router";

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    // Simple action handler
    const runCommand = (action: () => void) => {
        setOpen(false);
        action();
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A] shadow-2xl shadow-neon-green/5"
            >
                <Command className="w-full bg-transparent text-foreground font-mono">
                    <div className="flex items-center border-b border-white/10 px-4">
                        <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                        <Command.Input
                            placeholder="Type a command or search..."
                            className="flex h-12 w-full bg-transparent py-3 text-sm outline-none placeholder:text-text-secondary disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </div>
                    <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2 scrollbar-thin scrollbar-thumb-white/10">
                        <Command.Empty className="py-6 text-center text-sm text-text-secondary">No results found.</Command.Empty>

                        <Command.Group heading="Navigation" className="px-2 py-1.5 text-xs font-medium text-text-secondary uppercase tracking-wider">
                            <CommandItem icon={Terminal} onSelect={() => runCommand(() => router.push('/'))} shortcut="H">
                                Home
                            </CommandItem>
                            <CommandItem icon={Layers} onSelect={() => runCommand(() => router.push('#modules'))} shortcut="M">
                                Modules
                            </CommandItem>
                            <CommandItem icon={FileCode} onSelect={() => runCommand(() => router.push('#case-files'))} shortcut="C">
                                Case Files
                            </CommandItem>
                        </Command.Group>

                        <Command.Separator className="my-1 h-px bg-white/5" />

                        <Command.Group heading="System Actions" className="px-2 py-1.5 text-xs font-medium text-text-secondary uppercase tracking-wider">
                            <CommandItem icon={Cpu} onSelect={() => runCommand(() => console.log('System Status Check'))}>
                                Run Diagnostics
                            </CommandItem>
                            <CommandItem icon={ArrowRight} onSelect={() => runCommand(() => router.push('#access'))}>
                                Initialize Project
                            </CommandItem>
                        </Command.Group>

                        <Command.Group heading="Theme" className="px-2 py-1.5 text-xs font-medium text-text-secondary uppercase tracking-wider">
                            <CommandItem icon={Terminal} onSelect={() => runCommand(() => document.documentElement.classList.add('dark'))}>
                                Dark Mode (Force)
                            </CommandItem>
                        </Command.Group>
                    </Command.List>

                    <div className="border-t border-white/10 px-4 py-2 text-[10px] text-text-secondary flex justify-between">
                        <span>CMD + K</span>
                        <span>System Ready</span>
                    </div>
                </Command>
            </motion.div>
        </div>
    );
}

function CommandItem({ children, icon: Icon, shortcut, onSelect }: any) {
    return (
        <Command.Item
            onSelect={onSelect}
            className="relative flex cursor-pointer select-none items-center rounded-lg px-3 py-2 text-sm outline-none hover:bg-white/5 data-[selected=true]:bg-white/10 data-[selected=true]:text-neon-green transition-colors aria-selected:bg-white/10 aria-selected:text-neon-green"
        >
            {Icon && <Icon className="mr-2 h-4 w-4 opacity-70" />}
            <span className="flex-1 truncate">{children}</span>
            {shortcut && <span className="ml-auto text-xs opacity-50">{shortcut}</span>}
        </Command.Item>
    );
}
