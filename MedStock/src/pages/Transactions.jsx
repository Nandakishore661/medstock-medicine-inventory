
import { useMemo, useState } from "react";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Search,
  ArrowLeftRight,
  Package,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { useTransactions } from "../context/TransactionContext";

function Transactions() {
  const { transactions } = useTransactions();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch =
        transaction.medicineName
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        transaction.note?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        filterType === "All" || transaction.type === filterType;

      return matchesSearch && matchesType;
    });
  }, [transactions, searchTerm, filterType]);

  const totalIn = transactions
    .filter((item) => item.type === "IN")
    .reduce((total, item) => total + Number(item.quantity), 0);

  const totalOut = transactions
    .filter((item) => item.type === "OUT")
    .reduce((total, item) => total + Number(item.quantity), 0);

  return (
    <div className="transactions-page">
      <div className="page-header">
        <div>
          <h1>Transaction History</h1>
          <p>Track all medicine stock IN and stock OUT activities.</p>
        </div>
      </div>

      <div className="transactions-stats">
        <div className="transaction-stat-card">
          <div className="transaction-stat-icon purple">
            <ArrowLeftRight />
          </div>
          <div>
            <p>Total Transactions</p>
            <h2>{transactions.length}</h2>
          </div>
        </div>

        <div className="transaction-stat-card">
          <div className="transaction-stat-icon green">
            <TrendingUp />
          </div>
          <div>
            <p>Total Stock IN</p>
            <h2>{totalIn.toLocaleString()}</h2>
          </div>
        </div>

        <div className="transaction-stat-card">
          <div className="transaction-stat-icon orange">
            <TrendingDown />
          </div>
          <div>
            <p>Total Stock OUT</p>
            <h2>{totalOut.toLocaleString()}</h2>
          </div>
        </div>
      </div>

      <div className="transactions-table-card">
        <div className="transactions-toolbar">
          <div>
            <h2>All Transactions</h2>
            <p>Complete record of stock movements</p>
          </div>

          <div className="transactions-filters">
            <div className="transactions-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search medicine or note..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Transactions</option>
              <option value="IN">Stock IN</option>
              <option value="OUT">Stock OUT</option>
            </select>
          </div>
        </div>

        <div className="transactions-table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Medicine</th>
                <th>Transaction ID</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Date</th>
                <th>Notes</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>
                      <div className="transaction-medicine">
                        <div className="transaction-medicine-icon">
                          <Package size={18} />
                        </div>
                        <span>{transaction.medicineName}</span>
                      </div>
                    </td>

                    <td className="transaction-id">
                      #{transaction.id}
                    </td>

                    <td>
                      <span
                        className={`transaction-type ${
                          transaction.type === "IN" ? "type-in" : "type-out"
                        }`}
                      >
                        {transaction.type === "IN" ? (
                          <ArrowDownCircle size={15} />
                        ) : (
                          <ArrowUpCircle size={15} />
                        )}
                        {transaction.type === "IN" ? "Stock IN" : "Stock OUT"}
                      </span>
                    </td>

                    <td className="transaction-quantity">
                      {transaction.type === "IN" ? "+" : "-"}
                      {transaction.quantity}
                    </td>

                    <td>
                      {transaction.date
                        ? new Date(
                            transaction.date + "T00:00:00"
                          ).toLocaleDateString("en-IN")
                        : "-"}
                    </td>

                    <td>{transaction.note || "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="transactions-empty">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="transactions-footer">
          Showing {filteredTransactions.length} of {transactions.length} transactions
        </div>
      </div>
    </div>
  );
}

export default Transactions;
