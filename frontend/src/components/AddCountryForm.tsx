import { gql, useMutation, useQuery } from "@apollo/client";
import { useState } from "react";
import { Country } from "../types";

const GET_CONTINENTS = gql`
  query {
    continents {
      id
      name
    }
  }
`;

const ADD_COUNTRY = gql`
  mutation AddCountry($data: NewCountryInput!) {
    addCountry(data: $data) {
      code
      name
      emoji
      continent {
        name
      }
    }
  }
`;

function countryCodeToEmoji(code: string): string {
  if (!code) return "";
  return code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

interface Props {
  onAdded: (country: Country) => void;
}

export function AddCountryForm({ onAdded }: Props) {
  const [form, setForm] = useState({
    name: "",
    code: "",
    emoji: "",
    continent: "",
  });

  const [addCountry, { loading, error }] = useMutation(ADD_COUNTRY, {
    refetchQueries: ["GetCountries"],
  });

  const { data: continentsData, loading: continentsLoading } =
    useQuery(GET_CONTINENTS);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.code) return;

    try {
      const emojiValue = form.emoji.trim() || countryCodeToEmoji(form.code);

      const { data } = await addCountry({
        variables: {
          data: {
            name: form.name,
            code: form.code.toUpperCase(),
            emoji: emojiValue,
            continent: form.continent ? { id: Number(form.continent) } : null,
          },
        },
      });

      if (data?.addCountry) {
        onAdded(data.addCountry);
        setForm({ name: "", code: "", emoji: "", continent: "" });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "0.5rem",
        marginBottom: "2rem",
      }}
    >
      <input
        name="name"
        placeholder="Nom du pays"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="code"
        placeholder="Code (ex: FR)"
        value={form.code}
        onChange={handleChange}
      />
      <input
        name="emoji"
        placeholder="Emoji (ex: 🇫🇷)"
        value={form.emoji}
        onChange={handleChange}
      />
      <select
        name="continent"
        value={form.continent}
        onChange={(e) => setForm({ ...form, continent: e.target.value })}
      >
        <option value="">-- Choose a continent --</option>
        {continentsData?.continents.map((c: any) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <button type="submit" disabled={loading || continentsLoading}>
        {loading ? "Adding..." : "Add Country"}
      </button>

      {error && <p style={{ color: "red" }}>Error: {error.message}</p>}
    </form>
  );
}
