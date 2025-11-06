import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Loading from '../Components/Loading';

function CountryList() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [region, setRegion] = useState("All");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population")
      .then(res => res.json())
      .then(data => setCountries(data))
      .catch(err => console.error("Error fetching data:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  
  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRegion = region === "All" || country.region === region;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      
      <section className="relative bg-gradient-to-r from-blue-500 via-teal-400 to-green-400 text-white text-center py-16 px-4 shadow-md rounded-b-3xl">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
          🌍 Countries of the World
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-6 opacity-90">
          Discover countries, capitals, and cultures around the globe — all in one beautiful dashboard.
        </p>
        <p className="italic opacity-80 text-sm">“Explore. Learn. Connect.”</p>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/World_map_-_low_resolution.svg/1200px-World_map_-_low_resolution.svg.png"
          alt="world map background"
          className="absolute top-0 left-0 w-full h-full object-cover opacity-10 pointer-events-none"
        />
      </section>

      
      <div className="container mx-auto p-6">
        <div className="flex flex-col sm:flex-row justify-between mb-8 gap-4">
          <input
            type="text"
            placeholder="Search by country name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 w-full sm:w-1/2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="All">All Regions</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
          </select>
        </div>

        
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-items-center">
          {filteredCountries.map((country, index) => (
            <Link
              to={`/country/${country.name.common}`}
              key={index}
              className="bg-white p-4 w-56 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 text-center"
            >
              <img
                className="w-full h-32 object-contain rounded-md mb-3"
                src={country.flags?.png}
                alt={country.name?.common}
              />
              <h2 className="text-lg font-semibold mb-1">{country.name?.common}</h2>
              
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CountryList;
