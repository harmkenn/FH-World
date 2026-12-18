import { useEffect, useMemo, useRef, useState } from "react";
import type { City } from "../data/worldCities";

interface CitySelectProps {
  id: string;
  cities: readonly City[];
  value: string;
  onChange: (cityName: string) => void;
}

export function CitySelect({ id, cities, value, onChange }: CitySelectProps) {
  const selectedCity = useMemo(
    () => cities.find((city) => city.name === value) ?? cities[0],
    [cities, value]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredCities = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return cities;
    }
    return cities.filter((city) => city.label.toLowerCase().includes(trimmed));
  }, [cities, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function selectCity(city: City) {
    onChange(city.name);
    setIsOpen(false);
    setQuery("");
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setActiveIndex((prev) =>
        filteredCities.length > 0 ? (prev + 1) % filteredCities.length : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setActiveIndex((prev) =>
        filteredCities.length > 0
          ? (prev - 1 + filteredCities.length) % filteredCities.length
          : 0
      );
    } else if (event.key === "Enter" && isOpen) {
      event.preventDefault();
      const target = filteredCities[activeIndex];
      if (target) {
        selectCity(target);
      }
    } else if (event.key === "Escape") {
      setIsOpen(false);
      setQuery("");
      inputRef.current?.blur();
    }
  }

  return (
    <div className="city-select" ref={containerRef}>
      <div className="city-select-control">
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={`${id}-listbox`}
          aria-autocomplete="list"
          className="city-select-input"
          value={isOpen ? query : selectedCity.label}
          placeholder={selectedCity.label}
          onFocus={() => {
            setIsOpen(true);
            setQuery("");
          }}
          onChange={(event) => {
            setIsOpen(true);
            setQuery(event.target.value);
          }}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          className="city-select-toggle"
          aria-label="Toggle city options"
          tabIndex={-1}
          onClick={() => {
            if (isOpen) {
              setIsOpen(false);
              setQuery("");
            } else {
              setIsOpen(true);
              setQuery("");
              inputRef.current?.focus();
            }
          }}
        >
          ▾
        </button>
      </div>

      {isOpen && (
        <ul
          id={`${id}-listbox`}
          role="listbox"
          className="city-select-menu"
        >
          {filteredCities.length === 0 ? (
            <li className="city-select-empty">No matching cities</li>
          ) : (
            filteredCities.map((city, idx) => {
              const isSelected = city.name === value;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={city.name}
                  role="option"
                  aria-selected={isSelected}
                  className={`city-select-option${
                    isSelected ? " is-selected" : ""
                  }${isActive ? " is-active" : ""}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    selectCity(city);
                  }}
                >
                  {city.label}
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}
