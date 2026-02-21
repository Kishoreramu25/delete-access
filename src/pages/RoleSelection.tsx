import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const RoleSelection: React.FC = () => {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState<'public' | 'official'>('public');

    const handleContinue = () => {
        // Navigate to Auth page and pass the role in state
        navigate('/auth', { state: { role: selectedRole } });
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col items-center justify-center overflow-x-hidden font-display px-6">


            {/* Main Content */}
            <main className="w-full max-w-md flex flex-col gap-6">
                <div className="mb-2 text-center">
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Who are you?</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Select your profile to continue to the dashboard.</p>
                </div>

                <div className="space-y-4">
                    <label
                        className={cn(
                            "relative flex items-center justify-between p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 group",
                            selectedRole === 'public'
                                ? "border-primary bg-primary/5"
                                : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50"
                        )}
                        onClick={() => setSelectedRole('public')}
                    >
                        <input type="radio" name="role" value="public" className="hidden" checked={selectedRole === 'public'} readOnly />
                        <div className="flex items-center gap-4">
                            <div className={cn(
                                "size-12 rounded-lg flex items-center justify-center transition-colors",
                                selectedRole === 'public' ? "bg-primary/20 text-primary" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                            )}>
                                <span className="material-symbols-outlined text-3xl">person</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg font-bold text-slate-900 dark:text-white">Public User</span>
                                <span className="text-sm text-slate-500 dark:text-slate-400">Report crimes & access resources</span>
                            </div>
                        </div>
                        <div className={cn(
                            "size-6 rounded-full border-2 flex items-center justify-center transition-all",
                            selectedRole === 'public' ? "border-primary bg-primary" : "border-slate-300 dark:border-slate-700"
                        )}>
                            <span className={cn("material-symbols-outlined text-white text-sm transition-transform", selectedRole === 'public' ? "scale-100" : "scale-0")}>check</span>
                        </div>
                    </label>

                    <label
                        className={cn(
                            "relative flex items-center justify-between p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 group",
                            selectedRole === 'official'
                                ? "border-primary bg-primary/5"
                                : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50"
                        )}
                        onClick={() => setSelectedRole('official')}
                    >
                        <input type="radio" name="role" value="official" className="hidden" checked={selectedRole === 'official'} readOnly />
                        <div className="flex items-center gap-4">
                            <div className={cn(
                                "size-12 rounded-lg flex items-center justify-center transition-colors",
                                selectedRole === 'official' ? "bg-primary/20 text-primary" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                            )}>
                                <span className="material-symbols-outlined text-3xl">admin_panel_settings</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg font-bold text-slate-900 dark:text-white">Cyber Official</span>
                                <span className="text-sm text-slate-500 dark:text-slate-400">Investigate reports & manage cases</span>
                            </div>
                        </div>
                        <div className={cn(
                            "size-6 rounded-full border-2 flex items-center justify-center transition-all",
                            selectedRole === 'official' ? "border-primary bg-primary" : "border-slate-300 dark:border-slate-700"
                        )}>
                            <span className={cn("material-symbols-outlined text-white text-sm transition-transform", selectedRole === 'official' ? "scale-100" : "scale-0")}>check</span>
                        </div>
                    </label>
                </div>

                {/* Get Started Button */}
                <button
                    onClick={handleContinue}
                    className="w-full mt-2 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
                >
                    Get Started
                </button>

                <div className="flex gap-6 justify-center">
                    <a href="#" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Help Center</a>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                    <a href="#" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">App Language: Your Mothertongue</a>
                </div>
                <p className="text-[11px] text-slate-400 dark:text-slate-600 mt-1 text-center">
                    By continuing, you agree to the CyberShield <br />
                    <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>.
                </p>
            </main>

            {/* Indicator */}
            <div className="h-1.5 w-32 bg-slate-300 dark:bg-slate-800 rounded-full mx-auto mt-6"></div>
        </div>
    );
};

export default RoleSelection;
