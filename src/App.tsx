import React from 'react';
import ProjectScopeExplorer from './components/ProjectScopeExplorer';

const App: React.FC = () => {
  return (
    <div>
      <main className="py-8">
        <ProjectScopeExplorer />
        <div>
          <p className="text-[13px] text-text/60 mt-12 px-4 text-center max-w-3xl mx-auto">
            Disclaimer: The estimate provided by the Southleft Project Scope Explorer is for informational purposes only and is not a final quote. Actual project costs may vary based on additional details, scope changes, and specific requirements discussed during the formal proposal process.
          </p>
        </div>
      </main>
    </div>
  );
};

export default App;
