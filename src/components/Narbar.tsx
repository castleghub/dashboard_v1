import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Settings, User } from "lucide-react";
import Link from "next/link";

import ModeToggle from "./ThemeToggle";
import A11y from "./A11YMenu";
import { SidebarTrigger } from "./ui/sidebar";

const Narbar = () => {
  return (
    /* sticky y z-10 para q sea siempre visible. */
    <nav className="p-4 flex items-center justify-between sticky top-0 bg-background z-10">
      {/* LEFT */}
      {/* collapseButton */}
      <SidebarTrigger title="Toggle Sidebar" />
      {/* RIGHT */}
      <div className="flex items-center gap-4 mr-4">
        <Link href={"/"}>Dashboard</Link>

        {/* THEME MENU */}
        <ModeToggle />

        {/* USER MENU */}
        <DropdownMenu>
          <DropdownMenuTrigger className="w-7 h-7">
            {/* AVATAR */}
            <Avatar>
              <AvatarImage
                src="https://github.com/shadcn.png"
                className="rounded-full"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          {/* sideOffset, distancia entre el avatar y el menu */}
          <DropdownMenuContent sideOffset={10}>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="w-[1.2rem] h-[1.2rem] mr-2" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="w-[1.2rem] h-[1.2rem] mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              <LogOut className="w-[1.2rem] h-[1.2rem] mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {/* A11Y Menu*/}
        <A11y />
      </div>
    </nav>
  );
};

export default Narbar;
