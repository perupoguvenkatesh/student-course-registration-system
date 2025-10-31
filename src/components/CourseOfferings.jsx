import React, { useState, useMemo, useEffect } from 'react';
import Card from './Card';

const CourseOfferings = ({ courseOfferings, courses, courseTypes, addCourseOffering, updateCourseOffering, deleteCourseOffering }) => {
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedTypeId, setSelectedTypeId] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingCourseId, setEditingCourseId] = useState('');
  const [editingTypeId, setEditingTypeId] = useState('');

  useEffect(() => {
    if (courses.length > 0) setSelectedCourseId(courses[0].id);
    if (courseTypes.length > 0) setSelectedTypeId(courseTypes[0].id);
  }, [courses, courseTypes]);


  const detailedOfferings = useMemo(() => {
    return courseOfferings.map(offering => {
      const course = courses.find(c => c.id === offering.courseId);
      const type = courseTypes.find(t => t.id === offering.typeId);
      return {
        ...offering,
        displayName: `${type?.name || '---'} - ${course?.name || '---'}`,
      };
    });
  }, [courseOfferings, courses, courseTypes]);

  const onSubmitAdd = (e) => {
    e.preventDefault();
    if (selectedCourseId && selectedTypeId) {
      addCourseOffering(selectedCourseId, selectedTypeId);
    } else {
        alert('Please select both a Course and a Course Type.');
    }
  };

  const startEdit = (offering) => {
    setEditingId(offering.id);
    setEditingCourseId(offering.courseId);
    setEditingTypeId(offering.typeId);
  };

  const handleUpdate = (e) => {
      e.preventDefault();
      if (editingId && editingCourseId && editingTypeId) {
          updateCourseOffering(editingId, editingCourseId, editingTypeId);
          setEditingId(null);
      }
  };
  

  return (
    <Card title="Course Offerings" color="yellow">
      <form onSubmit={onSubmitAdd} className="mb-4 space-y-2 border p-3 rounded-lg bg-yellow-50">
        <div className="flex gap-2">
            <select
              value={selectedTypeId}
              onChange={(e) => setSelectedTypeId(e.target.value)}
              className="p-2 border border-gray-300 rounded-lg w-1/2 focus:ring-yellow-500 text-sm"
              disabled={courseTypes.length === 0}
            >
              <option value="" disabled>Select Type</option>
              {courseTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="p-2 border border-gray-300 rounded-lg w-1/2 focus:ring-yellow-500 text-sm"
              disabled={courses.length === 0}
            >
              <option value="" disabled>Select Course</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>{course.name}</option>
              ))}
            </select>
        </div>
        <button type="submit" disabled={!selectedCourseId || !selectedTypeId} className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded-lg transition duration-150 w-full disabled:opacity-50 shadow-md">
          Create Offering
        </button>
      </form>

      {/* List Offerings.... */}
      <ul className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {detailedOfferings.map(offering => (
          <li key={offering.id} className="flex flex-col p-2 rounded-lg border border-yellow-300 bg-white shadow-sm">
            {editingId === offering.id ? (
                <form onSubmit={handleUpdate} className='flex flex-col gap-2 w-full'>
                    <div className='flex gap-2'>
                        <select value={editingTypeId} onChange={(e) => setEditingTypeId(e.target.value)} className="p-1 border rounded-lg flex-grow text-sm">
                            {courseTypes.map(type => (<option key={type.id} value={type.id}>{type.name}</option>))}
                        </select>
                        <select value={editingCourseId} onChange={(e) => setEditingCourseId(e.target.value)} className="p-1 border rounded-lg flex-grow text-sm">
                            {courses.map(course => (<option key={course.id} value={course.id}>{course.name}</option>))}
                        </select>
                    </div>
                    <div className='flex justify-end gap-2'>
                        <button type="submit" className="text-xs bg-green-500 text-white py-1 px-2 rounded-md">Save</button>
                        <button type="button" onClick={() => setEditingId(null)} className="text-xs bg-gray-400 text-white py-1 px-2 rounded-md">Cancel</button>
                    </div>
                </form>
            ) : (
                <div className='flex justify-between items-center'>
                    <span className="font-medium text-gray-800 text-sm">{offering.displayName}</span>
                    <div className="space-x-1">
                        <button onClick={() => startEdit(offering)} className="text-xs text-blue-600 hover:text-blue-800 p-1 rounded transition">
                            Update
                        </button>
                        <button onClick={() => deleteCourseOffering(offering.id)} className="text-xs text-red-600 hover:text-red-800 p-1 rounded transition">
                            Delete
                        </button>
                    </div>
                </div>
            )}
          </li>
        ))}
        {detailedOfferings.length === 0 && <li className="text-gray-500 text-sm p-2">No course offerings defined.</li>}
      </ul>
    </Card>
  );
};

export default CourseOfferings;