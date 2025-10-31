import React, { useState, useEffect } from 'react';
import CourseTypes from './components/CourseTypes';
import Courses from './components/Courses';
import CourseOfferings from './components/CourseOfferings';
import StudentRegistrations from './components/StudentRegistrations';

// It is used for generating unique IDs
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2, 5);

const initialCourseTypes = [
  { id: 'ct1', name: 'Individual' },
  { id: 'ct2', name: 'Group' },
];

const initialCourses = [
  { id: 'c1', name: 'Hindi' },
  { id: 'c2', name: 'English' },
];

const initialCourseOfferings = [
  { id: 'o1', courseId: 'c1', typeId: 'ct1' }, // Individual - Hindi
  { id: 'o2', courseId: 'c2', typeId: 'ct2' }, // Group - English
];

const initialRegistrations = [
  { id: 'r1', offeringId: 'o1', studentName: 'Alex Johnson' },
  { id: 'r2', offeringId: 'o2', studentName: 'Ben Carter' },
];


const App = () => {
  const [courseTypes, setCourseTypes] = useState(initialCourseTypes);
  const [courses, setCourses] = useState(initialCourses);
  const [courseOfferings, setCourseOfferings] = useState(initialCourseOfferings);
  const [registrations, setRegistrations] = useState(initialRegistrations);


  // COURSE TYPES...
  const addCourseType = (name) => setCourseTypes([...courseTypes, { id: generateId(), name }]);
  const updateCourseType = (id, newName) => {
    setCourseTypes(courseTypes.map(type => (type.id === id ? { ...type, name: newName } : type)));
  };
  const deleteCourseType = (id) => {
    if (courseOfferings.some(o => o.typeId === id)) {
      alert("Cannot delete: This type is used in one or more offerings.");
      return;
    }
    setCourseTypes(courseTypes.filter(type => type.id !== id));
  };

  // COURSES
  const addCourse = (name) => setCourses([...courses, { id: generateId(), name }]);
  const updateCourse = (id, newName) => {
    setCourses(courses.map(course => (course.id === id ? { ...course, name: newName } : course)));
  };
  const deleteCourse = (id) => {
    if (courseOfferings.some(o => o.courseId === id)) {
      alert("Cannot delete: This course is used in one or more offerings.");
      return;
    }
    setCourses(courses.filter(course => course.id !== id));
  };

  // COURSE OFFERINGS
  const addCourseOffering = (courseId, typeId) => {
    if (courseOfferings.some(o => o.courseId === courseId && o.typeId === typeId)) {
      alert('This exact course offering already exists!');
      return;
    }
    setCourseOfferings([...courseOfferings, { id: generateId(), courseId, typeId }]);
  };
  
  const updateCourseOffering = (id, newCourseId, newTypeId) => {
      setCourseOfferings(courseOfferings.map(offering => (offering.id === id ? { ...offering, courseId: newCourseId, typeId: newTypeId } : offering)));
  };

  const deleteCourseOffering = (id) => {
    // Also removes any student registrations for this offering
    setRegistrations(registrations.filter(reg => reg.offeringId !== id));
    setCourseOfferings(courseOfferings.filter(offering => offering.id !== id));
  };
  
  // STUDENT REGISTRATIONS
  const registerStudent = (offeringId, studentName) => {
    setRegistrations([...registrations, { id: generateId(), offeringId, studentName }]);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <h1 className="text-4xl font-extrabold text-indigo-700 mb-8 text-center border-b-4 border-indigo-300 pb-2 shadow-sm bg-white rounded-lg p-2">
        Student Course Registration
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <CourseTypes 
          courseTypes={courseTypes} 
          addCourseType={addCourseType} 
          updateCourseType={updateCourseType} 
          deleteCourseType={deleteCourseType} 
        />
        
        {/* 2. Courses */}
        <Courses 
          courses={courses} 
          addCourse={addCourse} 
          updateCourse={updateCourse} 
          deleteCourse={deleteCourse} 
        />
        
        {/* 3. Course Offerings */}
        <CourseOfferings
          courseOfferings={courseOfferings}
          courses={courses}
          courseTypes={courseTypes}
          addCourseOffering={addCourseOffering}
          updateCourseOffering={updateCourseOffering}
          deleteCourseOffering={deleteCourseOffering}
        />

        {/* 4. Student Registrations */}
        <StudentRegistrations
          courseOfferings={courseOfferings}
          courses={courses}
          courseTypes={courseTypes}
          registrations={registrations}
          registerStudent={registerStudent}
        />
      </div>
      <footer className='text-center text-sm text-gray-500 mt-8'>
        <p>Thanks for visiting site.</p>
      </footer>
    </div>
  );
};

export default App;