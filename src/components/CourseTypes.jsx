import React, { useState } from 'react';
import Card from './Card';

const CourseTypes = ({ courseTypes, addCourseType, updateCourseType, deleteCourseType }) => {
  const [newTypeName, setNewTypeName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  //Note:trim() Removes whitespace from both ends...
  const onSubmitAdd = (e) => {
    e.preventDefault();
    if (newTypeName.trim()) {
      addCourseType(newTypeName.trim());
      setNewTypeName("");
    }
  };

  const startEdit = (type) => {
      setEditingId(type.id);
      setEditingName(type.name);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (editingName.trim() && editingId) {
      updateCourseType(editingId, editingName.trim());
      setEditingId(null);
    }
  };

  return (
    <Card title="Course Types" color="purple">
      <form onSubmit={onSubmitAdd} className="mb-4 flex gap-2">
        <input
          type="text"
          value={newTypeName}
          onChange={(e) => setNewTypeName(e.target.value)}
          placeholder="e.g., Group, Special"
          className="p-2 border border-gray-300 rounded-lg flex-grow"
        />
        <button type="submit" className="bg-purple-600  text-white py-2 px-4 font-bold rounded-lg shadow-md hover:bg-purple-700 transition duration-150">
          Create
        </button>
      </form>

      {/* List Course Types */}
      <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {courseTypes.map(type => (
          <li key={type.id} className="flex flex-col p-2 rounded-lg border border-purple-200 bg-purple-50 shadow-sm">
            {editingId === type.id ? (
              <form onSubmit={handleUpdate} className="flex flex-col gap-2">
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  className="p-1 border border-purple-400 rounded-lg focus:ring-purple-500 text-sm"
                />
                <div className='flex justify-end gap-2'>
                    <button type="submit" className="text-xs bg-green-500 hover:bg-green-600 text-white py-1 px-2 rounded-md">Save</button>
                    <button type="button" onClick={() => setEditingId(null)} className="text-xs bg-gray-400 hover:bg-gray-500 text-white py-1 px-2 rounded-md">Cancel</button>
                </div>
              </form>
            ) : (
              <div className='flex justify-between items-center'>
                <span className="font-medium text-gray-800">{type.name}</span>
                <div className="space-x-1">
                  <button onClick={() => startEdit(type)} className="text-xs text-blue-600 hover:text-blue-800 p-1 rounded transition">
                    Update
                  </button>
                  <button onClick={() => deleteCourseType(type.id)} className="text-xs text-red-600 hover:text-red-800 p-1 rounded transition">
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
        {courseTypes.length === 0 && <li className="text-gray-500 text-sm p-2">No course types defined.</li>}
      </ul>
    </Card>
  );
};

export default CourseTypes;