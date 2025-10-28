import { gql, useQuery } from "@apollo/client";
import { Country } from "../types";
import { Link } from "react-router-dom";
import { AddCountryForm } from "../components/AddCountryForm";
import { useEffect, useState } from "react";

const GET_COUNTRIES = gql`
  query {
    countries {
      code
      name
      emoji
      continent {
        name
      }
    }
  }
`;

export function HomePage() {
  const { loading, error, data, refetch } = useQuery<{ countries: Country[] }>(
    GET_COUNTRIES
  );
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    if (data?.countries) setCountries(data.countries);
  }, [data]);

  if (loading) return <p>Chargement des pays...</p>;
  if (error) return <p>Erreur: {error.message}</p>;

  return (
    <div className="container">
      <AddCountryForm onAdded={() => refetch()} />
      <h1>List of Countries</h1>
      <ul>
        {countries.map((country) => (
          <li
            key={country.code}
            style={{
              marginBottom: "0.5rem",
              fontSize: "1.2rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span>{country.emoji}</span>
            <Link
              to={`/country/${country.code}`}
              style={{ textDecoration: "none", color: "black" }}
            >
              {country.name}{" "}
              {country.continent ? `(${country.continent.name})` : ""}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
