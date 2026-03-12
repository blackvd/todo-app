import logo from './logo.svg';
import './App.css';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <div className="min-h-screen bg-[#f5f1eb] px-8 py-12">
    <div className="max-w-2xl mx-auto">
      {/* Titre */}
        <h1 className="text-5xl font-black text-gray-900 mb-8">Today</h1>

        {/* Composant ajout de tâche */}
        <AddTask />

        {/* Liste des tâches */}
        <ListTask />
    </div>
    </div>
  );
}

export default App;
