function SummaryCards({ expenses }) {

    const totalExpense = expenses.reduce(
        (total, item) =>
            total + Number(item.amount),
        0
    );

    const totalIncome = 50000;

    const balance =
        totalIncome - totalExpense;

        const today =
            "Track Your Daily Expenses Easily";

    return (

        <>

        <h4 className="mb-4 text-center">

            {today}

        </h4>

        <div className="row mb-4">

            <div className="col-md-4 mb-3">

                <div className="summary-card income-card">

                    <h4>
                        Total Income
                    </h4>

                    <h2>
                        ₹ {totalIncome}
                    </h2>

                </div>

            </div>

            <div className="col-md-4 mb-3">

                <div className="summary-card expense-card">

                    <h4>
                        Total Expenses
                    </h4>

                    <h2>
                        ₹ {totalExpense}
                    </h2>

                </div>

            </div>

            <div className="col-md-4 mb-3">

                <div className="summary-card balance-card">

                    <h4>
                        Balance
                    </h4>

                    <h2>
                        ₹ {balance}
                    </h2>

                </div>

            </div>

        </div>

        </>

    );
}

export default SummaryCards;