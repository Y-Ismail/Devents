import EventCard from '@/components/EventCard'
import ExploreBtn from '@/components/ExploreBtn'
import { events } from '@/lib/constants'


const Home = () => {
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
        {events.map(event => (<li key={event.title}><EventCard {...event}/></li>))}
      </ul>
    </div>
    </section>
    
  )
}

export default Home
