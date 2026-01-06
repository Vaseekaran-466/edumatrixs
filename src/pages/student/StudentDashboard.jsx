import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const { user } = useAuth();
    const { courses, assignments } = useData();

    const myCourses = (courses || []).filter(c => c.students && c.students.includes(user?.id));
    const myCourseIds = myCourses.map(c => c.id);
    const myAssignments = (assignments || []).filter(a => myCourseIds.includes(parseInt(a.courseId)));
    const upcomingTasks = [...myAssignments].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 3);

    return (
        <div className="animate-in fade-in duration-500">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Welcome, {user?.name.split(' ')[0]}
                </h1>
                <p className="text-slate-500 text-sm mt-1">Check your current progress and upcoming deadlines.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-lg">📚</div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Courses</h3>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">{myCourses.length}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-2">Currently Enrolled</p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-lg">⏳</div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tasks</h3>
                    </div>
                    <p className="text-3xl font-bold text-slate-800">{myAssignments.length}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-2">Pending Assignments</p>
                </div>

                <div className="bg-brand-primary p-6 rounded-xl shadow-lg shadow-brand-primary/10 border border-brand-primary">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-lg">🏆</div>
                        <h3 className="text-xs font-bold text-white/60 uppercase tracking-wider">Achievement</h3>
                    </div>
                    <p className="text-2xl font-bold text-brand-accent tracking-tight italic uppercase">Top Tier</p>
                    <p className="text-[10px] text-white/50 font-bold uppercase mt-2">Class Percentile</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-6 px-2">
                        <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Active Assignments</h2>
                        <Link to="/student/assignments" className="text-xs font-bold text-brand-primary hover:underline">View Schedule</Link>
                    </div>

                    <div className="space-y-4">
                        {upcomingTasks.length > 0 ? upcomingTasks.map(task => (
                            <div key={task.id} className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between hover:border-brand-accent/30 transition-all shadow-sm group">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center text-xl border border-slate-100">
                                        {task.type === 'quiz' ? '⚡' : '📝'}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-800 group-hover:text-brand-primary transition-colors">{task.title}</h4>
                                        <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">
                                            {myCourses.find(c => c.id === parseInt(task.courseId))?.title || 'General Course'}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-red-500 font-bold uppercase">{Math.ceil((new Date(task.dueDate) - new Date()) / (1000 * 60 * 60 * 24))} Days Left</p>
                                </div>
                            </div>
                        )) : (
                            <div className="bg-slate-50 rounded-2xl p-12 text-center border border-dashed border-slate-200">
                                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">No active tasks</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-1 space-y-6">
                    <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight px-2">Navigation</h2>
                    <div className="space-y-3">
                        <Link to="/student/courses" className="bg-white p-5 rounded-xl border border-slate-200 flex items-center gap-4 hover:shadow-md transition-all shadow-sm">
                            <span className="text-2xl">🎥</span>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-slate-800">Classroom</span>
                                <span className="text-[10px] text-slate-400 font-medium tracking-tight">Access course materials</span>
                            </div>
                        </Link>
                        <Link to="/student/progress" className="bg-white p-5 rounded-xl border border-slate-200 flex items-center gap-4 hover:shadow-md transition-all shadow-sm">
                            <span className="text-2xl">📈</span>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-slate-800">My Grades</span>
                                <span className="text-[10px] text-slate-400 font-medium tracking-tight">Track your performance</span>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
