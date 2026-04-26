"use client";

import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import MobileNav from "@/components/MobileNav";
import { useState, useEffect, useRef } from "react";
import { createClient } from "@/utils/supabase/client";
import { type User } from "@supabase/supabase-js";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [updateMessage, setUpdateMessage] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80");
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user?.email) setEmail(user.email);
      setLoading(false);
    });
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
        setUpdateMessage("Profile picture selected. Press 'Save Changes' to apply.");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdateMessage("Updating...");
    
    // Only update what has been changed.
    const updates: any = {};
    if (email !== user?.email) updates.email = email;
    if (password) updates.password = password;

    const { error } = await supabase.auth.updateUser(updates);

    if (error) {
       setUpdateMessage(`Error: ${error.message}`);
    } else {
       setUpdateMessage("Account successfully updated!");
       setPassword(""); // clear password from field
    }
  };

  if (loading) return <div className="min-h-screen bg-background text-on-surface"></div>;
  
  if (!user) {
    return (
      <>
        <TopNav />
        <SideNav />
        <div className="min-h-screen pt-32 px-12 text-center flex flex-col items-center lg:pl-64">
           <span className="material-symbols-outlined text-6xl text-neutral-600 mb-6">lock</span>
           <h2 className="text-2xl font-bold text-white mb-2">Sign In Required</h2>
           <p className="text-neutral-400">Please sign in to access your account settings.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <TopNav />
      <SideNav />
      <MobileNav />
      
      <main className="lg:ml-64 min-h-screen pt-28 pb-20 lg:pb-0 px-8 md:px-12 xl:px-20 w-full lg:w-[calc(100%-16rem)]">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">Account Settings</h1>
          <p className="text-neutral-400 font-body">Manage your profile, preferences, and premium subscription.</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Navigation Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 flex gap-2 lg:flex-col overflow-x-auto hide-scrollbar">
            <button 
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label font-bold text-sm tracking-wide transition-all text-left whitespace-nowrap ${activeTab === "profile" ? "bg-primary/20 text-primary" : "text-neutral-400 hover:text-white hover:bg-surface-container-high"}`}
            >
              <span className="material-symbols-outlined text-[20px]">person</span>
              Profile
            </button>
            <button 
              onClick={() => setActiveTab("preferences")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label font-bold text-sm tracking-wide transition-all text-left whitespace-nowrap ${activeTab === "preferences" ? "bg-primary/20 text-primary" : "text-neutral-400 hover:text-white hover:bg-surface-container-high"}`}
            >
              <span className="material-symbols-outlined text-[20px]">tune</span>
              Preferences
            </button>
            <button 
              onClick={() => setActiveTab("subscription")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label font-bold text-sm tracking-wide transition-all text-left whitespace-nowrap ${activeTab === "subscription" ? "bg-primary/20 text-primary" : "text-neutral-400 hover:text-white hover:bg-surface-container-high"}`}
            >
              <span className="material-symbols-outlined text-[20px]">credit_card</span>
              Subscription
            </button>
          </aside>

          {/* Cards Content */}
          <div className="flex-1 space-y-8 max-w-4xl pb-24">
            
            {activeTab === "profile" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-surface-container-low border border-surface-container-high p-8 rounded-3xl shadow-xl">
                  <h3 className="text-2xl font-headline font-bold mb-8">Personal Information</h3>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-8 mb-10 pb-10 border-b border-surface-container-highest">
                    <input 
                      type="file" 
                      accept="image/*" 
                      hidden 
                      ref={fileInputRef} 
                      onChange={handleImageChange} 
                    />
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-24 h-24 rounded-full overflow-hidden border-2 border-surface-bright relative group cursor-pointer shrink-0 shadow-[0_0_20px_-5px_rgba(255,255,255,0.1)]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img alt="User profile avatar" className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" src={avatarPreview} />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                         <span className="material-symbols-outlined text-white">edit</span>
                      </div>
                    </div>
                    <div>
                      <h4 
                        onClick={() => fileInputRef.current?.click()}
                        className="text-lg font-bold mb-1 border-b-2 border-transparent hover:border-primary inline-block transition-colors cursor-pointer"
                      >
                        Avatar Profile
                      </h4>
                      <p className="text-sm text-neutral-400 font-label max-w-md">Upload a new image to personalize your account across all devices. High resolution is recommended.</p>
                      <button 
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-3 text-sm text-primary font-bold hover:underline"
                      >
                        Change Picture
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleUpdateAccount} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Email Address</label>
                        <input 
                          type="email" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-surface-container-highest border border-surface-bright rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:outline-none transition-all placeholder:text-neutral-600" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">New Password</label>
                        <input 
                          type="password" 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Leave blank to keep current"
                          className="w-full bg-surface-container-highest border border-surface-bright rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:outline-none transition-all placeholder:text-neutral-600" 
                        />
                      </div>
                    </div>
                    
                    <div className="pt-4 flex items-center justify-between">
                      <p className={`text-sm font-label ${updateMessage.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>{updateMessage}</p>
                      <button type="submit" className="bg-on-surface text-surface px-8 py-3 rounded-xl font-bold font-label hover:bg-neutral-300 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {activeTab === "preferences" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                <div className="bg-surface-container-low border border-surface-container-high p-8 rounded-3xl shadow-xl">
                  <h3 className="text-2xl font-headline font-bold mb-6">Playback Settings</h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between py-4 border-b border-surface-container-highest">
                      <div>
                        <h4 className="font-bold text-white mb-1">Autoplay Previews</h4>
                        <p className="text-sm text-neutral-400">Automatically play trailers when browsing the dashboard.</p>
                      </div>
                      <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer shadow-[0_0_15px_-3px_rgba(217,4,41,0.6)]">
                         <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between py-4">
                      <div>
                        <h4 className="font-bold text-white mb-1">Prefer 4K HDR</h4>
                        <p className="text-sm text-neutral-400">Stream in maximum quality by default when on Wi-Fi.</p>
                      </div>
                      <div className="w-12 h-6 bg-surface-container-highest rounded-full relative cursor-pointer">
                         <div className="w-4 h-4 bg-neutral-400 rounded-full absolute left-1 top-1"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-low border border-surface-container-high p-8 rounded-3xl shadow-xl">
                  <h3 className="text-2xl font-headline font-bold mb-6">Notifications</h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between py-4">
                      <div>
                        <h4 className="font-bold text-white mb-1">New Releases</h4>
                        <p className="text-sm text-neutral-400">Get notified when movies on your watchlist are available.</p>
                      </div>
                      <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer shadow-[0_0_15px_-3px_rgba(217,4,41,0.6)]">
                         <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "subscription" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-linear-to-br from-surface-container-low to-surface-container-high border border-surface-container-highest p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden group">
                  <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-1000"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-widest">Active Plan</span>
                      <span className="text-neutral-400 text-sm font-label">Renews Oct 12, 2026</span>
                    </div>
                    
                    <h3 className="text-5xl font-headline font-bold mb-4">FilmRadar <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-white">PRO</span></h3>
                    <p className="text-lg text-neutral-300 max-w-xl mb-10">Unlimited streaming in 4k HDR, spatial audio, and exclusive director-cut access to all global cinema.</p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button className="bg-surface-container-highest hover:bg-surface-bright text-white px-8 py-4 rounded-xl font-bold font-label transition-all">
                        View Billing History
                      </button>
                      <button className="text-neutral-400 hover:text-white px-8 py-4 rounded-xl font-bold font-label transition-all">
                        Change Plan
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
    </>
  );
}
