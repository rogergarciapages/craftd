import { createClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { 
  User, 
  Settings, 
  Eye, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  ExternalLink,
  ChevronRight
} from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  
  if (!supabase) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold">Dashboard (Preview Mode)</h1>
        <p className="text-text-secondary mt-2">Connect Supabase to see your real dashboard.</p>
      </div>
    );
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-surface pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Welcome back, {profile.full_name?.split(' ')[0]}</h1>
            <p className="text-text-secondary">Here's what's happening with your professional profile.</p>
          </div>
          <div className="flex gap-3">
            <Link 
              href={`/u/${profile.username}`}
              className="px-4 py-2 bg-white border border-border rounded-md text-sm font-bold flex items-center gap-2 hover:bg-surface transition-colors"
            >
              <Eye size={16} /> View Profile
            </Link>
            <Link 
              href="/onboarding/basics"
              className="px-4 py-2 bg-black text-white rounded-md text-sm font-bold flex items-center gap-2 hover:bg-zinc-800 transition-colors"
            >
              <Settings size={16} /> Edit Profile
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-3 text-text-secondary mb-3">
              <TrendingUp size={18} className="text-accent" />
              <span className="text-xs font-bold uppercase tracking-wider">Hourly Rate</span>
            </div>
            <div className="text-2xl font-bold font-mono text-text-primary">
              ${profile.hourly_rate || 0}
              <span className="text-sm font-normal text-text-secondary ml-1">/ hr</span>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-3 text-text-secondary mb-3">
              <Eye size={18} className="text-blue-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Profile Views</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              247
              <span className="text-xs font-normal text-green-600 ml-2">+12%</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-3 text-text-secondary mb-3">
              <CheckCircle2 size={18} className="text-green-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Status</span>
            </div>
            <div className="text-sm font-bold text-text-primary flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Active & Public
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-3 text-text-secondary mb-3">
              <Clock size={18} className="text-purple-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Availability</span>
            </div>
            <div className="text-sm font-bold text-text-primary">
              Immediate Start
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-border flex justify-between items-center">
                <h2 className="font-bold text-text-primary">Profile Completeness</h2>
                <span className="text-xs font-bold text-accent">90%</span>
              </div>
              <div className="p-6">
                <div className="w-full bg-surface h-2 rounded-full mb-6 overflow-hidden">
                  <div className="bg-accent h-full w-[90%] rounded-full" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-green-500" />
                      <span className="text-sm font-medium">Professional bio generated</span>
                    </div>
                    <Link href="/onboarding/rate" className="text-xs font-bold text-text-secondary hover:text-text-primary uppercase tracking-wider">Review</Link>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surface rounded-lg border border-amber-100 bg-amber-50/30">
                    <div className="flex items-center gap-3">
                      <AlertCircle size={18} className="text-amber-500" />
                      <span className="text-sm font-medium">Add more portfolio projects</span>
                    </div>
                    <Link href="/onboarding/projects" className="text-xs font-bold text-accent hover:text-accent-dark uppercase tracking-wider underline">Add +</Link>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-border">
                <h2 className="font-bold text-text-primary">Recent Activity</h2>
              </div>
              <div className="divide-y divide-border">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-surface/50 transition-colors cursor-default">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center">
                        <User size={18} className="text-text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-text-primary">New link click on "Enterprise Jira Migration"</p>
                        <p className="text-[10px] text-text-secondary uppercase font-bold tracking-widest">{i} day ago • Outside Source</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-text-secondary" />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="bg-black text-white rounded-2xl p-6 shadow-xl relative overflow-hidden group">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent opacity-20 rounded-full blur-3xl group-hover:opacity-30 transition-opacity" />
              <h3 className="text-lg font-bold mb-2">Upgrade to Pro</h3>
              <p className="text-zinc-400 text-sm mb-6">Get featured placement in search results and advanced analytics.</p>
              <button className="w-full bg-white text-black py-3 rounded-md font-bold text-sm hover:bg-zinc-200 transition-colors">
                View Plans
              </button>
            </section>

            <section className="bg-white border border-border rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mx-auto mb-4 border border-border">
                <ExternalLink size={20} className="text-text-secondary" />
              </div>
              <h3 className="font-bold text-text-primary mb-1">Share Profile</h3>
              <p className="text-xs text-text-secondary mb-4">Let the world know your value.</p>
              <div className="flex gap-2">
                <input 
                  readOnly 
                  value={`craftd.io/u/${profile.username}`}
                  className="flex-1 bg-surface border border-border rounded text-[10px] px-2 py-1 font-mono text-text-secondary outline-none"
                />
                <button className="text-[10px] font-bold uppercase tracking-widest text-accent hover:text-accent-dark">Copy</button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
