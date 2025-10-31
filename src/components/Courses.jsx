import React, { useState } from 'react';
import Card from './Card'; // Assuming a reusable card component (see section 6)

const Courses = ({ courses, addCourse, updateCourse, deleteCourse }) => {
  const [newCourseName, setNewCourseName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (newCourseName.trim()) {
      addCourse(newCourseName.trim());
      setNewCourseName('');
    }
  };

  const startEdit = (course) => {
      setEditingId(course.id);
      setEditingName(course.name);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (editingName.trim() && editingId) {
      updateCourse(editingId, editingName.trim());
      setEditingId(null);
    }
  };

  return (
    <Card title="Courses" color="green">
      {/* Create New Course */}
      <form onSubmit={handleAdd} className="mb-4 flex gap-2">
        <input
          type="text"
          value={newCourseName}
          onChange={(e) => setNewCourseName(e.target.value)}
          placeholder="e.g., Math, Science"
          className="p-2 border border-gray-300 rounded-lg flex-grow focus:ring-green-500"
        />
        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition duration-150 shadow-md">
          Create
        </button>
      </form>

      {/* List Courses */}
      <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {courses.map(course => (
          <li key={course.id} className="flex flex-col p-2 rounded-lg border border-green-200 bg-green-50 shadow-sm">
            {editingId === course.id ? (
              <form onSubmit={handleUpdate} className="flex flex-col gap-2">
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  className="p-1 border border-green-400 rounded-lg focus:ring-green-500 text-sm"
                />
                <div className='flex justify-end gap-2'>
                    <button type="submit" className="text-xs bg-green-500 hover:bg-green-600 text-white py-1 px-2 rounded-md">Save</button>
                    <button type="button" onClick={() => setEditingId(null)} className="text-xs bg-gray-400 hover:bg-gray-500 text-white py-1 px-2 rounded-md">Cancel</button>
                </div>
              </form>
            ) : (
              <div className='flex justify-between items-center'>
                <span className="font-medium text-gray-800">{course.name}</span>
                <div className="space-x-1">
                  <button onClick={() => startEdit(course)} className="text-xs text-blue-600 hover:text-blue-800 p-1 rounded transition">
                    Update
                  </button>
                  <button onClick={() => deleteCourse(course.id)} className="text-xs text-red-600 hover:text-red-800 p-1 rounded transition">
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
        {courses.length === 0 && <li className="text-gray-500 text-sm p-2">No courses defined.</li>}
      </ul>
    </Card>
  );
};

export default Courses;