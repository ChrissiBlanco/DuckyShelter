import { useState, useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import Header from '../components/Header'
import duckImage from '../assets/images/ducky.jpg'
import bulldogImage from '../assets/images/frenchie.jpg'
import catImage from '../assets/images/munshkin.jpg'

const VISIT_REASONS = [
  { id: 'adoption', label: 'Adoption visit – meet an animal you want to adopt' },
  { id: 'browse', label: 'General visit – browse and meet our residents' },
  { id: 'volunteer', label: 'Volunteer orientation – become a volunteer' },
  { id: 'other', label: 'Other (donation, inquiry, etc.)' },
]

const ANIMAL_DETAILS = {
  duck: {
    title: 'Rubber ducks',
    image: duckImage,
    short: 'Cheerful, bath-ready companions.',
    full: [
      'Our rubber ducks are perfect for kids and collectors. They never need feeding, just a little water and a good squeeze.',
      'We take in donated and found rubber ducks, clean them, and match them with new homes. Many come from bath-time retirements or duplicate collections.',
      'Adoption is free; we ask only that you promise to give your duck a good home (shelf, bath, or pond). We have classic yellows, seasonal designs, and rare finds.',
      'Care: No vet visits required. Occasional wipe-down recommended. Avoid direct sunlight to prevent fading. Not suitable for real waterfowl habitats.',
    ],
    adoptionNote: 'Walk-in adoption available. No appointment needed for rubber ducks.',
  },
  bulldog: {
    title: 'French bulldogs',
    image: bulldogImage,
    short: 'Loyal, compact, and full of personality.',
    full: [
      'Our French bulldogs are looking for patient families who can give them plenty of love and short, gentle walks. They thrive in moderate climates and prefer indoor living with access to a yard or regular potty breaks.',
      'We work with local rescues and owners who can no longer care for their dogs. All our bulldogs are vet-checked, neutered or spayed when appropriate, and assessed for temperament.',
      'French bulldogs can have breathing sensitivity and joint care needs. We will discuss any known health issues and recommend pet insurance. We do home checks for all dog adoptions.',
      'Ideal adopters: calm households, no very young children unless we have assessed the dog for that environment, and someone home enough to avoid long solo hours. Adoption fee applies to cover vet and care costs.',
    ],
    adoptionNote: 'We recommend booking an adoption visit so we can introduce you to compatible dogs.',
  },
  cat: {
    title: 'Munchkin cats',
    image: catImage,
    short: 'Short legs, big hearts.',
    full: [
      'Our munchkin cats are playful and affectionate. They may have small stature, but they have huge personalities and love to cuddle. They adapt well to apartments and get along with other pets when introduced slowly.',
      'Munchkins are a distinct breed; we take in surrenders and rescues and ensure each cat is healthy and socialized. They are known for their "bunny hop" run and love of climbing (with steps or ramps to help them reach high spots).',
      'We provide full health records and spay/neuter. We can advise on diet, scratching posts, and safe play. Some of our munchkins are fine as only cats; others prefer a feline friend.',
      'Adoption process: application, meet-and-greet, and adoption agreement. We may do a follow-up call to ensure a smooth transition. Adoption fee helps cover vaccinations and care.',
    ],
    adoptionNote: 'Book a visit to meet our munchkin cats and find your match.',
  },
}

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const [detailModal, setDetailModal] = useState(null)
  const [booking, setBooking] = useState({
    reason: '',
    date: '',
    time: '',
    name: '',
    email: '',
  })
  const [bookingSent, setBookingSent] = useState(false)
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    setBookingSent(true)
  }

  const openBookingDialog = (reasonId = '') => {
    setBooking((b) => ({ ...b, reason: reasonId }))
    setBookingDialogOpen(true)
  }

  const closeBookingDialog = () => {
    setBookingDialogOpen(false)
  }

  useEffect(() => {
    if (location.state?.openBooking) {
      openBookingDialog()
      navigate('/', { replace: true })
    }
  }, [])

  useEffect(() => {
    const anyModalOpen = detailModal !== null || bookingDialogOpen
    document.body.style.overflow = anyModalOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [detailModal, bookingDialogOpen])

  useEffect(() => {
    const hash = location.hash
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      const header = document.querySelector('.header')
      if (el && header) {
        const timeout = setTimeout(() => {
          const headerHeight = header.getBoundingClientRect().height
          const top = el.getBoundingClientRect().top + window.scrollY - headerHeight
          window.scrollTo({ top, behavior: 'smooth' })
        }, 0)
        return () => clearTimeout(timeout)
      }
    }
  }, [location.pathname, location.hash])

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Find your new friend</h1>
            <p className="hero-tagline">
              Rubber ducks, French bulldogs, and munchkin cats are waiting for a loving home.
            </p>
            <a href="#animals" className="btn btn-primary">Meet our animals</a>
          </div>
          <div className="hero-accent" aria-hidden="true" />
        </section>

        <section id="animals" className="animals">
          <h2 className="section-title">Our animals</h2>
          <p className="section-intro">
            Every one of our residents is looking for a safe place to call home. Click a category for more details.
          </p>

          <article
            className="animal-card animal-card--duck animal-card--clickable"
            onClick={() => setDetailModal('duck')}
          >
            <div className="animal-card__visual">
              <img src={ANIMAL_DETAILS.duck.image} alt="" className="animal-card__image" />
            </div>
            <div className="animal-card__content">
              <h3>Rubber ducks</h3>
              <p>
                Cheerful, bath-ready companions. Our rubber ducks are perfect for kids and collectors. They never need feeding, just a little water and a good squeeze.
              </p>
              <button type="button" className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); setDetailModal('duck'); }}>More details</button>
            </div>
          </article>

          <article
            className="animal-card animal-card--bulldog animal-card--clickable"
            onClick={() => setDetailModal('bulldog')}
          >
            <div className="animal-card__visual">
              <img src={ANIMAL_DETAILS.bulldog.image} alt="" className="animal-card__image" />
            </div>
            <div className="animal-card__content">
              <h3>French bulldogs</h3>
              <p>
                Loyal, compact, and full of personality. Our French bulldogs are looking for patient families who can give them plenty of love and short, gentle walks.
              </p>
              <button type="button" className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); setDetailModal('bulldog'); }}>More details</button>
            </div>
          </article>

          <article
            className="animal-card animal-card--cat animal-card--clickable"
            onClick={() => setDetailModal('cat')}
          >
            <div className="animal-card__visual">
              <img src={ANIMAL_DETAILS.cat.image} alt="" className="animal-card__image" />
            </div>
            <div className="animal-card__content">
              <h3>Munchkin cats</h3>
              <p>
                Short legs, big hearts. Our munchkin cats are playful and affectionate. They may have small stature, but they have huge personalities and love to cuddle.
              </p>
              <button type="button" className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); setDetailModal('cat'); }}>More details</button>
            </div>
          </article>
        </section>

        <section id="adoption" className="adoption">
          <div className="adoption-inner">
            <h2>Adoption</h2>
            <p>
              Ready to welcome a rubber duck, French bulldog, or munchkin cat into your home? We'll guide you through the process and help you find the right match. Book a visit to meet our animals in person.
            </p>
            <button type="button" className="btn btn-secondary" onClick={() => openBookingDialog('adoption')}>
              Book an adoption visit
            </button>
          </div>
        </section>

        <section id="volunteer" className="volunteer">
          <div className="volunteer-inner">
            <h2>Become a volunteer</h2>
            <p>
              Help us care for rubber ducks, French bulldogs, and munchkin cats. Volunteers assist with feeding, cleaning, socializing animals, and greeting visitors. No experience required—we provide training.
            </p>
            <ul className="volunteer-list">
              <li>Flexible shifts: mornings or afternoons, weekdays or weekends</li>
              <li>Orientation session before you start</li>
              <li>Minimum age 16 (or with guardian for younger volunteers)</li>
            </ul>
            <button type="button" className="btn btn-secondary" onClick={() => openBookingDialog('volunteer')}>
              Book a volunteer orientation
            </button>
          </div>
        </section>

        <section id="donate" className="donate-section">
          <div className="donate-section-inner">
            <h2>Donate</h2>
            <p>
              Your support helps us care for rubber ducks, French bulldogs, and munchkin cats. Every contribution goes toward food, vet care, and a safe place for our animals.
            </p>
            <Link to="/donate" className="btn btn-primary">Donate now</Link>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="contact-inner">
            <h2>Get in touch</h2>
            <p>Ready to adopt or have questions? Send us a message or book an appointment.</p>
            <button type="button" className="btn btn-secondary contact-book-btn" onClick={() => openBookingDialog()}>
              Book an appointment
            </button>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="Your name" />
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@example.com" />
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="4" placeholder="Tell us about yourself and which friend you're interested in..." />
              <button type="submit" className="btn btn-primary">Send message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Haven Shelter. Giving rubber ducks, French bulldogs, and munchkin cats a second chance.</p>
      </footer>

      {bookingDialogOpen && (
        <div
          className="modal-backdrop booking-dialog-backdrop"
          onClick={closeBookingDialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-dialog-title"
        >
          <div className="modal modal--booking" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={closeBookingDialog} aria-label="Close">×</button>
            <h2 id="booking-dialog-title" className="booking-dialog-title">Book an appointment</h2>
            <p className="booking-intro">Choose why you're visiting and pick a time that works for you.</p>
            {bookingSent ? (
              <div className="booking-success">
                <p>Thank you. We've received your booking request and will confirm by email shortly.</p>
                <button type="button" className="btn btn-secondary" onClick={closeBookingDialog}>Close</button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleBookingSubmit}>
                <fieldset className="booking-fieldset">
                  <legend>Why are you visiting?</legend>
                  {VISIT_REASONS.map(({ id, label }) => (
                    <label key={id} className="booking-radio">
                      <input
                        type="radio"
                        name="reason"
                        value={id}
                        checked={booking.reason === id}
                        onChange={(e) => setBooking((b) => ({ ...b, reason: e.target.value }))}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </fieldset>
                <div className="booking-row">
                  <label htmlFor="booking-date">Preferred date</label>
                  <input
                    id="booking-date"
                    type="date"
                    value={booking.date}
                    onChange={(e) => setBooking((b) => ({ ...b, date: e.target.value }))}
                    min={new Date().toISOString().slice(0, 10)}
                  />
                </div>
                <div className="booking-row">
                  <label htmlFor="booking-time">Preferred time</label>
                  <select
                    id="booking-time"
                    value={booking.time}
                    onChange={(e) => setBooking((b) => ({ ...b, time: e.target.value }))}
                  >
                    <option value="">Select time</option>
                    {['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="booking-row">
                  <label htmlFor="booking-name">Your name</label>
                  <input
                    id="booking-name"
                    type="text"
                    value={booking.name}
                    onChange={(e) => setBooking((b) => ({ ...b, name: e.target.value }))}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="booking-row">
                  <label htmlFor="booking-email">Email</label>
                  <input
                    id="booking-email"
                    type="email"
                    value={booking.email}
                    onChange={(e) => setBooking((b) => ({ ...b, email: e.target.value }))}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">Request appointment</button>
              </form>
            )}
          </div>
        </div>
      )}

      {detailModal && (
        <div
          className="modal-backdrop"
          onClick={() => setDetailModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="modal modal--detail" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setDetailModal(null)} aria-label="Close">×</button>
            {(() => {
              const data = ANIMAL_DETAILS[detailModal]
              return (
                <>
                  <div className="modal-detail-visual">
                    <img src={data.image} alt="" className="animal-card__image modal-detail-image" />
                  </div>
                  <h2 id="modal-title" className="modal-title">{data.title}</h2>
                  <div className="modal-body">
                    {data.full.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                    <p className="modal-adoption-note">{data.adoptionNote}</p>
                    <button type="button" className="btn btn-secondary" onClick={() => { setDetailModal(null); openBookingDialog('adoption'); }}>
                      Book a visit
                    </button>
                  </div>
                </>
              )
            })()}
          </div>
        </div>
      )}
    </>
  )
}
