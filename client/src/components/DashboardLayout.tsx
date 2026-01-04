import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
    children: ReactNode;
    role: 'investor' | 'trader';
    title: string;
}

const DashboardLayout = ({ children, role, title }: LayoutProps) => {
    return (
        <div className="min-h-screen bg-darker text-white font-sans">
            <Sidebar role={role} />
            <Header title={title} />
            <main className="pl-64 pt-16 min-h-screen">
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
