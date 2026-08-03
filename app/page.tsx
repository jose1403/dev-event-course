import React from 'react'
import ExploreBtn from "@/components/exploreBtn";
import EventCard from "@/components/EventCard";
import {events} from "@/lib/constants";
import {IEvent} from "@/database/event.model";
import {cacheLife} from "next/cache";

const BASE_URL= process.env.NEXT_PUBLIC_BASE_URL;

const Page = async () => {
    'use cache';
    cacheLife('hours')
    //const response = await fetch(`${BASE_URL}/api/events`);
    //const {events} = await response.json();
    return (



        <section>
            <h1 className="text-center">The hub for every dev <br/> Event You Can'n Miss</h1>
            <p className="text-center mt-5"> Hackathons, Meetups, and Conferences, All in One Place</p>

            <ExploreBtn/>
            <div className="mt-20 space-y-7">
                <h3>Featured Event</h3>
            </div>
            <ul className="events">
                {events && events.length > 0 && events.map((event: IEvent)=>(
                    <li key={event.title} className="list-none">
                        <EventCard {...event} /></li>
                ))}

            </ul>
        </section>
    )
}
export default Page
