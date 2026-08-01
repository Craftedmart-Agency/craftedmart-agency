"use client";


import React from "react";
import Image from "next/image"
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Users,
  MessageSquare,
  Briefcase,
  CalendarDays,
  Clock,
  FileText,
  DollarSign,
  TrendingUp,
  BarChart3,
  Settings,
  HelpCircle,
  Search,
  Bell,
  ChevronDown,
  Play,
  Check,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const {user, loading} = useAuth();
  console.log(user, loading)
  return (
    <div className="flex min-h-screen bg-[#0F172A] text-[#F8FAFC] font-sans selection:bg-indigo-500 selection:text-white">
      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-[#1E293B] text-gray-300 flex flex-col justify-between hidden lg:flex select-none border-r border-gray-800">
        <div>
          {/* Logo */}

          {/* Nav Items */}
          <nav className="p-4 space-y-1.5 text-sm font-medium">
            <SidebarItem
              icon={<LayoutDashboard className="w-4 h-4" />}
              label="Dashboard"
              active
            />
            <SidebarItem
              icon={<CheckSquare className="w-4 h-4" />}
              label="My Tasks"
              badge="8"
            />
            <SidebarItem
              icon={<FolderKanban className="w-4 h-4" />}
              label="Projects"
            />
            <SidebarItem icon={<Users className="w-4 h-4" />} label="Team" />
            <SidebarItem
              icon={<MessageSquare className="w-4 h-4" />}
              label="Live Chat"
            />
            <SidebarItem
              icon={<Briefcase className="w-4 h-4" />}
              label="Clients"
            />
            <SidebarItem
              icon={<CalendarDays className="w-4 h-4" />}
              label="Calendar"
            />
            <SidebarItem
              icon={<Clock className="w-4 h-4" />}
              label="Attendance"
            />
            <SidebarItem
              icon={<Clock className="w-4 h-4" />}
              label="Time Tracker"
            />
            <SidebarItem
              icon={<FileText className="w-4 h-4" />}
              label="Documents"
            />
            <SidebarItem
              icon={<DollarSign className="w-4 h-4" />}
              label="Finance"
            />
            <SidebarItem
              icon={<TrendingUp className="w-4 h-4" />}
              label="Marketing"
            />
            <SidebarItem
              icon={<BarChart3 className="w-4 h-4" />}
              label="Reports"
            />
            <SidebarItem
              icon={<Settings className="w-4 h-4" />}
              label="Settings"
            />
          </nav>
        </div>

        {/* Sidebar Footer Help Box & Copyright */}
        <div className="p-4 border-t border-gray-800">
          <div className="bg-[#0F172A] p-3.5 rounded-xl flex items-center justify-between mb-4 border border-gray-800">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-800 rounded-lg text-indigo-400">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Need Help?</p>
                <p className="text-[10px] text-gray-400">Contact Admin</p>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 text-center">
            © 2026 CraftedMart Agency
          </p>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-[#0F172A]">
        {/* Top Header */}
        <header className="h-24 md:h-20 bg-[#1E293B]/80 backdrop-blur-md border-b border-gray-800 px-8 flex items-center justify-between sticky top-0 z-20">
          <div>
            <h1 className="text-md md:text-xl font-bold text-white uppercase">
              Good Morning, {user?.displayName} 👋
            </h1>
            <p className="text-xs text-gray-400">
              Welcome back to CraftedMart Agency Dashboard
            </p>
          </div>

          <div className="flex items-center space-x-5">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-2 bg-[#0F172A] border border-gray-700 rounded-full text-xs text-gray-200 placeholder-gray-400 focus:outline-none focus:border-indigo-500 w-48 transition"
              />
            </div>

            <button className="relative p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                5
              </span>
            </button>

            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition">
              <MessageSquare className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 pl-3 border-l border-gray-800">
              {user?.photoURL ? (
                <Image
                  src={user.photoURL}
                  alt="Shakil"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/50"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold ring-2 ring-indigo-500/50">
                  {user?.displayName
                    ? user.displayName.slice(0, 1).toUpperCase()
                    : "C"}
                </div>
              )}
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold leading-tight text-white">
                  {user?.displayName}
                </p>
                <p className="text-[10px] text-indigo-400 font-medium">
                  Basic User
                </p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-8 space-y-8">
          {/* ================= STATS CARDS ROW ================= */}
          <div
            className={`${user?.role === "normal user" ? "grid grid-cols-1 blur sm:grid-cols-2 lg:grid-cols-5 gap-5" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"}`}
          >
            <StatCard
              title="Projects Running"
              value="7"
              badge="+14% from last month"
              badgeColor="text-emerald-400"
              iconBg="bg-indigo-500/10"
              iconColor="text-indigo-400"
            />
            <StatCard
              title="Active Clients"
              value="12"
              badge="+20% from last month"
              badgeColor="text-emerald-400"
              iconBg="bg-emerald-500/10"
              iconColor="text-emerald-400"
            />
            <StatCard
              title="Monthly Revenue"
              value="৳ 40,000"
              badge="+18% from last month"
              badgeColor="text-emerald-400"
              iconBg="bg-amber-500/10"
              iconColor="text-amber-400"
            />
            <StatCard
              title="Completed Tasks"
              value="36"
              badge="+12% from last month"
              badgeColor="text-emerald-400"
              iconBg="bg-emerald-500/10"
              iconColor="text-emerald-400"
            />
            <StatCard
              title="Pending Tasks"
              value="18"
              badge="-8% from last month"
              badgeColor="text-rose-400"
              iconBg="bg-rose-500/10"
              iconColor="text-rose-400"
            />
          </div>

          {/* ================= GRID SECTION 1 (Tasks & Goals) ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* My Tasks */}
            <div
              className={` user.role === "normal user" ? blur : lg:col-span-7 bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-sm`}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-base text-white">My Tasks</h2>
                <button className="text-xs bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-500/20 transition">
                  View All
                </button>
              </div>

              <div className="space-y-3">
                <TaskItem
                  title="Fix booking system bug"
                  subtitle="Hospital Management System"
                  tag="High"
                  tagColor="bg-rose-500/10 text-rose-400 border border-rose-500/20"
                  date="Due Today"
                />
                <TaskItem
                  title="Create homepage design"
                  subtitle="Fashion Store"
                  tag="Medium"
                  tagColor="bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  date="Due Tomorrow"
                />
                <TaskItem
                  title="API integration for payment"
                  subtitle="Restaurant Website"
                  tag="High"
                  tagColor="bg-rose-500/10 text-rose-400 border border-rose-500/20"
                  date="Aug 10, 2026"
                />
                <TaskItem
                  title="Setup analytics & tracking"
                  subtitle="CraftedMart Agency"
                  tag="Low"
                  tagColor="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                  date="Aug 12, 2026"
                />
                <TaskItem
                  title="Content update on portfolio"
                  subtitle="CraftedMart Agency"
                  tag="Medium"
                  tagColor="bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  date="Aug 14, 2026"
                />
              </div>
            </div>

            {/* Goal Progress */}
            <div className="lg:col-span-5 bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-base text-white">
                  Goal Progress - August
                </h2>
                <button className="text-xs bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-500/20 transition">
                  View Goals
                </button>
              </div>

              <div className="space-y-6">
                <GoalBar
                  label="Web Development Clients"
                  progress="3 / 10"
                  percentage={30}
                />
                <GoalBar
                  label="Monthly Revenue"
                  progress="৳ 40,000 / ৳ 150,000"
                  percentage={27}
                />
                <GoalBar
                  label="Facebook Leads"
                  progress="56 / 200"
                  percentage={28}
                />
                <GoalBar
                  label="Website Audit Submitted"
                  progress="18 / 100"
                  percentage={18}
                />
                <GoalBar
                  label="Content Posted"
                  progress="21 / 30"
                  percentage={70}
                  color="bg-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* ================= GRID SECTION 2 ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column (Projects & Activity Chart) */}
            <div className="lg:col-span-7 space-y-8">
              {/* Projects Overview */}
              <div className="bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-base text-white">
                    Projects Overview
                  </h2>
                  <button className="text-xs bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-500/20 transition">
                    View All
                  </button>
                </div>

                <div className="space-y-4">
                  <ProjectRow
                    title="Hospital Management System"
                    img="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=100"
                    progress={85}
                  />
                  <ProjectRow
                    title="Fashion Store"
                    img="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=100"
                    progress={45}
                  />
                  <ProjectRow
                    title="Restaurant Website"
                    img="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=100"
                    progress={100}
                    color="bg-emerald-500"
                  />
                  <ProjectRow
                    title="CraftedMart Agency"
                    img="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100"
                    progress={60}
                  />
                </div>
              </div>

              {/* Activity Overview */}
              <div className="bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-base text-white">
                    Activity Overview
                  </h2>
                  <select className="text-xs bg-[#0F172A] border border-gray-700 px-3 py-1.5 rounded-lg font-medium text-gray-300 focus:outline-none">
                    <option>Today</option>
                    <option>This Week</option>
                  </select>
                </div>

                <div className="flex items-center space-x-6 text-xs text-gray-400 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-0.5 bg-indigo-400 inline-block"></span>
                    <span>Tasks Completed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-0.5 bg-emerald-500 inline-block"></span>
                    <span>Hours Worked</span>
                  </div>
                </div>

                {/* Simulated SVG Graph */}
                <div className="h-48 w-full relative flex items-end pt-4">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                    <div className="border-b border-gray-700 w-full"></div>
                    <div className="border-b border-gray-700 w-full"></div>
                    <div className="border-b border-gray-700 w-full"></div>
                    <div className="border-b border-gray-700 w-full"></div>
                  </div>
                  <svg
                    className="w-full h-36 overflow-visible"
                    viewBox="0 0 600 150"
                  >
                    <path
                      d="M 0 130 Q 75 110, 150 90 T 300 60 T 450 40 T 600 20"
                      fill="none"
                      stroke="#818cf8"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M 0 140 Q 75 125, 150 110 T 300 80 T 450 50 T 600 40"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="2.5"
                    />
                  </svg>
                  <div className="absolute bottom-0 inset-x-0 flex justify-between text-[10px] text-gray-500 pt-2">
                    <span>12 AM</span>
                    <span>04 AM</span>
                    <span>08 AM</span>
                    <span>12 PM</span>
                    <span>04 PM</span>
                    <span>08 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (Team, Live Chat, Today's Time) */}
            <div className="lg:col-span-5 space-y-8">
              {/* Team Members */}
              <div className="bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-base text-white">
                    Team Members
                  </h2>
                  <button className="text-xs bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-500/20 transition">
                    View All
                  </button>
                </div>

                <div className="space-y-4">
                  <TeamMember
                    name="Mohammed Shakil"
                    role="Developer"
                    status="Online"
                    statusColor="bg-emerald-500"
                    img="/public/shakil.png"
                  />
                  <TeamMember
                    name="Ridoan Hasan"
                    role="Developer"
                    status="Online"
                    statusColor="bg-emerald-500"
                    img="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100"
                  />
                  <TeamMember
                    name="Mohammed Saidul"
                    role="Marketing Manager"
                    status="Online"
                    statusColor="bg-emerald-500"
                    img="/public/saidul.png"
                  />
                  <TeamMember
                    name="Humairah Hafsa Mimi"
                    role="Content Creator"
                    status="Away"
                    statusColor="bg-amber-500"
                    img="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
                  />
                  <TeamMember
                    name="Tanvir Ahmed"
                    role="Marketing"
                    status="Offline"
                    statusColor="bg-gray-600"
                    subText="Last seen 2h ago"
                    img="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
                  />
                </div>
              </div>

              {/* Live Chat */}
              <div
                className={`user.role == "normal user" ? blur : bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-sm`}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-base text-white">Live Chat</h2>
                  <button className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-500 transition">
                    Open Chat
                  </button>
                </div>

                <div className="space-y-3">
                  <ChatChannel
                    name="# General"
                    unread="5 new messages"
                    bg="bg-indigo-500/10"
                    text="text-indigo-400"
                  />
                  <ChatChannel
                    name="# Development"
                    unread="12 new messages"
                    bg="bg-purple-500/10"
                    text="text-purple-400"
                  />
                  <ChatChannel
                    name="# Marketing"
                    unread="3 new messages"
                    bg="bg-cyan-500/10"
                    text="text-cyan-400"
                  />
                  <ChatChannel
                    name="# Design"
                    unread="8 new messages"
                    bg="bg-amber-500/10"
                    text="text-amber-400"
                  />
                </div>
              </div>

              {/* Today's Time */}
              <div className="bg-[#1E293B] rounded-2xl p-6 border border-gray-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-base text-white">
                    Today&apos;s Time
                  </h2>
                  <button className="text-xs text-indigo-400 font-semibold hover:underline">
                    View Full Report
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-2">
                  <div className="bg-[#0F172A] p-3 rounded-xl border border-gray-800">
                    <div className="flex items-center space-x-1.5 text-emerald-400 text-[11px] font-medium mb-1">
                      <Play className="w-3 h-3 fill-current" />
                      <span>Start Time</span>
                    </div>
                    <p className="font-bold text-sm text-white">09:00 AM</p>
                  </div>
                  <div className="bg-[#0F172A] p-3 rounded-xl border border-gray-800">
                    <div className="flex items-center space-x-1.5 text-indigo-400 text-[11px] font-medium mb-1">
                      <Clock className="w-3 h-3" />
                      <span>Current Time</span>
                    </div>
                    <p className="font-bold text-sm text-white">04:30 PM</p>
                  </div>
                  <div className="bg-[#0F172A] p-3 rounded-xl border border-gray-800">
                    <div className="flex items-center space-x-1.5 text-purple-400 text-[11px] font-medium mb-1">
                      <Check className="w-3 h-3" />
                      {user?.role == "normal user" ? (
                        <span>Total Spend</span>
                      ) : (
                        <span>Total Work</span>
                      )}
                    </div>
                    <p className="font-bold text-sm text-white">7h 30m</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

{
  /* ================= REUSABLE SUB-COMPONENTS ================= */
}

function SidebarItem({
  icon,
  label,
  badge,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  badge?: string;
  active?: boolean;
}) {
  return (
    <a
      href="#"
      className={`flex items-center justify-between px-4 py-3 rounded-xl transition font-medium ${
        active
          ? "bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/20"
          : "text-gray-400 hover:bg-[#0F172A] hover:text-white"
      }`}
    >
      <div className="flex items-center space-x-3">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      {badge && (
        <span
          className={`${active ? "bg-white text-indigo-600" : "bg-indigo-500/20 text-indigo-400"} text-[10px] px-2 py-0.5 rounded-full font-bold`}
        >
          {badge}
        </span>
      )}
    </a>
  );
}

function StatCard({
  title,
  value,
  badge,
  badgeColor,
  iconBg,
  iconColor,
}: {
  title: string;
  value: string;
  badge: string;
  badgeColor: string;
  iconBg: string;
  iconColor: string;
}) {
  return (
    <div className="bg-[#1E293B] p-5 rounded-2xl border border-gray-800 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-gray-400 font-medium">{title}</span>
        <div className={`p-2.5 rounded-xl ${iconBg} ${iconColor}`}>
          <BarChart3 className="w-4 h-4" />
        </div>
      </div>
      <div>
        <h3 className="text-xl font-extrabold mb-1 text-white">{value}</h3>
        <p className={`text-[11px] font-semibold ${badgeColor}`}>{badge}</p>
      </div>
    </div>
  );
}

function TaskItem({
  title,
  subtitle,
  tag,
  tagColor,
  date,
}: {
  title: string;
  subtitle: string;
  tag: string;
  tagColor: string;
  date: string;
}) {
  return (
    <div className="flex items-center justify-between p-3 hover:bg-[#0F172A] rounded-xl transition border border-transparent hover:border-gray-800">
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          className="w-4 h-4 rounded bg-gray-800 text-indigo-600 focus:ring-indigo-500 border-gray-700"
        />
        <div>
          <p className="text-xs font-bold text-white">{title}</p>
          <p className="text-[10px] text-gray-400">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <span
          className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${tagColor}`}
        >
          {tag}
        </span>
        <span className="text-[11px] text-gray-400 font-medium">{date}</span>
      </div>
    </div>
  );
}

function GoalBar({
  label,
  progress,
  percentage,
  color = "bg-indigo-600",
}: {
  label: string;
  progress: string;
  percentage: number;
  color?: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5 font-medium">
        <span className="text-gray-300">{label}</span>
        <span className="text-gray-400 font-bold">{progress}</span>
      </div>
      <div className="w-full bg-[#0F172A] h-2 rounded-full overflow-hidden">
        <div
          className={`${color} h-full rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

function ProjectRow({
  title,
  img,
  progress,
  color = "bg-indigo-600",
}: {
  title: string;
  img: string;
  progress: number;
  color?: string;
}) {
  return (
    <div className="flex items-center justify-between p-2">
      <div className="flex items-center space-x-3">
        <img
          src={img}
          alt={title}
          className="w-9 h-9 rounded-xl object-cover"
        />
        <span className="text-xs font-bold text-white">{title}</span>
      </div>
      <div className="flex items-center space-x-4 w-1/3">
        <div className="w-full bg-[#0F172A] h-2 rounded-full overflow-hidden">
          <div
            className={`${color} h-full rounded-full`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <span className="text-xs font-bold text-gray-400">{progress}%</span>
      </div>
    </div>
  );
}

function TeamMember({
  name,
  role,
  status,
  statusColor,
  subText,
  img,
}: {
  name: string;
  role: string;
  status: string;
  statusColor: string;
  subText?: string;
  img: string;
}) {
  return (
    <div className="flex items-center justify-between p-2">
      <div className="flex items-center space-x-3">
        <img
          src={img}
          alt={name}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div>
          <p className="text-xs font-bold text-white">{name}</p>
          <p className="text-[10px] text-gray-400">{role}</p>
        </div>
      </div>
      <div className="flex items-center space-x-1.5">
        <span className={`w-2 h-2 rounded-full ${statusColor}`}></span>
        <span className="text-[11px] text-gray-400 font-medium">
          {subText || status}
        </span>
      </div>
    </div>
  );
}

function ChatChannel({
  name,
  unread,
  bg,
  text,
}: {
  name: string;
  unread: string;
  bg: string;
  text: string;
}) {
  return (
    <div className="flex items-center justify-between p-3 bg-[#0F172A] rounded-xl hover:bg-gray-800 transition cursor-pointer border border-gray-800">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg ${bg} ${text} font-bold text-xs`}>
          #
        </div>
        <span className="text-xs font-bold text-white">{name}</span>
      </div>
      <span className="text-[10px] text-gray-400 font-semibold">{unread}</span>
    </div>
  );
}
