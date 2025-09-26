"use client";

import React, { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

import { Button } from "../ui/button";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../ui/command";

import { Icons } from "@/components/shared/icon";
import { SidebarNavItem } from "@/types";

export function SearchCommand({ links }: { links: SidebarNavItem[] }) {
  const [open, setOpen] = React.useState(false);
  const route = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  // let done = useCallback((delet: () => unknown) => {
  //   delet();
  // }, []);

  return (
    <>
      {/* <Button onClick={() => done(() => console.log("deleted"))}>delete</Button> */}
      <Button
        variant={"outline"}
        className={cn(
          "relative h-9 w-full justify-start rounded-md bg-muted/50 text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-72"
        )}
        onClick={() => setOpen(true)}
      >
        <span>Search</span>
        <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.45rem] hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type or click to search" />
        <CommandList>
          <CommandEmpty>No result found</CommandEmpty>
          {links.map((section) => (
            <CommandGroup>
              {section.items.map((item) => {
                const Icon =
                  Icons[(item.icon as keyof typeof Icons) || "arrowRight"];
                return (
                  <CommandItem
                    key={item.title}
                    onSelect={() => {
                      runCommand(() => route.push(item.href as string));
                    }}
                  >
                    <Icon className="mr-2 size-5" />
                    {item.title}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}

//Agara // same father different mother staying for 4days

// Memoization is an optimization technique where the results of expensive function calls are cached, so that subsequent calls with the same arguments can return the cached results instead of recalculating them. This improves performance by saving processing time.

// The runCommand function is defined using the React.useCallback hook, which memoizes the function to avoid unnecessary re-creations on every render.

// Here's a breakdown of what the runCommand function does:

// It takes a single argument command, which is a function that returns an unknown value.
// It first sets the state setOpen to false, likely closing some UI element.
// It then calls the command function.
// The empty dependency array [] means that this function will be memoized and won't change unless the component unmounts.
// This function is useful for ensuring the runCommand function doesn't get recreated on each render, improving performance.

// Icons[(item.icon as keyof typeof Icons) || "arrowRight"];
