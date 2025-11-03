import React from "react";
import styles from "./OrderTable.module.css";

// Component to display user order in table format
export const OrderTable = ({ order }) => {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>Ordered On: {order.date.slice(0, 10)}</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total Price</th>
          </tr>
        </thead>
        {order.orders.map((val, index) => {
          return (
            <tbody key={index}>
              <tr>
                <td>{val.productTitle.slice(0, 50)}</td>
                <td>${Math.floor(val.productPrice)}</td>
                <td>{val.quantity}</td>
                <td>${Math.floor(val.quantity * val.productPrice)}</td>
              </tr>
            </tbody>
          );
        })}
        <tfoot className={styles.totalPrice}>
          <tr>
            <td colSpan={"3"} style={{ textAlign: "right" }}>
              <strong>Total Bill</strong>
            </td>
            <td>
              {" "}
              <strong>${order.totalBill}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};
