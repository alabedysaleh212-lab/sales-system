import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/employees');
      const data = await response.json();
      setEmployees(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching employees:', error);
      setLoading(false);
    }
  };

  const handleEdit = (employeeId) => {
    navigate(`/data-entry/${employeeId}`);
  };

  const handleViewDetails = (employeeId) => {
    navigate(`/employee/${employeeId}`);
  };

  const handleAddNew = () => {
    navigate('/data-entry');
  };

  if (loading) {
    return <div style={{ padding: 20, textAlign: 'center' }}>⏳ جاري تحميل البيانات...</div>;
  }

  return (
    <div style={{ padding: 20, direction: 'rtl' }}>
      <h2>📋 قائمة الموظفين</h2>
      
      <button 
        onClick={handleAddNew}
        style={{
          padding: '10px 20px',
          backgroundColor: '#2e86de',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginBottom: 20
        }}
      >
        ➕ إضافة موظف جديد
      </button>

      {employees.length === 0 ? (
        <p>لا توجد بيانات</p>
      ) : (
        employees.map(employee => (
          <div key={employee.id} style={{ 
            border: '1px solid #ddd', 
            padding: 15, 
            marginBottom: 10,
            borderRadius: 5,
            backgroundColor: '#f9f9f9'
          }}>
            <h3>{employee.full_name || 'بدون اسم'}</h3>
            <p>الرقم العسكري: {employee.military_number || '—'}</p>
            <p>الرتبة: {employee.rank_title || '—'}</p>
            <p>الفرع: {employee.branch || '—'}</p>
            
            <div style={{ marginTop: 10 }}>
              <button 
                onClick={() => handleEdit(employee.id)}
                style={{
                  padding: '8px 15px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  marginRight: 10
                }}
              >
                ✏️ تعديل
              </button>
              
              <button 
                onClick={() => handleViewDetails(employee.id)}
                style={{
                  padding: '8px 15px',
                  backgroundColor: '#17a2b8',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
              >
                👀 عرض التفاصيل
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default EmployeeList;