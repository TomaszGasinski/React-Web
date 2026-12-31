"use client";

import {useState} from "react";
import "./lista1.css";

// React: Lista nr 1 — strona pod adresem /lista-1.
// Formularz danych studenta (8 pól) z przyciskiem "Wyślij", który zapisuje dane do pliku JSON we wskazanej lokalizacji i czyści formularz.


// Interfejs z danymi studenta:
interface StudentForm {
    name: string;
    surname: string;
    indexNumber: string;
    email: string;
    yearOfStudy: number;
    birthMonth: string;
    favouriteColor: string;
    favouriteSport: string[];
}

const YEAR = [1, 2, 3, 4, 5];
const MONTH = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"]
const SPORTS = ["Piłka nożna", "Koszykówka", "Siatkówka", "Tenis", "Pływanie"];

// Początkowy stan formularza:
const INITIAL_STUDENT_FORM: StudentForm = {
    name: "",
    surname: "",
    indexNumber: "",
    email: "",
    yearOfStudy: 1,
    birthMonth: "styczeń",
    favouriteColor: "#ffffff",
    favouriteSport: [],
};


// Podstawowe pole wyboru:
interface FormInputFieldProps {
    label: string;
    type?: string;
    placeholder?: string;
    value: string;
    onChange: (newValue: string) => void;
}

function FormInputField({label, type = "text", placeholder, value, onChange}: FormInputFieldProps) {
    return (
        <div className="field">
            <label>{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                required
            />
        </div>
    );
}



type SaveFilePickerWindow = Window & {
    showSaveFilePicker?: (options: {
        suggestedName: string;
        types: { description: string; accept: Record<string, string[]> }[];
    }) => Promise<{
        createWritable: () => Promise<{
            write: (data: string) => Promise<void>;
            close: () => Promise<void>;
        }>;
    }>;
};

export default function FirstListPage() {
    const [form, setForm] = useState<StudentForm>(INITIAL_STUDENT_FORM);

    const handleToggleSport = (sport: string)=> {
        setForm((prev) => {
            const isSelected = prev.favouriteSport.includes(sport);
            const updatedSports = isSelected ? prev.favouriteSport.filter((item) => item !== sport) : [...prev.favouriteSport, sport];

            return {
                ...prev,
                favouriteSport: updatedSports
            };
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const jsonContent = JSON.stringify(form, null, 2);
        const pickerWindow = window as SaveFilePickerWindow;

        try {
            if (pickerWindow.showSaveFilePicker) {
                // Otwiera systemowe okno wyboru folderu i nazwy pliku JSON (Chrome / Edge)
                const fileHandle = await pickerWindow.showSaveFilePicker({
                    suggestedName: "student.json",
                    types: [
                        {
                            description: "Plik JSON",
                            accept: { "application/json": [".json"] },
                        },
                    ],
                });
                const writable = await fileHandle.createWritable();
                await writable.write(jsonContent);
                await writable.close();
            } else {
                // Fallback dla przeglądarek bez showSaveFilePicker
                const blob = new Blob([jsonContent], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "student.json";
                link.click();
                URL.revokeObjectURL(url);
            }

            // Po udanym zapisie wyczyszczenie formularza
            setForm(INITIAL_STUDENT_FORM);
        } catch (err) {
            // "Anuluj" w oknie zapisu, nie czyści formularza
            if ((err as DOMException)?.name === "AbortError") {
                return;
            }
            console.error("Błąd podczas zapisu pliku JSON:", err);
        }
    };


    return (
        <section className="form-card">
            <header className="form-header">
                <h2>Formularz pobierający dane studenta</h2>
            </header>
            <form className="form-container" onSubmit={handleSubmit}>
                <FormInputField
                    label="Imię"
                    placeholder="Wpisz imię"
                    value={form.name}
                    onChange={(val) => setForm({ ...form, name: val})}
                />
                <FormInputField
                    label="Nazwisko"
                    placeholder="Wpisz nazwisko"
                    value={form.surname}
                    onChange={(val) => setForm({ ...form, surname: val})}
                />
                <FormInputField
                    label="Numer indeksu"
                    placeholder="Wpisz numer indeksu"
                    value={form.indexNumber}
                    onChange={(val) => setForm({ ...form, indexNumber: val})}
                />
                <FormInputField
                    label="Email"
                    type="email"
                    placeholder="Wpisz adres email"
                    value={form.email}
                    onChange={(val) => setForm({ ...form, email: val})}
                />

                <div className="field">
                    <label>Rok studiów</label>
                    <select
                        value={form.yearOfStudy}
                        onChange={(e) =>
                            setForm({ ...form, yearOfStudy: Number(e.target.value) })
                        }
                    >
                        {YEAR.map((year) => (
                            <option key={year} value={year}>
                                Rok {year}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="field">
                    <label>Miesiąc urodzenia</label>
                    <select
                        value={form.birthMonth}
                        onChange={(e) => setForm({ ...form, birthMonth: e.target.value })}
                    >
                        {MONTH.map((month) => (
                            <option key={month} value={month}>
                                {month}
                            </option>
                        ))}
                    </select>
                </div>

                <FormInputField
                    label="Ulubiony kolor"
                    type="color"
                    value={form.favouriteColor}
                    onChange={(val) => setForm({ ...form, favouriteColor: val})}
                />

                <div className="field">
                    <label>Ulubiony sport</label>
                    <div className="checkbox-group">
                        {SPORTS.map((sport) => (
                            <label key={sport} className="checkbox-item">
                                <input
                                    type="checkbox"
                                    checked={form.favouriteSport.includes(sport)}
                                    onChange={() => handleToggleSport(sport)}
                                />
                                {sport}
                            </label>
                        ))}
                    </div>
                </div>

                <button type="submit" className="btn-submit">
                    Wyślij
                </button>
            </form>
        </section>
    );
}