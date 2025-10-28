
export const Calendar = ({basicCalendar, name, bColor, fontColor }) => {
    return <>
        <h1>הלוח של {name} </h1>
        <div className="calendar" style={{color: fontColor}}>
            {basicCalendar.Months.map((m) => (

                <div className="month" data-name={m.date} key={m.date} style={{backgroundColor:bColor}}>

                    <div className="month-title">{m.date}</div>

                    <div className="days-grid">
                        {Array.from({ length: m.Days[0].dayOfWeek - 1 }, () => {
                        { return <div className="day"></div> }
                    })}
                        {m.Days.map((day) => (
                            <div className="day" >
                                <div className="day-number">{day.date} {day.num}</div>
                                {day.events.map((event) => (
                                    <div className="event">
                                        {event.type} {event.text}
                                    </div>
                                ))}
                            </div>
                        ))}
                            {Array.from({ length:7-(m.Days[m.Days.length-1].dayOfWeek ) }, () => {
                        { return <div className="day"></div> }
                    })}
                    </div>
                </div>
            ))}
        </div>
    </>
}