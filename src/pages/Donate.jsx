import { Link } from 'react-router-dom'
import Header from '../components/Header'
import './Donate.css'

export default function Donate() {
  return (
    <>
      <Header />
      <main className="donate-page">
        <section className="donate-hero">
          <h1>Support Haven Shelter</h1>
          <p className="donate-tagline">
            Your donation helps us care for rubber ducks, French bulldogs, and munchkin cats until they find their forever homes.
          </p>
        </section>
        <section className="donate-content">
          <p>
            Every gift goes toward food, vet care, and a safe place for our animals. We are a small shelter run by volunteers and rely on community support.
          </p>
          <form className="donate-form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="donate-amount">Amount</label>
            <select id="donate-amount">
              <option value="10">10 duckys</option>
              <option value="25">25 duckys</option>
              <option value="50">50 duckys</option>
              <option value="100">100 duckys</option>
              <option value="other">Other</option>
            </select>
            <label htmlFor="donate-email">Email</label>
            <input id="donate-email" type="email" placeholder="you@example.com" />
            <button type="submit" className="btn btn-primary">Donate</button>
          </form>
          <Link to="/" className="donate-back">Back to home</Link>
        </section>
      </main>
    </>
  )
}
