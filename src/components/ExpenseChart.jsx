import {
    PieChart,
    Pie,
    Tooltip,
    Cell,
    ResponsiveContainer,
} from "recharts";

function ExpenseChart({ expenses }) {

    const categoryData = {};

    expenses.forEach((item) => {

        if(categoryData[item.category]) {

        categoryData[item.category] +=
            Number(item.amount);

        }
        else {

        categoryData[item.category] =
            Number(item.amount);

        }

    });

    const data = Object.keys(categoryData).map(
        (key) => ({
        name: key,
        value: categoryData[key],
        })
    );

    const COLORS = [
        "#0088FE",
        "#00C49F",
        "#FFBB28",
        "#FF8042",
    ];

    return (
        <div className="chart-box">

        <h3 className="text-center mb-4">
            Expense Chart
        </h3>

        <div style={{ width: "100%", height: 300 }}>

            <ResponsiveContainer>

            <PieChart>

                <Pie
                data={data}
                dataKey="value"
                outerRadius={100}
                label
                >

                {
                    data.map((entry, index) => (

                    <Cell
                        key={index}
                        fill={
                        COLORS[
                            index % COLORS.length
                        ]
                        }
                    />

                    ))
                }

                </Pie>

                <Tooltip />

            </PieChart>

            </ResponsiveContainer>

        </div>

        </div>
    );
}

export default ExpenseChart;