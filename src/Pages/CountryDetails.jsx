import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function CountryDetails() {
  const { name } = useParams(); // ✅ get the country name from URL
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then(res => res.json())
      .then(data => setCountry(data[0]))
      .catch(err => console.error("Error fetching country details:", err));
  }, [name]);

  if (!country) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="container mx-auto p-6">
      <Link to="/" className="text-blue-500 underline mb-4 inline-block">⬅ Back</Link>
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-6 text-center">
        <img className="w-64 h-40 mx-auto object-contain mb-4" src={country.flags?.png} alt={country.name?.common} />
        <h1 className="text-3xl font-bold mb-2">{country.name?.common}</h1>
        <p className="text-gray-700">Capital: {country.capital?.[0]}</p>
        <p className="text-gray-700">Region: {country.region}</p>
        <p className="text-gray-700">Population: {country.population?.toLocaleString()}</p>
      </div>
    </div>
  );
}

export default CountryDetails;
