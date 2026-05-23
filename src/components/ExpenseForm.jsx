import { useState } from "react";

function ExpenseForm({ addExpense }) {

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if(
        title === "" ||
        amount === "" ||
        category === ""
        ) {
        alert("Please fill all fields");
        return;
        }

        const newExpense = {
        id: Date.now(),
        title,
        amount,
        category,
        };

        addExpense(newExpense);

        setTitle("");
        setAmount("");
        setCategory("");

    };

    return (
        <div className="card shadow p-4 mt-4">

        <h3 className="mb-4">
            Add Expense
        </h3>

        <form onSubmit={handleSubmit}>

            <input
            type="text"
            className="form-control mb-3"
            placeholder="Expense Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />

            <input
            type="number"
            className="form-control mb-3"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            />

            <select
            className="form-control mb-3"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            >

            <option value="">
                Select Category
            </option>

            <option value="Food">
                Food
            </option>

            <option value="Travel">
                Travel
            </option>

            <option value="Shopping">
                Shopping
            </option>

            <option value="Bills">
                Bills
            </option>

            <option value="Education">
                Education
            </option>

            <option value="Health">
                Health
            </option>

            <option value="Entertainment">
                Entertainment
            </option>

            </select>

            <button className="btn btn-dark">
            Add Expense
            </button>

        </form>

        </div>
    );
}

export default ExpenseForm;