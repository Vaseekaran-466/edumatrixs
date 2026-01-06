import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    UserCircleIcon,
    AcademicCapIcon,
    ShieldCheckIcon,
    EyeIcon,
    EyeSlashIcon,
    EnvelopeIcon,
    LockClosedIcon,
    ArrowRightIcon
} from '@heroicons/react/24/outline';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [selectedRole, setSelectedRole] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });

    const roleData = {
        student: {
            id: 101,
            name: 'Student One',
            email: 'student1@edu.com',
            role: 'student',
            color: 'from-brand-accent to-brand-accent/60',
            borderColor: 'border-brand-accent/50',
            textColor: 'text-brand-accent',
            hoverBorder: 'hover:border-brand-accent',
            icon: UserCircleIcon,
            path: '/student'
        },
        teacher: {
            id: 2,
            name: 'Jane Doe',
            email: 'teacher@edu.com',
            role: 'teacher',
            color: 'from-brand-success to-brand-success/60',
            borderColor: 'border-brand-success/50',
            textColor: 'text-brand-success',
            hoverBorder: 'hover:border-brand-success',
            icon: AcademicCapIcon,
            path: '/teacher'
        },
        admin: {
            id: 1,
            name: 'Admin User',
            email: 'admin@edu.com',
            role: 'admin',
            color: 'from-brand-primary to-brand-primary/60',
            borderColor: 'border-brand-primary/50',
            textColor: 'text-brand-primary',
            hoverBorder: 'hover:border-brand-primary',
            icon: ShieldCheckIcon,
            path: '/admin'
        }
    };

    const handleRoleSelect = (role) => {
        setSelectedRole(role);
        // Auto-fill demo credentials for selected role
        if (roleData[role]) {
            setFormData(prev => ({
                ...prev,
                email: roleData[role].email,
                password: 'demo123' // Demo password
            }));
        }
    };

    const handleLogin = async (role = selectedRole) => {
        if (!role) {
            alert('Please select a role first');
            return;
        }

        setIsLoading(true);

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const data = roleData[role];
        login(data);
        navigate(data.path);

        setIsLoading(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedRole) {
            handleLogin(selectedRole);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    return (
        <div className="min-h-screen bg-brand-background flex justify-center items-center p-4">
            <div className="bg-brand-surface border border-slate-100 w-full max-w-[440px] rounded-[32px] shadow-2xl shadow-slate-200 overflow-hidden relative">
                {/* Decorative background splashes */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-success/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

                <div className="relative p-8 sm:p-12">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-brand-accent rounded-[24px] shadow-xl shadow-brand-accent/20">
                            <AcademicCapIcon className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-4xl font-extrabold text-brand-primary tracking-tight">
                            EduMatrix
                        </h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium">
                            Professional Learning Ecosystem
                        </p>
                    </div>

                    {/* Role Selection */}
                    <div className="mb-10">
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 text-center">
                            Continue as
                        </label>
                        <div className="grid grid-cols-3 gap-4">
                            {Object.entries(roleData).map(([role, data]) => {
                                const Icon = data.icon;
                                const isSelected = selectedRole === role;
                                return (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => handleRoleSelect(role)}
                                        className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all duration-300 ${isSelected
                                            ? 'border-brand-accent bg-brand-accent/5 shadow-inner'
                                            : 'border-slate-50 bg-slate-50/50 hover:bg-slate-100/50 hover:border-slate-100'
                                            }`}
                                    >
                                        <div className={`p-2 rounded-xl mb-2 transition-all ${isSelected ? 'bg-brand-accent text-white' : 'bg-white text-slate-400 shadow-sm'}`}>
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-brand-accent' : 'text-slate-500'}`}>
                                            {role}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-4">
                            <div className="relative group">
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-brand-accent text-slate-400 transition-colors">
                                        <EnvelopeIcon className="h-5 w-5" />
                                    </div>
                                    <input
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl text-brand-primary placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-brand-accent/10 focus:border-brand-accent transition-all font-medium"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="relative group">
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Secure Password</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-brand-accent text-slate-400 transition-colors">
                                        <LockClosedIcon className="h-5 w-5" />
                                    </div>
                                    <input
                                        className="w-full pl-12 pr-12 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl text-brand-primary placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-brand-accent/10 focus:border-brand-accent transition-all font-medium"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        placeholder="Enter your password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-brand-accent transition-colors"
                                    >
                                        {showPassword ? (
                                            <EyeSlashIcon className="h-5 w-5" />
                                        ) : (
                                            <EyeIcon className="h-5 w-5" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between px-1">
                            <label className="flex items-center space-x-2 cursor-pointer group">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        name="rememberMe"
                                        checked={formData.rememberMe}
                                        onChange={handleInputChange}
                                        className="peer sr-only"
                                    />
                                    <div className="w-5 h-5 bg-slate-50 border-2 border-slate-200 rounded-lg peer-checked:bg-brand-accent peer-checked:border-brand-accent transition-all"></div>
                                    <svg className="absolute w-3.5 h-3.5 text-white left-[3px] top-[3px] opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <span className="text-sm font-bold text-slate-500 group-hover:text-brand-primary transition-colors">Keep me signed in</span>
                            </label>
                            <a
                                href="#"
                                className="text-sm text-brand-accent hover:text-brand-accent-hover transition-colors font-bold border-b-2 border-brand-accent/10 hover:border-brand-accent/30"
                            >
                                Recovery?
                            </a>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading || !selectedRole}
                            className={`w-full py-5 rounded-2xl font-bold transition-all duration-300 shadow-xl ${selectedRole
                                ? 'bg-brand-accent text-white hover:bg-brand-accent-hover shadow-brand-accent/25 hover:shadow-brand-accent/40 active:scale-[0.98]'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                                } ${isLoading ? 'opacity-80' : ''}`}
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                                    Authenticating...
                                </div>
                            ) : (
                                <div className="flex items-center justify-center gap-2">
                                    Sign In to Dashboard
                                    <ArrowRightIcon className="w-5 h-5" />
                                </div>
                            )}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-12 text-center">
                        <p className="text-xs text-slate-400 font-medium">
                            Premium Education Matrix v4.0.0
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;