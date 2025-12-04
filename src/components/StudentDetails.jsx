import React from 'react';

function StudentDetails({ student, onBack }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <button onClick={onBack} style={styles.backButton}>
            ← Back
          </button>
          <h2 style={styles.title}>👤 Student Details</h2>
        </div>

        {/* Details */}
        <div style={styles.detailsContainer}>
          <div style={styles.detailRow}>
            <label style={styles.label}>Student ID:</label>
            <p style={styles.value}>{student.id}</p>
          </div>

          <div style={styles.detailRow}>
            <label style={styles.label}>Name:</label>
            <p style={styles.value}>{student.name}</p>
          </div>

          <div style={styles.detailRow}>
            <label style={styles.label}>Section:</label>
            <p style={styles.value}>{student.section}</p>
          </div>

          <div style={styles.detailRow}>
            <label style={styles.label}>Marks:</label>
            <p style={styles.value}>{student.marks} / 100</p>
          </div>

          <div style={styles.detailRow}>
            <label style={styles.label}>Grade:</label>
            <span style={getGradeStyle(student.grade)}>{student.grade}</span>
          </div>
        </div>

        {/* Back Button */}
        <button onClick={onBack} style={styles.backButtonLarge}>
          ⬅️ Back to List
        </button>
      </div>
    </div>
  );
}

// Helper function for grade badge styling
const getGradeStyle = (grade) => {
  const baseStyle = {
    display: 'inline-block',
    padding: '8px 20px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '18px',
  };

  if (grade === 'A+' || grade === 'A') {
    return { ...baseStyle, backgroundColor: '#d4edda', color: '#155724' };
  } else if (grade === 'B+' || grade === 'B') {
    return { ...baseStyle, backgroundColor: '#d1ecf1', color: '#0c5460' };
  } else if (grade === 'C') {
    return { ...baseStyle, backgroundColor: '#fff3cd', color: '#856404' };
  } else {
    return { ...baseStyle, backgroundColor: '#f8d7da', color: '#721c24' };
  }
};

// Inline Styles
const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '30px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '25px',
  },
  backButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    color: '#007bff',
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
  },
  detailsContainer: {
    marginBottom: '30px',
  },
  detailRow: {
    padding: '15px 0',
    borderBottom: '1px solid #e9ecef',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#6c757d',
    marginBottom: '5px',
  },
  value: {
    fontSize: '18px',
    fontWeight: '500',
    color: '#333',
    margin: 0,
  },
  backButtonLarge: {
    width: '100%',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
  },
};

export default StudentDetails;