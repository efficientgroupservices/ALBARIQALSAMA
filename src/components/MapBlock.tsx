"use client";

import { useState } from "react";
import { Icon } from "./Icon";

/** The map loads only on request, so Google receives nothing until the visitor asks for it. */
export function MapBlock({ url, place, exact }: { url: string | null; place: string; exact: boolean }) {
  const [show, setShow] = useState(false);
  const valid = url?.startsWith("https://www.google.com/maps/embed");

  if (valid && show) {
    return (
      <div className="map">
        <iframe src={url!} title={`Map showing ${place}`} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    );
  }
  return (
    <div className="map map--closed">
      <Icon name="pin" size={30} />
      <p>{place}</p>
      {valid ? (
        <>
          <button type="button" className="button button--outline" onClick={() => setShow(true)}>
            Show map
          </button>
          <small>The map is provided by Google and may set its own cookies.</small>
        </>
      ) : exact ? (
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`}
          className="button button--outline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
        </a>
      ) : (
        <span className="pending">Map appears once the business address is confirmed</span>
      )}
    </div>
  );
}
