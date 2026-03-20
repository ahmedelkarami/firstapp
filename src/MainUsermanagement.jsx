import React, { useState, useRef, useEffect } from "react";
import { FaSearch, FaEdit, FaTrash } from "react-icons/fa"; 
import "./MainContent.css";

const initialUsers = [
  { id: 1, name: "Alice Dupont", email: "alice@example.com" },
  { id: 2, name: "Bob Martin", email: "bob@example.com" },
  { id: 3, name: "Charlie Durand", email: "charlie@example.com" },
  { id: 4, name: "David Moreau", email: "david@example.com" },


  { id: 5, name: "Eve Bernard", email: "eve@example.com" },
];

export default function MainUsermanagement() {
  const [users, setUsers] = useState(initialUsers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const nameInputRef = useRef(null);

  useEffect(() => {
    if (editingId && nameInputRef.current) {
      const input = nameInputRef.current;
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }, [editingId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    if (editingId) {
      setUsers(users.map((user) =>
        user.id === editingId ? { ...user, name: name.trim(), email: email.trim() } : user
      ));
      setEditingId(null);
    } else {
      setUsers([
        ...users,
        { id: Date.now(), name: name.trim(), email: email.trim() }
      ]);
    }

    setName("");
    setEmail("");
    setCurrentPage(1); // Reset to page 1 after adding/updating
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
    if (editingId === id) {
      handleCancelEdit();
    }
    setCurrentPage(1); // Reset to page 1 after deleting
  };

  const handleEditUser = (user) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setName("");
    setEmail("");
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <section className="users-management">
      {/* Search bar with icon */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Rechercher par nom ou email..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // Reset to page 1 when searching
          }}
        />
        <FaSearch className="search-icon" />
      </div>

      <form onSubmit={handleSubmit} className="user-form">
        <input
          type="text"
          placeholder="Nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          ref={nameInputRef}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div className="form-buttons">
          <button type="submit" className="submit-btn">
            {editingId ? "Mettre à jour" : "Ajouter"}
          </button>
          {editingId && (
            <button type="button" className="cancel-btn" onClick={handleCancelEdit}>
              Annuler
            </button>
          )}
        </div>
      </form>

      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button className="delete-btn" onClick={() => handleDeleteUser(user.id)}>
                  <FaTrash /> {/* poubelle */}
                </button>
                <button className="edit-btn" onClick={() => handleEditUser(user)}>
                  <FaEdit /> {/* crayon */}
                </button>
              </td>
            </tr>
          ))}
          {paginatedUsers.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", color: "#666" }}>
                Aucun utilisateur trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={handlePrevPage} disabled={currentPage === 1} className="pagination-btn">
          ← Précédent
        </button>
        <span className="pagination-info">
          Page {currentPage} sur {totalPages}
        </span>
        <button onClick={handleNextPage} disabled={currentPage === totalPages} className="pagination-btn">
          Suivant →
        </button>
      </div>
    </section>
  );
}
