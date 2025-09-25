import './App.css';
import Parent from './components/Parent';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-lg w-full bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          React Fundamentals - Task 1
        </h1>
        <Parent />
      </div>
    </div>
  );
}

export default App;
