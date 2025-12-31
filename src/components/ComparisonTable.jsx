import React from "react";

const ComparisonTable = () => {
  return (
    <section className="comparison">
      <h2>Plan Comparison</h2>

      <table>
        <thead>
          <tr>
            <th>Features</th>
            <th>Basic</th>
            <th>Standard</th>
            <th>Premium</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Users</td>
            <td>1</td>
            <td>5</td>
            <td>Unlimited</td>
          </tr>
          <tr>
            <td>Projects</td>
            <td>5</td>
            <td>20</td>
            <td>Unlimited</td>
          </tr>
          <tr>
            <td>Support</td>
            <td>Email</td>
            <td>Priority</td>
            <td>24/7</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

export default ComparisonTable;
