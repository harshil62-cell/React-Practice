import { useState } from "react";
import "./App.css";
import { useQuery } from "@tanstack/react-query";

function App() {
  const [country, setCountry] = useState("NL");

  async function fetchCountries() {
    const response = await fetch("https://openholidaysapi.org/Countries");
    if (!response.ok) {
      throw new Error("Failed to fetch countries");
    }
    return response.json();
  }

  async function fetchPublicHolidays(countryCode) {
    const year = new Date().getFullYear();

    const params = new URLSearchParams({
      countryIsoCode: countryCode,
      languageIsoCode: "EN",
      validFrom: `${year}-01-01`,
      validTo: `${year}-12-31`,
    });

    const response = await fetch(
      `https://openholidaysapi.org/PublicHolidays?${params}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch public holidays");
    }

    return response.json();
  }

  const query = useQuery({ queryKey: ["countries"], queryFn: fetchCountries });
  const holidaysQuery = useQuery({
    queryKey: ["holidays", country],
    queryFn: () => fetchPublicHolidays(country),
  });

  return (
    <>
      {query.isPending && <p>Loading Countries ...</p>}
      {query.isError && <p>{query.error.message}</p>}
      {query.isSuccess && (
        <select value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="">Select a Country</option>
          {query.data.map((countryObj) => (
            <option key={countryObj.isoCode} value={countryObj.isoCode}>
              {countryObj.name.find((name) => name.language === "EN").text}
            </option>
          ))}
        </select>
      )}

      <br></br>

      {holidaysQuery.isPending && <p>Loading holidays list...</p>}

      {holidaysQuery.isError && <p>Something went wrong</p>}
      {holidaysQuery.isSuccess && (
        <div>
          {holidaysQuery.data.map((holiday) => (
            <div key={holiday.id}>
              <div>{holiday.name[0].text}</div>
              <p>
                {new Date(holiday.startDate).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default App;
