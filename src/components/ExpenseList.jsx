function ExpenseList({ expenses, deleteExpense }) {

    return (
        <div className="expense-box">

        <h3 className="mb-4">
            Expense History
        </h3>

        {
            expenses.length === 0 ? (
            <p>No expenses added</p>
            ) : (
            expenses.map((item) => (

                <div
                key={item.id}
                className="d-flex justify-content-between align-items-center border p-3 mb-3"
                >

                <div>

                    <h5>{item.title}</h5>

                    <p>
                    {item.category}
                    </p>

                </div>

                <div>

                    <h5>
                    ₹ {item.amount}
                    </h5>

                    <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteExpense(item.id)}
                    >
                    Delete
                    </button>

                </div>

                </div>

            ))
            )
        }

        </div>
    );
}

export default ExpenseList;