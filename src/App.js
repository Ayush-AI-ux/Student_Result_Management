import React, { useState } from 'react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentDetails from './components/StudentDetails';
import studentService from './services/studentService';

function App() {
  // State Management
  const [students, setStudents] = useState([]);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'form', 'details'
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [error, setError] = useState('');

  // Load all students from JSON Server
  const handleLoadStudents = async () => {
    try {
      setError('');
      const data = await studentService.getAllStudents();
      setStudents(data);
      alert('✅ Students loaded successfully!');
    } catch (err) {
      const errorMsg = 'Failed to load students. Make sure JSON Server is running on port 3001.';
      setError(errorMsg);
      alert('❌ ' + errorMsg);
    }
  };

  // Open Add Student Form
  const handleAddStudent = () => {
    setSelectedStudent(null);
    setCurrentView('form');
  };

  // Open Edit Student Form
  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setCurrentView('form');
  };

  // Open Student Details View
  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setCurrentView('details');
  };

  // Submit Form (Add or Update)
  const handleFormSubmit = async (formData) => {
    try {
      setError('');
      if (selectedStudent) {
        // Update existing student
        await studentService.updateStudent(selectedStudent.id, formData);
        alert('✅ Student updated successfully! Click "Load Students" to see changes.');
      } else {
        // Add new student
        await studentService.addStudent(formData);
        alert('✅ Student added successfully! Click "Load Students" to see the new student.');
      }
      setCurrentView('list');
      setSelectedStudent(null);
    } catch (err) {
      const errorMsg = 'Failed to save student.';
      setError(errorMsg);
      alert('❌ ' + errorMsg);
    }
  };

  // Delete Student
  const handleDeleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      '⚠️ Are you sure you want to delete this student?'
    );
    if (confirmDelete) {
      try {
        setError('');
        await studentService.deleteStudent(id);
        alert('✅ Student deleted successfully! Click "Load Students" to refresh the list.');
      } catch (err) {
        const errorMsg = 'Failed to delete student.';
        setError(errorMsg);
        alert('❌ ' + errorMsg);
      }
    }
  };

  // Cancel and go back to list
  const handleCancel = () => {
    setCurrentView('list');
    setSelectedStudent(null);
  };

  return (
    <div style={styles.app}>
      {/* Error Message */}
      {error && (
        <div style={styles.errorContainer}>
          <div style={styles.errorBox}>
            ⚠️ {error}
          </div>
        </div>
      )}

      {/* Conditional Rendering based on current view */}
      {currentView === 'list' && (
        <StudentList
          students={students}
          onAdd={handleAddStudent}
          onEdit={handleEditStudent}
          onDelete={handleDeleteStudent}
          onView={handleViewStudent}
          onLoadStudents={handleLoadStudents}
        />
      )}

      {currentView === 'form' && (
        <StudentForm
          student={selectedStudent}
          onSubmit={handleFormSubmit}
          onCancel={handleCancel}
        />
      )}

      {currentView === 'details' && selectedStudent && (
        <StudentDetails student={selectedStudent} onBack={handleCancel} />
      )}
    </div>
  );
}

// Inline Styles
const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  errorContainer: {
    maxWidth: '1200px',
    margin: '0 auto 20px auto',
    padding: '0 20px',
  },
  errorBox: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid #f5c6cb',
    fontSize: '14px',
  },
};

export default App;