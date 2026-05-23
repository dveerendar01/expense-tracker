import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCards from "../components/SummaryCards";
import ExpenseChart from "../components/ExpenseChart";
import Footer from "../components/Footer";
import "../styles/Home.css";

function Home() {

    <h2 className="text-center mb-4">

    Welcome To Veerendar's
    Finance Dashboard

    </h2>

    const [expenses, setExpenses] = useState([]);

    useEffect(() => {

    const savedExpenses =
        JSON.parse(localStorage.getItem("expenses"));

    if(savedExpenses) {

        setTimeout(() => {
        setExpenses(savedExpenses);
        }, 0);

    }

}, []);

    useEffect(() => {

        localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
        );

    }, [expenses]);

    const addExpense = (expense) => {

        setExpenses([...expenses, expense]);

    };

    const deleteExpense = (id) => {

        const updatedExpenses =
        expenses.filter((item) => item.id !== id);

        setExpenses(updatedExpenses);

    };

    return (
        <div>

        <Navbar />

        <div className="container mt-4">

            <SummaryCards expenses={expenses} />

            <ExpenseForm addExpense={addExpense} />

            <ExpenseList
                expenses={expenses}
                deleteExpense={deleteExpense}
            />

            <ExpenseChart expenses={expenses} />

        </div>

        <Footer />
        </div>
    );
}

export default Home;
