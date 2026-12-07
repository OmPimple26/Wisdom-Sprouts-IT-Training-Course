import { useState } from "react";

function Students({ students, setStudents }) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    enrollment: "",
    admission: "",
    image: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files[0];

      if (file) {
        if (!file.type.startsWith("image/")) {
          alert("Please select a valid image.");
          e.target.value = "";
          return;
        }

        if (file.size > 2 * 1024 * 1024) {
          alert("Image size should be less than 2MB.");
          e.target.value = "";
          return;
        }

        const reader = new FileReader();

        reader.onloadend = () => {
          setFormData((prev) => ({
            ...prev,
            image: reader.result,
          }));
        };

        reader.readAsDataURL(file);
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editId ? { ...formData, id: editId } : student,
        ),
      );

      alert("Student updated successfully!");
    } else {
      const newStudent = {
        ...formData,
        id: Date.now(),
      };

      setStudents([...students, newStudent]);

      alert("Student added successfully!");
    }

    setFormData(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      enrollment: student.enrollment,
      admission: student.admission,
      image: student.image || "",
    });

    setEditId(student.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (confirmDelete) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()) ||
      student.enrollment.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="students-content">
      <div className="student-header">
        <h3>Students List</h3>

        <div className="student-actions">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => {
              setFormData(emptyForm);
              setEditId(null);
              setShowForm(true);
            }}
          >
            + ADD NEW STUDENT
          </button>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Photo</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Enrol Number</th>
              <th>Date of Admission</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>
                    {student.image ? (
                      <img
                        src={student.image}
                        alt={student.name}
                        className="student-image"
                      />
                    ) : (
                      <div className="student-avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </td>

                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.enrollment}</td>
                  <td>{student.admission}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(student)}
                      title="Edit student"
                    >
                      ✎
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student.id)}
                      title="Delete student"
                    >
                      🗑︎
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-data">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="student-modal">
            <h3>{editId !== null ? "Edit Student" : "Add New Student"}</h3>

            <form onSubmit={handleSubmit}>
              <label>Student Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter student name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <label>Enrollment Number</label>
              <input
                type="text"
                name="enrollment"
                placeholder="Enter enrollment number"
                value={formData.enrollment}
                onChange={handleChange}
                required
              />

              <label>Date of Admission</label>
              <input
                type="date"
                name="admission"
                value={formData.admission}
                onChange={handleChange}
                required
              />

              <label>Student Photo</label>

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
              />

              {formData.image && (
                <div className="image-preview">
                  <p>Image Preview:</p>

                  <img
                    src={formData.image}
                    alt="Student Preview"
                    className="preview-image"
                  />

                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        image: "",
                      })
                    }
                  >
                    Remove Image
                  </button>
                </div>
              )}

              <div className="modal-buttons">
                <button type="submit">
                  {editId !== null ? "Update Student" : "Add Student"}
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;
