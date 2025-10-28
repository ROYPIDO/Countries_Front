import { gql, useQuery } from "@apollo/client";
import { useParams, Link } from "react-router-dom";
import { Country } from "../types";

const GET_COUNTRY = gql`
  query GetCountry($code: String!) {
    country(code: $code) {
      name
      code
      emoji
      continent {
        name
      }
    }
  }
`;

export function CountryDetail() {
  const { code } = useParams();
  const { loading, error, data } = useQuery<{ country: Country }>(GET_COUNTRY, {
    variables: { code },
  });

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error.message}</p>;
  if (!data?.country) return <p>Pays introuvable.</p>;

  const { country } = data;

  return (
    <div style={{ padding: "2rem" }}>
      <Link to="/">← Retour à la liste</Link>
      <h1>
        {country.emoji} {country.name}
      </h1>
      <p>
        <strong>Code :</strong> {country.code}
      </p>
      <p>
        <strong>Continent :</strong>{" "}
        {country.continent ? country.continent.name : "Inconnu"}
      </p>
    </div>
  );
}
