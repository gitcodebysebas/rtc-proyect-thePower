import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import { useAuth } from '../hooks/useAuth'

function Login() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm()
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    if (await login(data)) {
      navigate('/mis-envios')
    } else {
      setError('root', { message: 'Correo o clave incorrectos' })
    }
  }

  return (
    <section>
      <h1>Iniciar sesión</h1>
      <form className='card' onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField
          label='Correo electrónico'
          type='email'
          error={errors.email}
          {...register('email', { required: 'Escribe tu correo' })}
        />
        <FormField
          label='Clave'
          type='password'
          error={errors.password}
          {...register('password', { required: 'Escribe tu clave' })}
        />
        {errors.root && <span className='error'>{errors.root.message}</span>}
        <button type='submit'>Entrar</button>
        <p>¿No tienes cuenta? <Link to='/registro'>Crear cuenta</Link></p>
      </form>
    </section>
  )
}

export default Login
