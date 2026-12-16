"use client";

import Image from "next/image";
import { useState } from "react";
import { CalendarDays, Check, ClipboardCheck, Coffee, Heart, Minus, Plus, Clock3, Camera, RotateCcw, ArrowRight } from "lucide-react";
import { WaveMark } from "../art";

export const moments = [
  {
    photo: "flat-white", label: "At the shop", title: "The usual, on the way.",
    text: "A regular orders before leaving the house. The shop gets the order and a pickup time, even during the morning rush.",
    tab: "Order", icon: Coffee, item: "Flat white", detail: "Double espresso · 180 ml",
    options: ["Whole", "Oat", "Almond"], legend: "Choose your milk", action: "Place order", result: "Order received",
  },
  {
    photo: "visit", label: "Booking a visit", title: "A slot that fits.",
    text: "A customer finds an opening between meetings and books it. Your calendar updates without a call back and forth.",
    tab: "Book", icon: CalendarDays, item: "Cut & style", detail: "Haircut · Wash · Blow dry",
    options: ["11:00", "12:30", "16:15"], legend: "Available times", action: "Book visit", result: "Visit booked",
  },
  {
    photo: "site", label: "In the field", title: "Done before the drive back.",
    text: "A technician adds a photo and closes the job on site. The office sees the update while the next stop is still ahead.",
    tab: "Jobs", icon: ClipboardCheck, item: "Site inspection", detail: "Job #042 · Ground floor",
    options: ["Measurements checked", "Site photo attached"], legend: "Before you leave", action: "Finish job", result: "Job complete",
  },
];

export function Sample({active, navigate}: {active:number; navigate:(i:number)=>void}) {
  const [quantity, count] = useState(1);
  const [milk, changeMilk] = useState(1);
  const [day, changeDay] = useState(0);
  const [time, changeTime] = useState(1);
  const [tasks, check] = useState([true,false]);
  const [saved, save] = useState<Record<number,boolean>>({});
  const [done, finish] = useState<Record<number,boolean>>({});
  function choose(values:string[], selected:number, set:(i:number)=>void,label:string){
    return <div className="sample-options" role="group" aria-label={label}>
      {values.map((value,i)=><button key={value} aria-pressed={selected===i} onClick={()=>set(i)}>{value}</button>)}
    </div>;
  }

  return <>
    <header className="sample-brand"><WaveMark/>Sample <span>Concept app</span></header>
    <div className="sample-pages">
      {moments.map((moment,i)=>{
        const {item,detail,options,legend,action,result} = moment;
        const days = ["Today","Tomorrow","In 2 days"];
        const price = quantity * (milk === 0 ? 180 : 210);
        const summary = [`${quantity} × Flat white · ${moments[0].options[milk]} milk · ₹${price}`,
    `${days[day]} at ${moments[1].options[time]} · 30 min`, "Job #042 · 2 checks · 1 photo"][i];

        return <div key={moment.photo} className="sample-content" inert={i!==active}
          style={{translate: `${(i - active) * 100}%`}}>
      <div className="sample-photo">
        <Image src={`/images/mobile/${moment.photo}.webp`} alt="" fill priority={i===0} unoptimized />
        <button aria-label={saved[i] ? "Remove from favourites":"Save as favourite"} aria-pressed={!!saved[i]}
          onClick={()=>save({...saved,[i]:!saved[i]})}><Heart size={21} fill={saved[i]?"currentColor":"none"}/></button>
      </div>
      <div className="sample-sheet">
        {done[i] ? <div className="sample-receipt" role="status">
          <Check size={36}/>
          <h3>{result}</h3><p>{summary}</p>
          <b>{["Ready for pickup in 10 min","Your time is reserved","Office updated"][i]}</b>
          <div className="sample-ticket">
            <strong>{["Shop ticket · #018","Salon calendar","Office job log"][i]}</strong>
            <span>{[`${quantity} × Flat white · ${moments[0].options[milk]} milk`,
              `${days[day]} · ${moments[1].options[time]} · Cut & style`,
              "Site inspection · Photo received"][i]}</span>
            <span>{["Ready for the barista", "30 minutes blocked for this visit", "Job #042 marked complete"][i]}</span>
          </div>
          <p>Sample only. No request was sent.</p>
        </div> : <>
          <div className="sample-title"><h3>{item}</h3>{i===0 && <b>₹{price}</b>}</div>
          <p>{detail}</p>
          {i===0 && <>
            <div className="sample-row"><b>Quantity</b><div><button disabled={quantity===1} onClick={()=>count(quantity-1)} aria-label="Remove one"><Minus/></button>
              <b>{quantity}</b><button disabled={quantity===9} onClick={()=>count(quantity+1)} aria-label="Add one"><Plus/></button></div></div>
            <b>{legend}</b>{choose(options,milk,changeMilk,legend)}
          </>}
          {i===1 && <><b>Choose a day</b>{choose(days,day,changeDay,"Day")}<b>{legend}</b>{choose(options,time,changeTime,legend)}</>}
          {i===2 && <><b>{legend}</b>{options.map((option,k)=>
            <button className="sample-check" key={option} aria-pressed={tasks[k]} onClick={()=>check(tasks.map((v,j)=>k===j?!v:v))}>
              <span>{tasks[k] && <Check size={16}/>}</span>{k===1&&!tasks[k]?"Attach sample site photo":option}
              {k===1 && (tasks[k]? <Image src="/images/mobile/site.webp" width={40} height={30} alt="Site plan" unoptimized/>:<Camera size={19}/>)}
            </button>)}</>}
          <p className="sample-info"><Clock3 size={16}/>{["Pickup in 10 min","30 min · Pay at the salon",tasks.filter(Boolean).length+" of 2 complete"][i]}</p>
        </>}
        <button className="sample-action" disabled={i===2&&!tasks.every(Boolean)}
          onClick={()=>finish({...done,[i]:!done[i]})}>
          {done[i]?<>Edit details <RotateCcw size={18}/></>:<>{action} <ArrowRight size={20}/></>}
        </button>
      </div>
    </div>;
      })}
    </div>
    <nav aria-label="Sample app">{moments.map(({tab,icon:Icon},i)=>
      <button key={tab} aria-pressed={active===i} onClick={()=>navigate(i)}><Icon size={21}/>{tab}</button>)}</nav>
  </>;
}
