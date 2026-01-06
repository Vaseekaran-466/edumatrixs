import { useState } from 'react';
import { useData } from '../../context/DataContext';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';

const CourseManagement = () => {
    const { courses, addCourse, deleteCourse } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ title: '', instructor: '', description: '' });

    const columns = [
        { header: 'Course Name', accessor: 'title' },
        { header: 'Instructor', accessor: 'instructor' },
        {
            header: 'Enrollment',
            accessor: 'students',
            render: (row) => (
                <span className="bg-slate-100 px-3 py-1 rounded-md text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    {row.students?.length || 0} Members
                </span>
            )
        },
        {
            header: 'Actions',
            accessor: 'actions',
            render: (row) => (
                <button
                    onClick={() => handleDelete(row.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Course"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            )
        },
    ];

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            deleteCourse(id);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = addCourse({ ...formData, students: [] });
        if (result && result.success) {
            setIsModalOpen(false);
            setFormData({ title: '', instructor: '', description: '' });
        } else if (result && !result.success) {
            alert(result.message);
        }
    };

    return (
        <div className="animate-in fade-in duration-500">
            {/* Professional Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden text-left">
                <div className="relative z-10 text-left">
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Curriculum Center</h2>
                    <p className="text-slate-500 text-sm mt-1">Manage the available educational content and instructors.</p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="relative z-10 bg-brand-primary text-white px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest shadow-sm hover:bg-slate-800 transition-all active:scale-95"
                >
                    Add Program
                </button>
            </div>

            {/* Table Container Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-left mb-8">
                <Table columns={columns} data={courses} />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Create New Program"
            >
                <form onSubmit={handleSubmit} className="space-y-6 p-2 text-left">
                    <div>
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2 ml-1">Title</label>
                        <input
                            type="text"
                            required
                            placeholder="Course name"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-brand-accent/5 transition-all"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2 ml-1">Instructor</label>
                        <input
                            type="text"
                            required
                            placeholder="Professional name"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:bg-white focus:ring-4 focus:ring-brand-accent/5 transition-all"
                            value={formData.instructor}
                            onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2 ml-1">Description</label>
                        <textarea
                            required
                            rows="4"
                            placeholder="Detailed overview..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:bg-white transition-all resize-none"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 bg-brand-primary text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all mt-4"
                    >
                        Initialize Course
                    </button>
                </form>
            </Modal>
        </div>
    );
};

export default CourseManagement;
