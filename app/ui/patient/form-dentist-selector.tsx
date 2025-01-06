"use client";

import React from "react";
import { FormLabel } from "@/app/components/form";
import { Button } from "@/app/components/Button";
import { DentistInfo } from "@/app/lib/definitions";
import { getAvgRating, searchDentists } from "@/app/actions/dentists";
import { useAppointmentContext } from "@/app/contexts/Appointment";
import RatingViewer from "@/app/components/RatingViewer";

type FormDentistSelectorProps = {
  id: string;
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register?: any;
  reset?: () => void;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function FormDentistSelector({
  id,
  name,
  register,
  reset,
  ...props
}: FormDentistSelectorProps) {
  const { setDentist, reset: resetAll } = useAppointmentContext();

  const [searchList, setSearchList] = React.useState<DentistInfo[]>([]);
  const [query, setQuery] = React.useState("");
  const [isFirstSearch, setIsFirstSearch] = React.useState(true);

  if (!register) {
    register = (name: string) => {
      return { name };
    };
  }

  const handleSearch = async () => {
    setIsFirstSearch(false);
    resetAll();
    if (reset) {
      reset();
    }
    const results = await searchDentists(query);
    for (const dentist of results) {
      dentist.rating = await getAvgRating(dentist._id);
    }
    setSearchList(results);
  };

  return (
    <div className={"flex flex-col gap-2"}>
      <div className={"flex flex-col sm:flex-row items-start gap-2"}>
        <div className={"flex-1"}>
          <FormLabel htmlFor={id}>Dentist</FormLabel>
        </div>
        <div className="flex items-center gap-2">
          <input
            id={id}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a dentist..."
            className="px-4 py-2 text-sm text-gray-500/80 bg-background border border-gray-500/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
            {...props}
          />
          <Button onClick={handleSearch}>Search</Button>
        </div>
      </div>
      <div className={"max-h-60 overflow-y-auto"}>
        {searchList.length > 0 ? (
          searchList.map((dentist) => (
            <div key={dentist._id} className="flex items-center gap-4 mb-2">
              <input
                type="radio"
                id={`${id}-${dentist._id}`}
                value={dentist._id}
                onInput={() => setDentist(dentist)}
                className="form-radio h-4 w-4 text-blue-600 transition"
                {...register(name)}
              />
              <label
                htmlFor={`${id}-${dentist._id}`}
                className={"flex gap-4 bg-foreground p-4 rounded-md"}
              >
                <div>
                  <div className="text-background font-medium">
                    {dentist.fullName}
                  </div>
                  <div className="text-gray-500">
                    <span className={"font-medium"}>Race: </span>
                    {dentist.race}
                  </div>
                  <RatingViewer rating={dentist.rating} />
                </div>
                <div
                  className={"flex flex-col gap-1 p-2 bg-background rounded-md"}
                >
                  <div className="text-foreground">Specialities:</div>
                  {dentist.specialties ? (
                    dentist.specialties.map((s, i) => (
                      <div key={i} className="text-gray-600/80">
                        {s.speciality}
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-500 italic">No specialities</div>
                  )}
                </div>
              </label>
            </div>
          ))
        ) : (
          <div className="text-sm text-gray-500 italic">
            {isFirstSearch ? "Search to see dentists" : "No results found"}
          </div>
        )}
      </div>
    </div>
  );
}
