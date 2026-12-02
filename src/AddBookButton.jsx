function AddBookButton({ onAddBook }) {
  const styles = {
    backgroundColor: "hsl(200, 100%, 50%)",
    color: "white",
    padding: "10px 20px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
  };

  function handleClick() {
    console.log("Added Book!");
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Submitted!");
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
      <input
        type="text"
        placeholder="Enter book title..."
        style={{ padding: "8px 12px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <input
        type="text"
        placeholder="Enter author name..."
        style={{ padding: "8px 12px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button
        type="submit"
        className="BookButton"
        style={styles}
        onClick={onAddBook}
      >
        Add Book 📚
      </button>
    </form>
  );
}

export default AddBookButton;