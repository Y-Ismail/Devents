import EventCard from '@/components/EventCard'
import ExploreBtn from '@/components/ExploreBtn'
import { IEvent } from '@/database';
import { cacheLife } from 'next/cache';


const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const Home = async () => {
  'use cache'

  cacheLife('hours')
  const response = await fetch(`${BASE_URL}/api/events`)
  const {events} = await response.json()
  
  return (
    <section className="text-center">
      <h1 >
      The hub for every dev event you cant Miss
    </h1>
    <p className='mt-5'>Hackathons, Meetups and conference, All in one place</p>

    <ExploreBtn />

    <div className="mt-20 space-y-7">
      <h3>Featured events</h3>
      <ul className='events'>
        {events&& events.length>0 && events.map((event: IEvent) => (<li key={event.title}><EventCard {...event}/></li>))}
      </ul>
    </div>
    </section>
    
  )
}

export default Home
