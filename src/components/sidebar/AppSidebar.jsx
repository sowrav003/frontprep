"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  BookOpen,
  ClipboardList,
  Code,
  CodeXml,
  GraduationCap,
  Home,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AppSidebar() {
  const pathname = usePathname();
  const projects = [
    { name: "Dashboard", path: "/", icon: <Home className="size-5" /> },
    { name: "Learn", path: "/learn", icon: <BookOpen className="size-5" /> },
    { name: "Practice", path: "/practice", icon: <Code className="size-5" /> },
    { name: "Quiz", path: "/quiz", icon: <ClipboardList className="size-5" /> },
    {
      name: "Mock Interview",
      path: "/mock-interview",
      icon: <User className="size-5" />,
    },
    {
      name: "Study Guide",
      path: "/study-guide",
      icon: <GraduationCap className="size-5" />,
    },
  ];
  return (
    <Sidebar className="border-r">
      <SidebarHeader className=" p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-purple-600">
            <CodeXml className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-bold">
              Front<span className="text-orange-500">PREP</span>
            </h1>
            <p className="text-xs text-muted-foreground">Master Frontend</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="pt-2 mt-6">
        <SidebarMenu className="gap-2 px-2">
          {projects.map((project) => (
            <SidebarMenuItem key={project.name}>
              <Link href={project.path} className={`flex items-center gap-2 rounded-md px-3 py-2 ${pathname === project.path ? "bg-primary text-white" : "hover:bg-secondary"}`}>
                  {project.icon}
                  <span>{project.name}</span>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
