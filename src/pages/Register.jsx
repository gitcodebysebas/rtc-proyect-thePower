import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import { useAuth } from '../hooks/useAuth'

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()
  const { register: createAccount } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    await createAccount(data)
    navigate('/mis-envios')
  }

  return (
    <section>
      <h1>Crear cuenta</h1>
      <p className='notice'>Es una demo: no uses una clave real.</p>
      <form className='card' onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField
          label='Nombre'
          error={errors.name}
          {...register('name', { required: 'Escribe tu nombre' })}
        />
        <FormField
          label='Correo electrónico'
          type='email'
          error={errors.email}
          {...register('email', {
            required: 'Escribe tu correo',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Correo no válido' }
          })}
        />
        <FormField
          label='Crear clave'
          type='password'
          error={errors.password}
          {...register('password', {
            required: 'Crea una clave',
            minLength: { value: 6, message: 'Mínimo 6 caracteres' }
          })}
        />
        <label className='check'>
          <input
            type='checkbox'
            {...register('terms', { required: 'Debes aceptar los términos' })}
          />
          Acepto los términos y condiciones
        </label>
        {errors.terms && <span className='error'>{errors.terms.message}</span>}
        <button type='submit'>Crear cuenta</button>
        <p>¿Ya tienes cuenta? <Link to='/login'>Inicia sesión</Link></p>
      </form>
    </section>
  )
}

export default Register
