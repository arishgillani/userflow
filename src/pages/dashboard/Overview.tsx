import { AlertCircle, ShieldCheck, UserCheck, Users } from "lucide-react";
import StatCard from "../../components/dashboard/StatCard";
import RecentUsers from "../../components/dashboard/RecentUsers";
import { GrowthChart } from "../../components/dashboard/Charts";
import { growth } from "../../data/mock";
import { useAuth } from "../../context/authContext";
import { displayName } from "../../lib/userDisplay";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function Overview() {
  const { user } = useAuth();
  const firstName = displayName(user).split(" ")[0];
  
  return (
    <div className="mx-auto max-w-7xl">
      <p className="text-sm text-gray-500">Hi, {firstName}</p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{greeting()}!</h1>
      <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
        <AlertCircle size={16} className="text-red-500" />
        You have 3 pending tasks you need to attend.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <StatCard icon={Users} label="Total Users" value="2,847" change="12%" color="blue" data={[20, 28, 24, 36, 32, 44, 52]} />
        <StatCard icon={UserCheck} label="Active Users" value="2,421" change="8%" color="green" data={[18, 22, 30, 26, 38, 42, 48]} />
        <StatCard icon={ShieldCheck} label="Roles" value="12" change="1%" color="purple" data={[30, 28, 34, 32, 40, 38, 46]} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">User Growth</h2>
            <span className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600">Last 6 months</span>
          </div>
          <div className="mt-4">
            <GrowthChart data={growth} />
          </div>
        </div>

        <RecentUsers />
      </div>
    </div>
  );
}

export default Overview;