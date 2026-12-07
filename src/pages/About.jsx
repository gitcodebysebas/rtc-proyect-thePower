import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/About.css'

const STEPS = [
  {
    title: 'Calculas',
    text: 'Eliges cuánto enviar y el país. Ves la comisión y cuánto reciben antes de decidir.'
  },
  {
    title: 'Convertimos',
    text: 'Tus euros se calculan en la moneda de destino con la tasa de referencia de la API Frankfurter.'
  },
  {
    title: 'Reciben',
    text: 'Tu familia recibiría el dinero en su moneda. En esta demo la entrega es simulada.'
  }
]

const QUESTIONS = [
  {
    question: '¿Send2Latam envía dinero de verdad?',
    answer: 'No. Es un proyecto educativo y no mueve dinero.'
  },
  {
    question: '¿De dónde salen las tasas de cambio?',
    answer: 'De la API Frankfurter. Son tasas de referencia, no cotizaciones en tiempo real.'
  },
  {
    question: '¿Cuánto cuesta enviar?',
    answer: 'La demo usa una comisión de ejemplo de 1,99 € por envío.'
  },
  {
    question: '¿Dónde se guardan mis datos?',
    answer: 'Solo en tu navegador. Aun así, no uses una clave real.'
  }
]

function About() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className='about'>
      <h1>Enviar dinero a casa, sin letra pequeña</h1>
      <p>Send2Latam te muestra lo que cuesta un envío antes de hacerlo.</p>

      <h2>El viaje de tu dinero</h2>
      <ol className='timeline'>
        {STEPS.map((step, index) => (
          <li key={step.title}>
            <button
              type='button'
              aria-pressed={index === activeStep}
              onClick={() => setActiveStep(index)}
            >
              <span>{index + 1}</span>
              {step.title}
            </button>
          </li>
        ))}
      </ol>
      <p className='about-box' aria-live='polite'>
        {STEPS[activeStep].text}
      </p>

      <h2>Mi historia</h2>
      <p className='about-box'>
        Send2Latam es mi proyecto para poner en práctica React: rutas,
        formularios, contexto, hooks propios y consumo de una API.
      </p>

      <h2>Preguntas frecuentes</h2>
      {QUESTIONS.map(({ question, answer }) => (
        <details key={question} className='about-box'>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}

      <Link to='/' className='about-cta'>
        Calcular mi envío
      </Link>
    </section>
  )
}

export default About