import { useRef, useState,useEffect } from "react"

export const Form=({myName,backgroundColor,fontColor, save, loadCalendar })=>{
    const [existingCalendars, setExistingCalendars] = useState([]);

    // שליפת כל שמות הלוחות מ-localStorage
    useEffect(() => {
        const keys = Object.keys(localStorage);
        setExistingCalendars(keys);
    }, []);

return<>
<h1>איך תרצה שנקרא ללוח?</h1>
<input type="text" onBlur={(e)=>{myName(e.target.value)}}></input>
<h1>יש צבע רקע מסויים?</h1>
<input type="color" onBlur={(e)=>{backgroundColor(e.target.value)}}></input>
<h1>ומה עם צבע לאותיות?</h1>
<input type="color" onBlur={(e)=>{fontColor(e.target.value)}}></input><br></br><br></br>
<button onClick={save}>💾 שמור לוח שנה חדש</button>

          {existingCalendars.length > 0 && (
                <div className="load-list">
                    <h3>או בחר לוח שנה קיים:</h3>
                    <select
                        onChange={(e) => {
                            if (e.target.value) loadCalendar(e.target.value);
                        }}
                    >
                        <option value="">בחר...</option>
                        {existingCalendars.map((cal, i) => (
                            <option key={i} value={cal}>
                                {cal}
                            </option>
                        ))}
                        
                    </select>
                </div>
            )}




</> 

}


