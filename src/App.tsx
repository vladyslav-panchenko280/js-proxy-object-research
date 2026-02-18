import { useState, useCallback, useEffect } from 'react';
import { ContentTable } from './study-cases/explicit-wrapper-table/content-table';
import { ContentTableWithProxy } from './study-cases/proxy-pattern-table/content-table';
import { generateMockData } from './mock-data';
import { TaskItem } from './types';

const ITEMS_COUNT = 500;

function App() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadData = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      const newData = generateMockData(ITEMS_COUNT);
      setTasks(newData);
      setIsLoading(false);
    }, 300);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleView = useCallback((assigneeId: string, taskId: string) => {
    console.log('View:', { assigneeId, taskId });
  }, []);

  const handleStart = useCallback((id: string) => {
    console.log('Start:', id);
  }, []);

  const handleComplete = useCallback((id: string) => {
    console.log('Complete:', id);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-100 p-4">
      <header className="mb-4 flex-shrink-0 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Proxy Pattern Study Case
        </h1>
        <p className="text-gray-600 text-sm">
          Compare: Original table (left) vs Proxy pattern (right). Check console for logs.
        </p>
      </header>

      {/* Two tables side by side */}
      <div className="flex-1 min-h-0 grid grid-cols-2 gap-4 overflow-hidden">
        {/* Original Table */}
        <div className="min-h-0 overflow-hidden">
          <ContentTable
            tasks={tasks}
            isLoading={isLoading}
            onView={handleView}
            onStart={handleStart}
            onComplete={handleComplete}
          />
        </div>

        {/* Table with Proxy Pattern */}
        <div className="min-h-0 overflow-hidden">
          <ContentTableWithProxy
            tasks={tasks}
            isLoading={isLoading}
            onView={handleView}
            onStart={handleStart}
            onComplete={handleComplete}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
