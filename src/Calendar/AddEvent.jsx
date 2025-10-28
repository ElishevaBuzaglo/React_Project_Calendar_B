import { useRef, useState ,useEffect} from "react"
import swal from 'sweetalert'
import './AddEvent.css'
export const AddEvent = ({ basicCalendar, setBasicCalendar }) => {
    const [thisM, setThisM] = useState(undefined)
    const [thisD, setThisD] = useState(undefined)
    const newEventTypeRef = useRef()
    const newEventTextRef = useRef()

    const AddEvent = () => {
         if (thisM === undefined || thisD === undefined) return 
        const month = [...basicCalendar.Months]
        const days = [...month[thisM].Days]
        const event = [...days[thisD].events]

        event.push({ type: newEventTypeRef.current.value, text: newEventTextRef.current.value })
        days[thisD].events = event
        month[thisM].Days = days
        setBasicCalendar({ ...basicCalendar, Months: month })
//אחרי שהכניס ארוע מאתחל את האפשרות להוספת עוד ארוע לפעם הבאה
        newEventTextRef.current.value = ""
        newEventTypeRef.current.value = ""
        setThisM(undefined)
        setThisD(undefined)
        swal('יש!', 'הארוע נוסף ללוח', 'success')
    }

    return <>
    
<div className="Add">
        <h2>הוספת אירוע</h2>

            <label>בחר חודש:</label>
            <select className="sel"
                value={thisM ?? ""} 
                onChange={e => {
                    setThisM(Number(e.target.value))
                    setThisD(undefined)
                }}
            >
                <option value="" disabled>בחר חודש</option>
                {basicCalendar.Months.map((month, i) => (
                    <option key={i} value={i}>{month.name}</option>
                ))}
            </select>

            <label>בחר יום:</label>
            <select className="sel"
                value={thisD ?? ""} 
                onChange={e => setThisD(Number(e.target.value))}
                disabled={thisM === undefined}
            >
                <option value="" disabled>בחר יום</option>
                {thisM !== undefined && basicCalendar.Months[thisM].Days.map((day, i) => (
                    <option key={i} value={i}>{day.name}</option>
                ))}
            </select>

            <label>שם אירוע:</label>
            <input type="text" placeholder="שם האירוע" ref={newEventTextRef} />

            <label>סמל/אימוג'י:</label>
            <input type="text" placeholder="🎉" ref={newEventTypeRef} />

            <button onClick={AddEvent}>➕ הוסף אירוע</button>

          
</div>
    </>
}