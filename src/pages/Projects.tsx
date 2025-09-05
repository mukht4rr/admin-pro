import React, { useState } from 'react';
import { Plus, Search, Filter, Calendar, Users as UsersIcon, MoreVertical, Download } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  dueDate: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
  teamSize: number;
  dueDate: string;
  tasks: Task[];
}

const Projects: React.FC = () => {
  const [view, setView] = useState<'grid' | 'kanban'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const projects: Project[] = [
    {
      id: '1',
      name: 'Website Redesign',
      description: 'Complete overhaul of the company website',
      status: 'active',
      progress: 75,
      teamSize: 5,
      dueDate: '2024-02-15',
      tasks: [
        { id: '1', title: 'Design mockups', description: 'Create initial design concepts', status: 'done', priority: 'high', assignee: 'John Doe', dueDate: '2024-01-10' },
        { id: '2', title: 'Frontend development', description: 'Implement responsive UI', status: 'in-progress', priority: 'high', assignee: 'Sarah Wilson', dueDate: '2024-02-01' },
        { id: '3', title: 'Content migration', description: 'Move existing content', status: 'todo', priority: 'medium', assignee: 'Mike Johnson', dueDate: '2024-02-10' },
      ]
    },
    {
      id: '2',
      name: 'Mobile App',
      description: 'Native mobile application for iOS and Android',
      status: 'active',
      progress: 45,
      teamSize: 8,
      dueDate: '2024-03-30',
      tasks: [
        { id: '4', title: 'API integration', description: 'Connect to backend services', status: 'in-progress', priority: 'high', assignee: 'Alex Chen', dueDate: '2024-01-25' },
        { id: '5', title: 'User authentication', description: 'Implement login system', status: 'todo', priority: 'high', assignee: 'Emily Davis', dueDate: '2024-02-05' },
      ]
    },
    {
      id: '3',
      name: 'Analytics Dashboard',
      description: 'Internal analytics and reporting platform',
      status: 'completed',
      progress: 100,
      teamSize: 3,
      dueDate: '2024-01-15',
      tasks: [
        { id: '6', title: 'Chart implementation', description: 'Add various chart types', status: 'done', priority: 'medium', assignee: 'John Doe', dueDate: '2024-01-10' },
      ]
    },
  ];

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const allTasks = projects.flatMap(p => p.tasks);
  const todoTasks = allTasks.filter(t => t.status === 'todo');
  const inProgressTasks = allTasks.filter(t => t.status === 'in-progress');
  const doneTasks = allTasks.filter(t => t.status === 'done');

  const TaskCard: React.FC<{ task: Task }> = ({ task }) => (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-medium text-gray-900 dark:text-white text-sm">
          {task.title}
        </h4>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
          <MoreVertical size={14} />
        </button>
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
        {task.description}
      </p>
      <div className="flex items-center justify-between">
        <Badge 
          variant={task.priority === 'high' ? 'error' : task.priority === 'medium' ? 'warning' : 'secondary'}
          size="sm"
        >
          {task.priority}
        </Badge>
        <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
          <Calendar size={12} />
          <span>{task.dueDate}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Projects</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Manage your projects and track progress
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <div className="flex rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
            <button
              onClick={() => setView('grid')}
              className={`px-3 py-2 text-sm ${view === 'grid' ? 'bg-blue-500 text-white' : 'text-gray-600 dark:text-gray-400'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setView('kanban')}
              className={`px-3 py-2 text-sm ${view === 'kanban' ? 'bg-blue-500 text-white' : 'text-gray-600 dark:text-gray-400'}`}
            >
              Kanban
            </button>
          </div>
          
          <Button size="sm">
            <Plus size={16} className="mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1">
            <Input
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search size={16} />}
            />
          </div>
          
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Filter size={16} className="mr-2" />
              Status
            </Button>
            <Button variant="outline" size="sm">
              <Calendar size={16} className="mr-2" />
              Due Date
            </Button>
            <Button variant="outline" size="sm" onClick={() => exportData('csv')}>
              <Download size={16} className="mr-2" />
              Export
            </Button>
          </div>
        </div>
      </Card>

      {view === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {project.description}
                  </p>
                </div>
                <Badge 
                  variant={project.status === 'active' ? 'success' : project.status === 'completed' ? 'primary' : 'warning'}
                  size="sm"
                >
                  {project.status}
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400">Progress</span>
                    <span className="text-gray-900 dark:text-white font-medium">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                    <UsersIcon size={14} />
                    <span>{project.teamSize} members</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                    <Calendar size={14} />
                    <span>{project.dueDate}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* Kanban View */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* To Do Column */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                To Do ({todoTasks.length})
              </h3>
              <Button size="sm" variant="outline">
                <Plus size={14} />
              </Button>
            </div>
            <div className="space-y-3">
              {todoTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </Card>

          {/* In Progress Column */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                In Progress ({inProgressTasks.length})
              </h3>
              <Button size="sm" variant="outline">
                <Plus size={14} />
              </Button>
            </div>
            <div className="space-y-3">
              {inProgressTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </Card>

          {/* Done Column */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Done ({doneTasks.length})
              </h3>
              <Button size="sm" variant="outline">
                <Plus size={14} />
              </Button>
            </div>
            <div className="space-y-3">
              {doneTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Projects;