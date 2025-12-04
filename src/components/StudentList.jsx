import React from 'react';

function StudentList({ students, onAdd, onEdit, onDelete, onView, onLoadStudents }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>📚 Student Results Management</h1>
          <div style={styles.buttonGroup}>
            <button onClick={onLoadStudents} style={styles.loadButton}>
              🔄 Load Students
            </button>
            <button onClick={onAdd} style={styles.addButton}>
              ➕ Add Student
            </button>
          </div>
        </div>

        {/* Empty State or Table */}
        {students.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyText}>No students loaded yet</p>
            <p style={styles.emptySubText}>Click "Load Students" to fetch data</p>
          </div>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeader}>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Section</th>
                  <th style={styles.th}>Marks</th>
                  <th style={styles.th}>Grade</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} style={styles.tableRow}>
                    <td style={styles.td}>{student.id}</td>
                    <td style={styles.td}><strong>{student.name}</strong></td>
                    <td style={styles.td}>{student.section}</td>
                    <td style={styles.td}>{student.marks}</td>
                    <td style={styles.td}>
                      <span style={getGradeStyle(student.grade)}>
                        {student.grade}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actionButtons}>
                        <button
                          onClick={() => onView(student)}
                          style={styles.viewButton}
                          title="View Details"
                        >
                          👁️
                        </button>
                        <button
                          onClick={() => onEdit(student)}
                          style={styles.editButton}
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => onDelete(student.id)}
                          style={styles.deleteButton}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper function to get grade badge style
const getGradeStyle = (grade) => {
  const baseStyle = {
    padding: '4px 12px',
    borderRadius: '12px',
    fontWeight: 'bold',
    fontSize: '14px',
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
    maxWidth: '1200px',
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    flexWrap: 'wrap',
    gap: '15px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
  },
  loadButton: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  emptyText: {
    fontSize: '20px',
    color: '#666',
    marginBottom: '10px',
  },
  emptySubText: {
    fontSize: '14px',
    color: '#999',
  },
  tableContainer: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#f8f9fa',
    borderBottom: '2px solid #dee2e6',
  },
  th: {
    padding: '12px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#495057',
  },
  tableRow: {
    borderBottom: '1px solid #dee2e6',
  },
  td: {
    padding: '12px',
    color: '#333',
  },
  actionButtons: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'center',
  },
  viewButton: {
    backgroundColor: '#17a2b8',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  editButton: {
    backgroundColor: '#ffc107',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  },
};

export default StudentList;