import { useState } from 'react';
import { Home } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { UserInfo } from './components/UserInfo';
import { Saved } from './components/Saved';
import { Orders } from './components/Orders';
import { Tutorials } from './components/Tutorials';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './components/ui/breadcrumb';
import { Button } from './components/ui/button';

export type ActiveSection = 'dashboard' | 'user-info' | 'saved' | 'orders' | 'tutorials';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const getSectionTitle = (section: ActiveSection): string => {
    switch (section) {
      case 'dashboard':
        return 'Dashboard';
      case 'user-info':
        return 'User Information';
      case 'saved':
        return 'Saved Designs';
      case 'orders':
        return 'Order History';
      case 'tutorials':
        return 'Tutorials';
      default:
        return 'Dashboard';
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'user-info':
        return <UserInfo />;
      case 'saved':
        return <Saved />;
      case 'orders':
        return <Orders />;
      case 'tutorials':
        return <Tutorials />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="border-b bg-card px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-medium">{getSectionTitle(activeSection)}</h1>
              <Breadcrumb className="mt-1">
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#" className="text-muted-foreground">
                      User Portal
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{getSectionTitle(activeSection)}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
            
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/'}
              className="flex items-center gap-2"
            >
              <Home className="h-4 w-4" />
              Back to Homepage
            </Button>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 p-6 bg-muted/30">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}