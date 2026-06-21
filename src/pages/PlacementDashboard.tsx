import { useEffect, useState } from "react";
import axios from "axios";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

export default function PlacementDashboard() {

  const [data, setData] = useState<any[]>([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/placements")
      .then((response) => {

        setData(response.data.data);

      });

  }, []);

  const highestPackage =
    data.length > 0
      ? Math.max(
          ...data.map(
            (item) => item.package
          )
        )
      : 0;

  const averagePackage =
    data.length > 0
      ? (
          data.reduce(
            (sum, item) =>
              sum + item.package,
            0
          ) / data.length
        ).toFixed(2)
      : 0;

  const studentsPlaced = 450;

  return (

    <div>

      <h1>
        Placement Dashboard
      </h1>

      <h2>
        ₹{highestPackage} LPA
      </h2>

      <p>
        Highest Package
      </p>

      <h2>
        ₹{averagePackage} LPA
      </h2>

      <p>
        Average Package
      </p>

      <h2>
        {studentsPlaced}
      </h2>

      <p>
        Students Placed
      </p>

      <BarChart
        width={700}
        height={300}
        data={data}
      >
        <CartesianGrid />
        <XAxis dataKey="company" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="package" />
      </BarChart>

      <PieChart
        width={400}
        height={400}
      >
        <Pie
          data={data}
          dataKey="package"
          nameKey="company"
        />
        <Tooltip />
      </PieChart>

      <h2>
        Top Recruiters
      </h2>

      <ul>
        {
          data.map(
            (item) => (
              <li
                key={item.company}
              >
                {item.company}
              </li>
            )
          )
        }
      </ul>

    </div>

  );
}