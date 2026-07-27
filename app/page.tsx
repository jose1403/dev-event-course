import React from 'react'
import ExploreBtn from "@/components/exploreBtn";
import EventCard from "@/components/EventCard";
import {events} from "@/lib/constants";


const Page = () => {
    return (



        <section>
            <h1 className="text-center">The hub for every dev <br/> Event You Can'n Miss</h1>
            <p className="text-center mt-5"> Hackathons, Meetups, and Conferences, All in One Place</p>

            <ExploreBtn/>
            <div className="mt-20 space-y-7">
                <h3>Featured Event</h3>
            </div>
            <ul className="events">
                {events.map((event)=>(
                    <li key={event.title}>
                        <EventCard {...event}/></li>
                ))}

            </ul>
        </section>
    )
}
export default Page
