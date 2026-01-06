const AdminDashboard = () => {
    return (
        <div className="animate-in fade-in duration-500">
            <div className="mb-8 text-left">
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Admin Dashboard</h2>
                <p className="text-slate-500 text-sm mt-1">System oversight and user management control panel.</p>
            </div>

            {/* Clean Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                            <span className="font-bold text-xs uppercase">Users</span>
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">12</p>
                    <p className="text-xs text-slate-400 font-semibold mt-2 uppercase tracking-wider">Active Members</p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-brand-primary/10 rounded-lg text-brand-primary">
                            <span className="font-bold text-xs uppercase tracking-wider">Catalog</span>
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">05</p>
                    <p className="text-xs text-slate-400 font-semibold mt-2 uppercase tracking-wider">Deployed Courses</p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-green-50 rounded-lg text-green-600">
                            <span className="font-bold text-xs uppercase tracking-wider">Revenue</span>
                        </div>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">$12,400</p>
                    <p className="text-xs text-slate-400 font-semibold mt-2 uppercase tracking-wider">Fiscal Summary</p>
                </div>
            </div>

            <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-10 text-center">
                <div className="max-w-md mx-auto">
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mx-auto mb-6">
                        <div className="w-2 h-2 bg-brand-accent rounded-full animate-ping"></div>
                    </div>
                    <h4 className="text-lg font-bold text-slate-800 uppercase tracking-tight">System Initialization</h4>
                    <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                        Gathering real-time analytical data. Comprehensive performance reports will be generated as user activity increases.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
