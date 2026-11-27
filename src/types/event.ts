import moment, { Moment } from "moment/moment";

import { APIImage } from "@/types/image";
import { APIVenue } from "@/types/venue";

export type APIEvent = {
  id: string;
  v_id: string;
  url: string;
  title: string;
  desc: string;
  date: {
    s: string;
    e: string | undefined;
  };
  img: APIImage | undefined;
  notify: string | undefined;
  tickets_url: string | undefined;
  vk_url: string | undefined;
  vk_id: string | undefined;
  lineup: APIImage[] | undefined;
};

export type APIEventExtended = APIEvent & {
  venue: APIVenue | undefined;
  start: Moment;
  end: Moment | null;
  tickets_url_encoded: string | undefined;
};

export function canFavorite(apiEvent: APIEventExtended): boolean {
  return apiEvent.start.diff(moment(), "day") >= 2;
}

export function extend(apiEvent: APIEvent, venues: APIVenue[]): APIEventExtended {
  const e: APIEventExtended = apiEvent as APIEventExtended;

  e.venue = venues.find((venue: APIVenue): boolean => {
    return apiEvent.v_id === venue.id;
  });

  e.start = moment.unix(apiEvent.date.s);
  e.end = apiEvent.date.e ? moment.unix(apiEvent.date.e) : null;

  if (e.tickets_url) {
    const target = encodeURIComponent(btoa(e.tickets_url));
    const share = encodeURIComponent(btoa(`${e.url}?utm_source=android&utm_term=tickets`));

    e.tickets_url_encoded = `https://rock63.ru/sites/all/ticket.php?target=${target}&share=${share}`;
  }

  return e;
}
