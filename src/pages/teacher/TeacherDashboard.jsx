const TeacherDashboard = () => {
    return (
        <div className="animate-in fade-in duration-500">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Teacher Dashboard</h2>
                <p className="text-slate-500 text-sm mt-1">Manage your academic workflows and student interactions.</p>
            </div>

            {/* Simple Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                            <span className="font-bold text-xs">COURSES</span>
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">03</p>
                    <p className="text-xs text-slate-400 font-semibold mt-2 uppercase tracking-wider">Active Modules</p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-brand-accent/10 rounded-lg text-brand-accent">
                            <span className="font-bold text-xs uppercase">Pending</span>
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">15</p>
                    <p className="text-xs text-slate-400 font-semibold mt-2 uppercase tracking-wider">Awaiting Review</p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                            <span className="font-bold text-xs">STUDENTS</span>
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">45</p>
                    <p className="text-xs text-slate-400 font-semibold mt-2 uppercase tracking-wider">Enrolled Members</p>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Engagement Chart Section */}
                <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
                    <div className="mb-6">
                        <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Classroom Activity</h4>
                        <p className="text-xs text-slate-400 font-semibold mt-1 uppercase">Weekly Engagement Levels</p>
                    </div>
                    <div className="h-40 flex items-end gap-3 px-4">
                        {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                            <div key={i} className="flex-1 bg-slate-100 rounded-t-lg relative group">
                                <div style={{ height: `${h}%` }} className="bg-brand-primary rounded-t-lg transition-all duration-500 group-hover:opacity-80"></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 px-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                            <span key={d} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{d}</span>
                        ))}
                    </div>
                </div>

                {/* Simplified Alerts Section */}
                <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                    <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight mb-6">Recent Alerts</h4>
                    <div className="space-y-4">
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 flex-shrink-0"></div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">Content Synchronization Error</p>
                                <p className="text-[11px] text-slate-500 mt-1">Failed to upload resources for Module 03.</p>
                            </div>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">Database Optimization Complete</p>
                                <p className="text-[11px] text-slate-500 mt-1">Weekly system maintenance successfully executed.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
