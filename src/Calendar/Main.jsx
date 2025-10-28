import { useRef, useState ,useEffect} from "react"
import { Form } from './Form'
import { Calendar } from './Calendar'
import { AddEvent } from './AddEvent';
import "./Calendar.css"
export const Main = () => {
    const [basicCalendar, setBasicCalendar] = useState({
        //אוביקט- אחד המאפינים-מערך של חודשים
        Months: [

            {
                date: "תשרי",
                Days: [
                    //date->date
                    {
                        date: "א",
                        num: "23",
                        dayOfWeek: 3,
                        events: [{ type: "🍎", text: "א דראש השנה" }],
                    },
                    {
                        date: "ב",
                        num: "24",
                        dayOfWeek: 4,
                        events: [{ type: "🍎", text: "ב דראש השנה" }],
                    },
                    {
                        date: "ג",
                        num: "25",
                        dayOfWeek: 5,
                        events: [{ type: "❎", text: "צום גדליה" }],
                    },
                    { date: "ד", num: "26", dayOfWeek: 6, events: [] },
                    { date: "ה", num: "27", dayOfWeek: 7, events: [] },
                    { date: "ו", num: "28", dayOfWeek: 1, events: [] },
                    { date: "ז", num: "29", dayOfWeek: 3, events: [] },
                    { date: "ח", num: "30", dayOfWeek: 2, events: [] },
                    { date: "ט", num: "01", dayOfWeek: 4, events: [] },
                    {
                        date: "י",
                        num: "02",
                        dayOfWeek: 5,
                        events: [{ type: "❎", text: "יום הכיפורים" }],
                    },
                    { date: "יא", num: "03", dayOfWeek: 6, events: [] },
                    { date: "יב", num: "04", dayOfWeek: 7, events: [] },
                    { date: "יג", num: "05", dayOfWeek: 1, events: [] },
                    { date: "יד", num: "06", dayOfWeek: 2, events: [] },
                    {
                        date: "טו",
                        num: "07",
                        dayOfWeek: 3,
                        events: [{ type: "🍋", text: "יום טוב סוכות" }],
                    },
                    {
                        date: "טז",
                        num: "08",
                        dayOfWeek: 4,
                        events: [{ type: "🍋", text: "א דחול המועד" }],
                    },
                    {
                        date: "יז",
                        num: "09",
                        dayOfWeek: 5,
                        events: [{ type: "🍋", text: "ב דחול המועד" }],
                    },
                    {
                        date: "יח",
                        num: "10",
                        dayOfWeek: 6,
                        events: [{ type: "🍋", text: "ג דחול המועד" }],
                    },
                    {
                        date: "יט",
                        num: "11",
                        dayOfWeek: 7,
                        events: [{ type: "🍋", text: "ד דחול המועד" }],
                    },
                    {
                        date: "כ",
                        num: "12",
                        dayOfWeek: 1,
                        events: [{ type: "🍋", text: "ה דחול המועד" }],
                    },
                    {
                        date: "כא",
                        num: "13",
                        dayOfWeek: 2,
                        events: [{ type: "🌿", text: "הושענא רבא" }],
                    },
                    {
                        date: "כב",
                        num: "14",
                        dayOfWeek: 3,
                        events: [{ type: "📖", text: "שמיני עצרת ושמחת תורה" }],
                    },
                    { date: "כג", num: "15", dayOfWeek: 4, events: [] },
                    { date: "כד", num: "16", dayOfWeek: 5, events: [] },
                    { date: "כה", num: "17", dayOfWeek: 6, events: [] },
                    { date: "כו", num: "18", dayOfWeek: 7, events: [] },
                    { date: "כז", num: "19", dayOfWeek: 1, events: [] },
                    { date: "כח", num: "20", dayOfWeek: 2, events: [] },
                    { date: "כט", num: "21", dayOfWeek: 3, events: [] },
                    { date: "ל", num: "22", dayOfWeek: 4, events: [] },
                ],
            },

            {
                date: "חשוון",
                Days: [
                    { date: "א", num: "23", dayOfWeek: 5, events: [] },
                    { date: "ב", num: "24", dayOfWeek: 6, events: [] },
                    { date: "ג", num: "25", dayOfWeek: 7, events: [] },
                    { date: "ד", num: "26", dayOfWeek: 1, events: [] },
                    { date: "ה", num: "27", dayOfWeek: 2, events: [] },
                    { date: "ו", num: "28", dayOfWeek: 3, events: [] },
                    { date: "ז", num: "29", dayOfWeek: 4, events: [] },
                    { date: "ח", num: "30", dayOfWeek: 5, events: [] },
                    { date: "ט", num: "31", dayOfWeek: 6, events: [] },
                    { date: "י", num: "01", dayOfWeek: 7, events: [] },
                    { date: "יא", num: "02", dayOfWeek: 1, events: [] },
                    { date: "יב", num: "03", dayOfWeek: 2, events: [] },
                    { date: "יג", num: "04", dayOfWeek: 3, events: [] },
                    { date: "יד", num: "05", dayOfWeek: 4, events: [] },
                    { date: "טו", num: "06", dayOfWeek: 5, events: [] },
                    { date: "טז", num: "07", dayOfWeek: 6, events: [] },
                    { date: "יז", num: "08", dayOfWeek: 7, events: [] },
                    { date: "יח", num: "09", dayOfWeek: 1, events: [] },
                    { date: "יט", num: "10", dayOfWeek: 2, events: [] },
                    { date: "כ", num: "11", dayOfWeek: 3, events: [] },
                    { date: "כא", num: "12", dayOfWeek: 4, events: [] },
                    { date: "כב", num: "13", dayOfWeek: 5, events: [] },
                    { date: "כג", num: "14", dayOfWeek: 6, events: [] },
                    { date: "כד", num: "15", dayOfWeek: 7, events: [] },
                    { date: "כה", num: "16", dayOfWeek: 1, events: [] },
                    { date: "כו", num: "17", dayOfWeek: 2, events: [] },
                    { date: "כז", num: "18", dayOfWeek: 3, events: [] },
                    { date: "כח", num: "19", dayOfWeek: 4, events: [] },
                    { date: "כט", num: "20", dayOfWeek: 5, events: [] },
                ],
            },
            {
                date: "כסלו",
                Days: [
                    { date: "א", num: "21", dayOfWeek: 6, events: [] },
                    { date: "ב", num: "22", dayOfWeek: 7, events: [] },
                    { date: "ג", num: "23", dayOfWeek: 1, events: [] },
                    { date: "ד", num: "24", dayOfWeek: 2, events: [] },
                    { date: "ה", num: "25", dayOfWeek: 3, events: [] },
                    { date: "ו", num: "26", dayOfWeek: 4, events: [] },
                    { date: "ז", num: "27", dayOfWeek: 5, events: [] },
                    { date: "ח", num: "28", dayOfWeek: 6, events: [] },
                    { date: "ט", num: "29", dayOfWeek: 7, events: [] },
                    { date: "י", num: "30", dayOfWeek: 1, events: [] },
                    { date: "יא", num: "01", dayOfWeek: 2, events: [] },
                    { date: "יב", num: "02", dayOfWeek: 3, events: [] },
                    { date: "יג", num: "03", dayOfWeek: 4, events: [] },
                    { date: "יד", num: "04", dayOfWeek: 5, events: [] },
                    { date: "טו", num: "05", dayOfWeek: 6, events: [] },
                    { date: "טז", num: "06", dayOfWeek: 7, events: [] },
                    { date: "יז", num: "07", dayOfWeek: 1, events: [] },
                    { date: "יח", num: "08", dayOfWeek: 2, events: [] },
                    { date: "יט", num: "09", dayOfWeek: 3, events: [] },
                    { date: "כ", num: "10", dayOfWeek: 4, events: [] },
                    { date: "כא", num: "11", dayOfWeek: 5, events: [] },
                    { date: "כב", num: "12", dayOfWeek: 6, events: [] },
                    { date: "כג", num: "13", dayOfWeek: 7, events: [] },
                    { date: "כד", num: "14", dayOfWeek: 1, events: [] },
                    {
                        date: "כה",
                        num: "15",
                        dayOfWeek: 2,
                        events: [{ type: "🕯️", text: "חנוכה" }],
                    },
                    {
                        date: "כו",
                        num: "16",
                        dayOfWeek: 3,
                        events: [{ type: "🕯️", text: "חנוכה" }],
                    },
                    {
                        date: "כז",
                        num: "17",
                        dayOfWeek: 4,
                        events: [{ type: "🕯️", text: "חנוכה" }],
                    },
                    {
                        date: "כח",
                        num: "18",
                        dayOfWeek: 5,
                        events: [{ type: "🕯️", text: "חנוכה" }],
                    },
                    {
                        date: "כט",
                        num: "19",
                        dayOfWeek: 6,
                        events: [{ type: "🕯️", text: "חנוכה" }],
                    },
                    {
                        date: "ל",
                        num: "20",
                        dayOfWeek: 7,
                        events: [{ type: "🕯️", text: "חנוכה" }],
                    },
                ],
            },

            {
                date: "טבת",
                Days: [
                    {
                        date: "א",
                        num: "21",
                        dayOfWeek: 1,
                        events: [{ type: "🕯️", text: "חנוכה" }],
                    },
                    {
                        date: "ב",
                        num: "22",
                        dayOfWeek: 2,
                        events: [{ type: "🕯️", text: "חנוכה" }],
                    },
                    { date: "ג", num: "23", dayOfWeek: 3, events: [] },
                    { date: "ד", num: "24", dayOfWeek: 4, events: [] },
                    { date: "ה", num: "25", dayOfWeek: 5, events: [] },
                    { date: "ו", num: "26", dayOfWeek: 6, events: [] },
                    { date: "ז", num: "27", dayOfWeek: 7, events: [] },
                    { date: "ח", num: "28", dayOfWeek: 1, events: [] },
                    { date: "ט", num: "29", dayOfWeek: 2, events: [] },
                    {
                        date: "י",
                        num: "30",
                        dayOfWeek: 3,
                        events: [{ type: "❎", text: "צום עשרה בטבת" }],
                    },
                    { date: "יא", num: "31", dayOfWeek: 4, events: [] },
                    { date: "יב", num: "01", dayOfWeek: 5, events: [] },
                    { date: "יג", num: "02", dayOfWeek: 6, events: [] },
                    { date: "יד", num: "03", dayOfWeek: 7, events: [] },
                    { date: "טו", num: "04", dayOfWeek: 1, events: [] },
                    { date: "טז", num: "05", dayOfWeek: 2, events: [] },
                    { date: "יז", num: "06", dayOfWeek: 3, events: [] },
                    { date: "יח", num: "07", dayOfWeek: 4, events: [] },
                    { date: "יט", num: "08", dayOfWeek: 5, events: [] },
                    { date: "כ", num: "09", dayOfWeek: 6, events: [] },
                    { date: "כא", num: "10", dayOfWeek: 7, events: [] },
                    { date: "כב", num: "11", dayOfWeek: 1, events: [] },
                    { date: "כג", num: "12", dayOfWeek: 2, events: [] },
                    { date: "כד", num: "13", dayOfWeek: 3, events: [] },
                    { date: "כה", num: "14", dayOfWeek: 4, events: [] },
                    { date: "כו", num: "15", dayOfWeek: 5, events: [] },
                    { date: "כז", num: "16", dayOfWeek: 6, events: [] },
                    { date: "כח", num: "17", dayOfWeek: 7, events: [] },
                    { date: "כט", num: "18", dayOfWeek: 1, events: [] },
                ],
            },
            {
                date: "שבט",
                Days: [
                    { date: "א", num: "19", dayOfWeek: 2, events: [] },
                    { date: "ב", num: "20", dayOfWeek: 3, events: [] },
                    { date: "ג", num: "21", dayOfWeek: 4, events: [] },
                    { date: "ד", num: "22", dayOfWeek: 5, events: [] },
                    { date: "ה", num: "23", dayOfWeek: 6, events: [] },
                    { date: "ו", num: "24", dayOfWeek: 7, events: [] },
                    { date: "ז", num: "25", dayOfWeek: 1, events: [] },
                    { date: "ח", num: "26", dayOfWeek: 2, events: [] },
                    { date: "ט", num: "27", dayOfWeek: 3, events: [] },
                    { date: "י", num: "28", dayOfWeek: 4, events: [] },
                    { date: "יא", num: "29", dayOfWeek: 5, events: [] },
                    { date: "יב", num: "30", dayOfWeek: 6, events: [] },
                    { date: "יג", num: "31", dayOfWeek: 7, events: [] },
                    { date: "יד", num: "01", dayOfWeek: 1, events: [] },
                    {
                        date: "טו",
                        num: "02",
                        dayOfWeek: 2,
                        events: [{ type: "🍇", text: "טו בשבט" }],
                    },
                    { date: "טז", num: "03", dayOfWeek: 3, events: [] },
                    { date: "יז", num: "04", dayOfWeek: 4, events: [] },
                    { date: "יח", num: "05", dayOfWeek: 5, events: [] },
                    { date: "יט", num: "06", dayOfWeek: 6, events: [] },
                    { date: "כ", num: "07", dayOfWeek: 7, events: [] },
                    { date: "כא", num: "08", dayOfWeek: 1, events: [] },
                    { date: "כב", num: "09", dayOfWeek: 2, events: [] },
                    { date: "כג", num: "10", dayOfWeek: 3, events: [] },
                    { date: "כד", num: "11", dayOfWeek: 4, events: [] },
                    { date: "כה", num: "12", dayOfWeek: 5, events: [] },
                    { date: "כו", num: "13", dayOfWeek: 6, events: [] },
                    { date: "כז", num: "14", dayOfWeek: 7, events: [] },
                    { date: "כח", num: "15", dayOfWeek: 1, events: [] },
                    { date: "כט", num: "16", dayOfWeek: 2, events: [] },
                    { date: "ל", num: "17", dayOfWeek: 3, events: [] },
                ],
            },

            {
                date: "אדר",
                Days: [
                    { date: "א", num: "18", dayOfWeek: 4, events: [] },
                    { date: "ב", num: "19", dayOfWeek: 5, events: [] },
                    { date: "ג", num: "20", dayOfWeek: 6, events: [] },
                    { date: "ד", num: "21", dayOfWeek: 7, events: [] },
                    { date: "ה", num: "22", dayOfWeek: 1, events: [] },
                    { date: "ו", num: "23", dayOfWeek: 2, events: [] },
                    { date: "ז", num: "24", dayOfWeek: 3, events: [] },
                    { date: "ח", num: "25", dayOfWeek: 4, events: [] },
                    { date: "ט", num: "26", dayOfWeek: 5, events: [] },
                    { date: "י", num: "27", dayOfWeek: 6, events: [] },
                    { date: "יא", num: "28", dayOfWeek: 7, events: [] },
                    { date: "יב", num: "01", dayOfWeek: 1, events: [] },
                    {
                        date: "יג",
                        num: "02",
                        dayOfWeek: 2,
                        events: [{ type: "🤡", text: "פורים דפרזים" }],
                    },
                    {
                        date: "יד",
                        num: "03",
                        dayOfWeek: 3,
                        events: [{ type: "🤡", text: "פורים דמוקפים" }],
                    },
                    { date: "טו", num: "04", dayOfWeek: 4, events: [] },
                    { date: "טז", num: "05", dayOfWeek: 5, events: [] },
                    { date: "יז", num: "06", dayOfWeek: 6, events: [] },
                    { date: "יח", num: "07", dayOfWeek: 7, events: [] },
                    { date: "יט", num: "08", dayOfWeek: 1, events: [] },
                    { date: "כ", num: "09", dayOfWeek: 2, events: [] },
                    { date: "כא", num: "10", dayOfWeek: 3, events: [] },
                    { date: "כב", num: "11", dayOfWeek: 4, events: [] },
                    { date: "כג", num: "12", dayOfWeek: 5, events: [] },
                    { date: "כד", num: "13", dayOfWeek: 6, events: [] },
                    { date: "כה", num: "14", dayOfWeek: 7, events: [] },
                    { date: "כו", num: "15", dayOfWeek: 1, events: [] },
                    { date: "כז", num: "16", dayOfWeek: 2, events: [] },
                    { date: "כח", num: "17", dayOfWeek: 3, events: [] },
                    { date: "כט", num: "18", dayOfWeek: 4, events: [] },
                ],
            },
            {
                date: "ניסן",
                Days: [
                    { date: "א", num: "19", dayOfWeek: 5, events: [] },
                    { date: "ב", num: "20", dayOfWeek: 6, events: [] },
                    { date: "ג", num: "21", dayOfWeek: 7, events: [] },
                    { date: "ד", num: "22", dayOfWeek: 1, events: [] },
                    { date: "ה", num: "23", dayOfWeek: 2, events: [] },
                    { date: "ו", num: "24", dayOfWeek: 3, events: [] },
                    { date: "ז", num: "25", dayOfWeek: 4, events: [] },
                    { date: "ח", num: "26", dayOfWeek: 5, events: [] },
                    { date: "ט", num: "27", dayOfWeek: 6, events: [] },
                    { date: "י", num: "28", dayOfWeek: 7, events: [] },
                    { date: "יא", num: "29", dayOfWeek: 1, events: [] },
                    { date: "יב", num: "30", dayOfWeek: 2, events: [] },
                    { date: "יג", num: "31", dayOfWeek: 3, events: [] },
                    { date: "יד", num: "01", dayOfWeek: 4, events: [] },
                    {
                        date: "טו",
                        num: "02",
                        dayOfWeek: 5,
                        events: [{ type: "🥬", text: "יום טוב פסח" }],
                    },
                    {
                        date: "טז",
                        num: "03",
                        dayOfWeek: 6,
                        events: [{ type: "🥬", text: "א דחול המועד" }],
                    },
                    {
                        date: "יז",
                        num: "04",
                        dayOfWeek: 7,
                        events: [{ type: "🥬", text: "ב דחול המועד" }],
                    },
                    {
                        date: "יח",
                        num: "05",
                        dayOfWeek: 1,
                        events: [{ type: "🥬", text: "ג דחול המועד" }],
                    },
                    {
                        date: "יט",
                        num: "06",
                        dayOfWeek: 2,
                        events: [{ type: "🥬", text: "ד דחול המועד" }],
                    },
                    {
                        date: "כ",
                        num: "07",
                        dayOfWeek: 3,
                        events: [{ type: "🥬", text: "ה דחול המועד" }],
                    },
                    {
                        date: "כא",
                        num: "08",
                        dayOfWeek: 4,
                        events: [{ type: "🥬", text: "שביעי של פסח" }],
                    },
                    { date: "כב", num: "09", dayOfWeek: 5, events: [] },
                    { date: "כג", num: "10", dayOfWeek: 6, events: [] },
                    { date: "כד", num: "11", dayOfWeek: 7, events: [] },
                    { date: "כה", num: "12", dayOfWeek: 1, events: [] },
                    { date: "כו", num: "13", dayOfWeek: 2, events: [] },
                    { date: "כז", num: "14", dayOfWeek: 3, events: [] },
                    { date: "כח", num: "15", dayOfWeek: 4, events: [] },
                    { date: "כט", num: "16", dayOfWeek: 5, events: [] },
                    { date: "ל", num: "17", dayOfWeek: 6, events: [] },
                ],
            },

            {
                date: "אייר",
                Days: [
                    { date: "א", num: "18", dayOfWeek: 7, events: [] },
                    { date: "ב", num: "19", dayOfWeek: 1, events: [] },
                    { date: "ג", num: "20", dayOfWeek: 2, events: [] },
                    { date: "ד", num: "21", dayOfWeek: 3, events: [] },
                    { date: "ה", num: "22", dayOfWeek: 4, events: [] },
                    { date: "ו", num: "23", dayOfWeek: 5, events: [] },
                    { date: "ז", num: "24", dayOfWeek: 6, events: [] },
                    { date: "ח", num: "25", dayOfWeek: 7, events: [] },
                    { date: "ט", num: "26", dayOfWeek: 1, events: [] },
                    { date: "י", num: "27", dayOfWeek: 2, events: [] },
                    { date: "יא", num: "28", dayOfWeek: 3, events: [] },
                    { date: "יב", num: "29", dayOfWeek: 4, events: [] },
                    { date: "יג", num: "30", dayOfWeek: 5, events: [] },
                    { date: "יד", num: "01", dayOfWeek: 6, events: [] },
                    { date: "טו", num: "02", dayOfWeek: 7, events: [] },
                    { date: "טז", num: "03", dayOfWeek: 1, events: [] },
                    { date: "יז", num: "04", dayOfWeek: 2, events: [] },
                    {
                        date: "יח",
                        num: "05",
                        dayOfWeek: 3,
                        events: [{ type: "🔥", text: "לג בעומר" }],
                    },
                    { date: "יט", num: "06", dayOfWeek: 4, events: [] },
                    { date: "כ", num: "07", dayOfWeek: 5, events: [] },
                    { date: "כא", num: "08", dayOfWeek: 6, events: [] },
                    { date: "כב", num: "09", dayOfWeek: 7, events: [] },
                    { date: "כג", num: "10", dayOfWeek: 1, events: [] },
                    { date: "כד", num: "11", dayOfWeek: 2, events: [] },
                    { date: "כה", num: "12", dayOfWeek: 3, events: [] },
                    { date: "כו", num: "13", dayOfWeek: 4, events: [] },
                    { date: "כז", num: "14", dayOfWeek: 5, events: [] },
                    { date: "כח", num: "15", dayOfWeek: 6, events: [] },
                    { date: "כט", num: "16", dayOfWeek: 7, events: [] },
                ],
            },
            {
                date: "סיוון",
                Days: [
                    { date: "א", num: "17", dayOfWeek: 1, events: [] },
                    { date: "ב", num: "18", dayOfWeek: 2, events: [] },
                    { date: "ג", num: "19", dayOfWeek: 3, events: [] },
                    { date: "ד", num: "20", dayOfWeek: 4, events: [] },
                    { date: "ה", num: "21", dayOfWeek: 5, events: [] },
                    {
                        date: "ו",
                        num: "22",
                        dayOfWeek: 6,
                        events: [{ type: "📖", text: "יום טוב שבועות" }],
                    },
                    { date: "ז", num: "23", dayOfWeek: 7, events: [] },
                    { date: "ח", num: "24", dayOfWeek: 1, events: [] },
                    { date: "ט", num: "25", dayOfWeek: 2, events: [] },
                    { date: "י", num: "26", dayOfWeek: 3, events: [] },
                    { date: "יא", num: "27", dayOfWeek: 4, events: [] },
                    { date: "יב", num: "28", dayOfWeek: 5, events: [] },
                    { date: "יג", num: "29", dayOfWeek: 6, events: [] },
                    { date: "יד", num: "30", dayOfWeek: 7, events: [] },
                    { date: "טו", num: "31", dayOfWeek: 1, events: [] },
                    { date: "טז", num: "01", dayOfWeek: 2, events: [] },
                    { date: "יז", num: "02", dayOfWeek: 3, events: [] },
                    { date: "יח", num: "03", dayOfWeek: 4, events: [] },
                    { date: "יט", num: "04", dayOfWeek: 5, events: [] },
                    { date: "כ", num: "05", dayOfWeek: 6, events: [] },
                    { date: "כא", num: "06", dayOfWeek: 7, events: [] },
                    { date: "כב", num: "07", dayOfWeek: 1, events: [] },
                    { date: "כג", num: "08", dayOfWeek: 2, events: [] },
                    { date: "כד", num: "09", dayOfWeek: 3, events: [] },
                    { date: "כה", num: "10", dayOfWeek: 4, events: [] },
                    { date: "כו", num: "11", dayOfWeek: 5, events: [] },
                    { date: "כז", num: "12", dayOfWeek: 6, events: [] },
                    { date: "כח", num: "13", dayOfWeek: 7, events: [] },
                    { date: "כט", num: "14", dayOfWeek: 1, events: [] },
                    { date: "ל", num: "15", dayOfWeek: 2, events: [] },
                ],
            },

            {
                date: "תמוז",
                Days: [
                    { date: "א", num: "16", dayOfWeek: 3, events: [] },
                    { date: "ב", num: "17", dayOfWeek: 4, events: [] },
                    { date: "ג", num: "18", dayOfWeek: 5, events: [] },
                    { date: "ד", num: "19", dayOfWeek: 6, events: [] },
                    { date: "ה", num: "20", dayOfWeek: 7, events: [] },
                    { date: "ו", num: "21", dayOfWeek: 1, events: [] },
                    { date: "ז", num: "22", dayOfWeek: 2, events: [] },
                    { date: "ח", num: "23", dayOfWeek: 3, events: [] },
                    { date: "ט", num: "24", dayOfWeek: 4, events: [] },
                    { date: "י", num: "25", dayOfWeek: 5, events: [] },
                    { date: "יא", num: "26", dayOfWeek: 6, events: [] },
                    { date: "יב", num: "27", dayOfWeek: 7, events: [] },
                    { date: "יג", num: "28", dayOfWeek: 1, events: [] },
                    { date: "יד", num: "29", dayOfWeek: 2, events: [] },
                    { date: "טו", num: "30", dayOfWeek: 3, events: [] },
                    { date: "טז", num: "01", dayOfWeek: 4, events: [] },
                    {
                        date: "יז",
                        num: " 02",
                        dayOfWeek: 5,
                        events: [{ type: "❎", text: "צום שבעה עשר בתמוז" }],
                    },
                    { date: "יח", num: "03", dayOfWeek: 6, events: [] },
                    { date: "יט", num: "04", dayOfWeek: 7, events: [] },
                    { date: "כ", num: "05", dayOfWeek: 1, events: [] },
                    { date: "כא", num: "06", dayOfWeek: 2, events: [] },
                    { date: "כב", num: "07", dayOfWeek: 3, events: [] },
                    { date: "כג", num: "08", dayOfWeek: 4, events: [] },
                    { date: "כד", num: "09", dayOfWeek: 5, events: [] },
                    { date: "כה", num: "10", dayOfWeek: 6, events: [] },
                    { date: "כו", num: "11", dayOfWeek: 7, events: [] },
                    { date: "כז", num: "12", dayOfWeek: 1, events: [] },
                    { date: "כח", num: "13", dayOfWeek: 2, events: [] },
                    { date: "כט", num: "14", dayOfWeek: 3, events: [] },
                ],
            },
            {
                date: "אב",
                Days: [
                    { date: "א", num: "15", dayOfWeek: 4, events: [] },
                    { date: "ב", num: "16", dayOfWeek: 5, events: [] },
                    { date: "ג", num: "17", dayOfWeek: 6, events: [] },
                    { date: "ד", num: "18", dayOfWeek: 7, events: [] },
                    { date: "ה", num: "19", dayOfWeek: 1, events: [] },
                    { date: "ו", num: "20", dayOfWeek: 2, events: [] },
                    { date: "ז", num: "21", dayOfWeek: 3, events: [] },
                    { date: "ח", num: "22", dayOfWeek: 4, events: [] },
                    {
                        date: "ט",
                        num: "23",
                        dayOfWeek: 5,
                        events: [{ type: "❎", text: "צום תשעה באב" }],
                    },
                    { date: "י", num: "24", dayOfWeek: 6, events: [] },
                    { date: "יא", num: "25", dayOfWeek: 7, events: [] },
                    { date: "יב", num: "26", dayOfWeek: 1, events: [] },
                    { date: "יג", num: "27", dayOfWeek: 2, events: [] },
                    { date: "יד", num: "28", dayOfWeek: 3, events: [] },
                    { date: "טו", num: "29", dayOfWeek: 4, events: [] },
                    { date: "טז", num: "30", dayOfWeek: 5, events: [] },
                    { date: "יז", num: "31", dayOfWeek: 6, events: [] },
                    { date: "יח", num: "01", dayOfWeek: 7, events: [] },
                    { date: "יט", num: "02", dayOfWeek: 1, events: [] },
                    { date: "כ", num: "03", dayOfWeek: 2, events: [] },
                    { date: "כא", num: "04", dayOfWeek: 3, events: [] },
                    { date: "כב", num: "05", dayOfWeek: 4, events: [] },
                    { date: "כג", num: "06", dayOfWeek: 5, events: [] },
                    { date: "כד", num: "07", dayOfWeek: 6, events: [] },
                    { date: "כה", num: "08", dayOfWeek: 7, events: [] },
                    { date: "כו", num: "09", dayOfWeek: 1, events: [] },
                    { date: "כז", num: "10", dayOfWeek: 2, events: [] },
                    { date: "כח", num: "11", dayOfWeek: 3, events: [] },
                    { date: "כט", num: "12", dayOfWeek: 4, events: [] },
                    { date: "ל", num: "13", dayOfWeek: 5, events: [] },
                ],
            },

            {
                date: "אלול",
                Days: [
                    { date: "א", num: "14", dayOfWeek: 6, events: [] },
                    { date: "ב", num: "15", dayOfWeek: 7, events: [] },
                    { date: "ג", num: "16", dayOfWeek: 1, events: [] },
                    { date: "ד", num: "17", dayOfWeek: 2, events: [] },
                    { date: "ה", num: "18", dayOfWeek: 3, events: [] },
                    { date: "ו", num: "19", dayOfWeek: 4, events: [] },
                    { date: "ז", num: "20", dayOfWeek: 5, events: [] },
                    { date: "ח", num: "21", dayOfWeek: 6, events: [] },
                    { date: "ט", num: "22", dayOfWeek: 7, events: [] },
                    { date: "י", num: "23", dayOfWeek: 1, events: [] },
                    { date: "יא", num: "24", dayOfWeek: 2, events: [] },
                    { date: "יב", num: "25", dayOfWeek: 3, events: [] },
                    { date: "יג", num: "26", dayOfWeek: 4, events: [] },
                    { date: "יד", num: "27", dayOfWeek: 5, events: [] },
                    { date: "טו", num: "28", dayOfWeek: 6, events: [] },
                    { date: "טז", num: "29", dayOfWeek: 7, events: [] },
                    { date: "יז", num: "30", dayOfWeek: 1, events: [] },
                    { date: "יח", num: "31", dayOfWeek: 2, events: [] },
                    { date: "יט", num: "01", dayOfWeek: 3, events: [] },
                    { date: "כ", num: "02", dayOfWeek: 4, events: [] },
                    { date: "כא", num: "03", dayOfWeek: 5, events: [] },
                    { date: "כב", num: "04", dayOfWeek: 6, events: [] },
                    { date: "כג", num: "05", dayOfWeek: 7, events: [] },
                    { date: "כד", num: "06", dayOfWeek: 1, events: [] },
                    { date: "כה", num: "07", dayOfWeek: 2, events: [] },
                    { date: "כו", num: "08", dayOfWeek: 3, events: [] },
                    { date: "כז", num: "09", dayOfWeek: 4, events: [] },
                    { date: "כח", num: "10", dayOfWeek: 5, events: [] },
                    { date: "כט", num: "11", dayOfWeek: 6, events: [] },
                ],
            },
        ],
    })
    const [myName, setName] = useState()
    // const [date, setDate] = useState()
    const [backgroundColor, setBackgroundColor] = useState()
    const [fontColor, setFontColor] = useState()


 const [flag,setFlag]=useState(false)
    const btnRef = useRef()


           const C=()=>{ 
            setFlag(!flag)
            btnRef.current.innerText = !flag ? 'הסתר' : 'הצג'
}
   


 // שמירת לוח שנה חדש או עדכון קיים
    const save = () => {
        if (!myName) return
        const dataToSave = {
            basicCalendar,
            backgroundColor,
            fontColor
        }
        localStorage.setItem(myName, JSON.stringify(dataToSave))
    }

    // שמירה אוטומטית כשיש שינוי ב-basicCalendar
    useEffect(() => {
        if (flag) { // רק אם הלוח נטען/נוצר
            save()
        }
    }, [basicCalendar, backgroundColor, fontColor]) 

    // טעינת לוח שנה קיים
    const loadCalendar = (calendarName) => {
        const data = JSON.parse(localStorage.getItem(calendarName))
        if (data) {
            setBasicCalendar(data.basicCalendar || data)
            setName(calendarName)
            setBackgroundColor(data.backgroundColor )
            setFontColor(data.fontColor || "#000000")
            setFlag(true)
        }
    }

return<>
<h1>שנתחיל?...</h1>
<h3>כדי ליצור לוח שנה חדש! פשוט לוחצים...</h3>
   <button ref={btnRef} onClick={() =>C()}>🎨</button>
{flag && <Form myName={setName} backgroundColor={setBackgroundColor} fontColor={setFontColor}   
save={() => { save(); setFlag(true) }}
                    loadCalendar={loadCalendar}></Form>}

{flag && <AddEvent basicCalendar={basicCalendar} setBasicCalendar={setBasicCalendar} ></AddEvent>}
      
       
         {  flag && <Calendar basicCalendar={basicCalendar} name={myName} bColor={backgroundColor} fontColor={fontColor} ></Calendar>}

           {/* <Calendar basicCalendar={basicCalendar} name={myName} bColor={backgroundColor} fontColor={fontColor} ></Calendar> */}


    </>
}