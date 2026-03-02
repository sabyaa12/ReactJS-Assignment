import axios from "axios";

export async function getEmployees() {
  try {
    const response = await axios.post(
      "https://backend.jotish.in/backend_dev/gettabledata.php",
      { username: "test", password: "123456" }
    );
    const rows = response.data?.TABLE_DATA?.data ?? [];
    return rows.map(([name, designation, city, id, joiningDate, salary]) => ({
      name,
      designation,
      city,
      id,
      joiningDate,
      salary: Number(String(salary).replace(/[$,]/g, '')),
    }));
  } catch (error) {
    console.error(error);
    return [];
  }
}
