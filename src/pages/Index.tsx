import { useState } from 'react';
import { Plus, CheckCircle2 } from 'lucide-react';
import { Task, TaskStatus } from '@/types/task';
import { useTasks } from '@/hooks/useTasks';
import { Button } from '@/components/ui/button';
import { SearchInput } from '@/components/task/SearchInput';
import { StatusFilter } from '@/components/task/StatusFilter';
import { SortControls } from '@/components/task/SortControls';
import { TaskList } from '@/components/task/TaskList';
import { TaskModal } from '@/components/task/TaskModal';

const Index = () => {
  const {
    tasks,
    allTasks,
    loading,
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    sortBy,
    setSortBy,
    sortOrder,
    toggleSortOrder,
    addTask,
    updateTask,
    deleteTask,
    toggleStatus,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const counts = {
    all: allTasks.length,
    pending: allTasks.filter(t => t.status === 'pending').length,
    done: allTasks.filter(t => t.status === 'done').length,
  };

  const handleOpenModal = (task?: Task) => {
    setEditingTask(task || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSubmit = async (data: { title: string; dueDate: string; status: TaskStatus }) => {
    if (editingTask) {
      await updateTask(editingTask.id, data);
    } else {
      await addTask(data);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Task Tracker</h1>
                <p className="text-sm text-muted-foreground">Stay organized, get things done</p>
              </div>
            </div>
            <Button onClick={() => handleOpenModal()} className="gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Task</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        {/* Controls */}
        <div className="space-y-4 mb-6">
          {/* Search */}
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search tasks..."
          />

          {/* Filters and Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <StatusFilter
              value={filterStatus}
              onChange={setFilterStatus}
              counts={counts}
            />
            <SortControls
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSortByChange={setSortBy}
              onToggleOrder={toggleSortOrder}
            />
          </div>
        </div>

        {/* Task List */}
        <TaskList
          tasks={tasks}
          loading={loading}
          onToggleStatus={toggleStatus}
          onEdit={handleOpenModal}
          onDelete={deleteTask}
        />
      </main>

      {/* Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        task={editingTask}
      />
    </div>
  );
};

export default Index;
