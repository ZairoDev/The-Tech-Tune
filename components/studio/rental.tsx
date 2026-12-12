"use client";

import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { SITE } from "@/lib/site";
import { heroStill, listings, places, sampleMonth, stayRows, weekdays } from "./rental-content";
import { Reveal } from "./interactions";
import { StudioShell } from "./shell";
import { StudioShot } from "./shot";

const mailto = `${SITE.emailHref}?subject=Rental%20site%20with%20The%20Tech%20Tune&body=Hi%20The%20Tech%20Tune%2C%0A%0AI%E2%80%99d%20like%20a%20site%20for%20rental%20listings.%0A%0AWhat%20we%20rent%3A%0A`;

function monthDays(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const offset = (first + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  return { offset, count };
}

export default function RentalPage() {
  const [place, setPlace] = useState<(typeof places)[number]>("Anywhere");
  const [guests, setGuests] = useState(2);
  const [start, setStart] = useState<number | null>(null);
  const [end, setEnd] = useState<number | null>(null);
  const { offset, count } = useMemo(
    () => monthDays(sampleMonth.year, sampleMonth.month),
    [],
  );

  function pick(day: number) {
    if (start === null || end !== null) {
      setStart(day);
      setEnd(null);
      return;
    }
    if (day < start) {
      setEnd(start);
      setStart(day);
      return;
    }
    if (day === start) {
      setEnd(null);
      return;
    }
    setEnd(day);
  }

  const rangeLabel = start === null
    ? "Pick an arrival day."
    : end === null
      ? `${start} December, arrival only.`
      : `${start}–${end} December.`;

  return (
    <StudioShell className="stay-page" sharePath="/rental">
      <section className="stay-hero" aria-labelledby="stay-title">
        <StudioShot className="stay-hero-photo" still={heroStill} priority sizes="100vw" />
        <div className="studio-frame">
          <Reveal className="stay-hero-card">
            <p className="studio-hero-label"><span /> Stays</p>
            <h1 id="stay-title">A place to stay.<br />A page that asks.</h1>
            <p>Sites for rentals, with the listing, the dates and the enquiry in the same view a guest is already using.</p>
            <a className="studio-button studio-button-coral" href={mailto}>Plan a rental site <ArrowUpRight aria-hidden="true" size={19} /></a>
          </Reveal>
        </div>
      </section>

      <section className="stay-book" aria-label="Booking preview">
        <div className="studio-frame stay-book-grid">
          <label>
            Place
            <select value={place} onChange={(event) => setPlace(event.target.value as (typeof places)[number])}>
              {places.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
          <p className="stay-book-range">
            <span>Dates</span>
            <strong>{rangeLabel}</strong>
          </p>
          <label>
            Guests
            <input
              type="number"
              min={1}
              max={12}
              inputMode="numeric"
              value={guests}
              onChange={(event) => setGuests(Math.min(12, Math.max(1, Number(event.target.value) || 1)))}
            />
          </label>
          <a className="studio-text-link stay-book-jump" href="#calendar">Open the calendar <ArrowUpRight aria-hidden="true" size={16} /></a>
        </div>
        <p className="studio-frame stay-book-note">A preview of the booking path. It does not reserve a stay. {guests} {guests === 1 ? "guest" : "guests"} selected.</p>
      </section>

      <section className="stay-listings studio-section" aria-labelledby="stay-listings-title">
        <div className="studio-frame">
          <div className="studio-section-intro">
            <h2 id="stay-listings-title">Listings,<br />not a brochure.</h2>
            <p>Change the place above. The matching work stays in view. These are projects we have shipped.</p>
          </div>
          <div className="stay-listing-grid">
            {listings.map((listing) => {
              const matched = listing.match.includes(place);
              return (
                <article key={listing.id} className={matched ? "is-match" : undefined} aria-current={matched ? "true" : undefined}>
                  <StudioShot className="stay-listing-photo" still={listing.still} sizes="(min-width: 760px) 40vw, 100vw" />
                  <div className="stay-listing-meta">
                    <p>{listing.place}</p>
                    <h3>{listing.name}</h3>
                    <p>{listing.note}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="calendar" className="stay-calendar studio-section" aria-labelledby="stay-calendar-title">
        <div className="studio-frame stay-calendar-grid">
          <div>
            <h2 id="stay-calendar-title">December,<br />as a sample.</h2>
            <p>Pick a range. Arrival is ink, the nights between are lime. Nothing here is booked.</p>
          </div>
          <div>
            <p className="stay-calendar-label">{sampleMonth.label}</p>
            <div className="stay-cal" role="grid" aria-label={sampleMonth.label}>
              {weekdays.map((day) => <span key={day} role="columnheader">{day}</span>)}
              {Array.from({ length: offset }, (_, index) => <span key={`empty-${index}`} />)}
              {Array.from({ length: count }, (_, index) => {
                const day = index + 1;
                const isStart = day === start;
                const isEnd = day === end;
                const inRange = start !== null && end !== null && day > start && day < end;
                return (
                  <button
                    key={day}
                    type="button"
                    role="gridcell"
                    aria-selected={isStart || isEnd || inRange}
                    aria-label={`${day} December 2026`}
                    className={isStart || isEnd ? "is-edge" : inRange ? "is-in" : undefined}
                    onClick={() => pick(day)}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="stay-notes studio-section" aria-labelledby="stay-notes-title">
        <div className="studio-frame">
          <h2 id="stay-notes-title" className="studio-sr">How a rental site is shaped</h2>
          <dl>
            {stayRows.map((row) => (
              <div key={row.title}>
                <dt>{row.title}</dt>
                <dd>{row.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="stay-close studio-section" aria-labelledby="stay-close-title">
        <div className="studio-frame">
          <h2 id="stay-close-title">Tell us<br />what you rent.</h2>
          <p>Listings, enquiries, and the desk your team already wishes it had.</p>
          <a className="studio-button studio-button-coral" href={mailto}>Plan a rental site <ArrowUpRight aria-hidden="true" size={19} /></a>
        </div>
      </section>
    </StudioShell>
  );
}
