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
    placeholder: string;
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



export default function FirstListPage() {
    const [form, setForm] = useState<StudentForm>(INITIAL_STUDENT_FORM);

    return (
        <section className="form-card">
            <header className="form-header">
                <h2>Formularz pobierający dane studenta</h2>
            </header>
            <form className="form-container">
                <FormInputField
                    label="Imię"
                    placeholder="Wpisz imię"
                    value={form.name}
                    onChange={(val) => setForm({ ...form, name: val})}
                />
            </form>
        </section>
    );
}