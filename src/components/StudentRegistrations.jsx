import React, { useState, useMemo, useEffect } from 'react';
import Card from './Card';

const StudentRegistrations = ({ courseOfferings, courses, courseTypes, registrations, registerStudent }) => {
  const [filterTypeId, setFilterTypeId] = useState('');
  const [selectedOfferingId, setSelectedOfferingId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [viewOfferingId, setViewOfferingId] = useState('');

  //Detailed Offerings (Combining data)
  const detailedOfferings = useMemo(() => {
    return courseOfferings.map(offering => {
      const course = courses.find(c => c.id === offering.courseId);
      const type = courseTypes.find(t => t.id === offering.typeId);
      return {
        ...offering,
        displayName: `${type?.name || '---'} - ${course?.name || '---'}`,
        courseTypeId: type?.id, 
      };
    });
  }, [courseOfferings, courses, courseTypes]);
  
  //Filtered Offerings (Filtering by type)
  const availableOfferings = useMemo(() => {
      if (!filterTypeId) return detailedOfferings;
      return detailedOfferings.filter(offering => offering.courseTypeId === filterTypeId);
  }, [detailedOfferings, filterTypeId]);

  //Update selectors when offerings list changes
  useEffect(() => {
    if (availableOfferings.length > 0) {
      setSelectedOfferingId(availableOfferings[0].id);
      setViewOfferingId(availableOfferings[0].id);
    } else {
      setSelectedOfferingId('');
      setViewOfferingId('');
    }
  }, [availableOfferings]);

  //List of students for the selected viewing offering
  const studentsForSelectedOffering = useMemo(() => {
    return registrations.filter(reg => reg.offeringId === viewOfferingId);
  }, [registrations, viewOfferingId]);

  const handleRegister = (e) => {
    e.preventDefault();
    if (studentName.trim() && selectedOfferingId) {
      registerStudent(selectedOfferingId, studentName.trim());
      setStudentName('');
    }
  };

  return (
    <Card title="Student Registrations" color="indigo">
      {/* Registration Form to register... */}
      <form onSubmit={handleRegister} className="mb-6 space-y-2 border p-3 rounded-lg bg-indigo-50">
        <h4 className="font-semibold text-lg text-indigo-600">Register Student</h4>
        <input
          type="text"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Student Name"
          className="p-2 border border-gray-300 rounded-lg w-full focus:ring-indigo-500 text-sm"
        />
        <select
          value={selectedOfferingId}
          onChange={(e) => setSelectedOfferingId(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg w-full focus:ring-indigo-500 text-sm"
          disabled={availableOfferings.length === 0}
        >
          {availableOfferings.map(offering => (
            <option key={offering.id} value={offering.id}>{offering.displayName}</option>
          ))}
          {availableOfferings.length === 0 && <option value="" disabled>No offerings available</option>}
        </select>
        <button type="submit" disabled={!selectedOfferingId || !studentName.trim()} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition duration-150 w-full disabled:opacity-50 shadow-md">
          Register
        </button>
      </form>

      {/* Filter and List Students */}
      <div className='mb-4 space-y-2'>
        <h4 className="font-semibold text-lg text-gray-700 border-t pt-4">View Registrations</h4>
        
        {/* Course Type Filter */}
        <label className='block text-sm font-medium text-gray-600'>1. Filter by Type:</label>
        <select
          value={filterTypeId}
          onChange={(e) => setFilterTypeId(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg w-full focus:ring-blue-500 text-sm"
        >
          <option value="">All Course Types</option>
          {courseTypes.map(type => (
            <option key={type.id} value={type.id}>{type.name}</option>
          ))}
        </select>

        {/* Course Offering Selector (Filtered) */}
        <label className='block text-sm font-medium text-gray-600'>2. Select Offering to View:</label>
        <select
          value={viewOfferingId}
          onChange={(e) => setViewOfferingId(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg w-full focus:ring-blue-500 text-sm"
          disabled={availableOfferings.length === 0}
        >
          {availableOfferings.map(offering => (
            <option key={offering.id} value={offering.id}>{offering.displayName}</option>
          ))}
          {availableOfferings.length === 0 && <option value="" disabled>No offerings match filter</option>}
        </select>
      </div>

      {/*Registered Students List*/}
      <div className="max-h-52 overflow-y-auto border p-2 rounded-lg">
        <p className='text-sm font-bold mb-2 text-indigo-700'>
            Registered Students ({studentsForSelectedOffering.length})
        </p>
        <ul className="space-y-1">
          {studentsForSelectedOffering.length > 0 ? (
            studentsForSelectedOffering.map(reg => (
              <li key={reg.id} className="bg-gray-100 p-1 px-2 rounded text-sm flex justify-between items-center">
                {reg.studentName}
              </li>
            ))
          ) : (
            <li className="text-gray-500 text-sm p-1">No students found for this selection.</li>
          )}
        </ul>
      </div>
    </Card>
  );
};

export default StudentRegistrations;