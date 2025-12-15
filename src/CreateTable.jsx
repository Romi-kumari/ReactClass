import React from "react";

class CreateTable extends React.Component {
  render() {
    return (
      <div>
        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Sub</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Romi</td>
              <td>Hindi</td>
              <td>85</td>
            </tr>
            <tr>
              <td>Arun</td>
              <td>English</td>
              <td>90</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
}

export default CreateTable;
