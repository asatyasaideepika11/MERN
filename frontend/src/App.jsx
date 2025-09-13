// filepath: c:\Deepika\Projects\Web Dev Projects\Final\frontend\src\App.jsx
import { PlusIcon } from "@heroicons/react/16/solid"

function App() {
  return (
    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
      <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
      Delete Item
    </button>
  )
}

export default App