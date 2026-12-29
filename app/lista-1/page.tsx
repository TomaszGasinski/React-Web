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
    favouriteColor: "ffffff",
    favouriteSport: [],
};


// Podstawowe pole wyboru:
function BasicInputField() {
    return (
        <input />
    );
}

export default function FirstListPage() {
    return (
        <h1 className={}>
            Formularz pobierający dane studenta
        </h1>
    )
}