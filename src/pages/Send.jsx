import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import { useAuth } from '../hooks/useAuth'
import { formatNumber } from '../utils/currencies'
import { getOrder, clearOrder, saveTransfer } from '../utils/storage'

function Send() {
    const [order] = useState(getOrder)
    const { user } = useAuth()
    const navigate = useNavigate()
    const { register, handleSubmit, formState: { errors } } = useForm()

    if (!user) return <Navigate to='/login' replace />
    if (!order) return <Navigate to='/' replace />

    const onSubmit = (recipient) => {
        saveTransfer(user.email, { id: Date.now(), ...order, ...recipient })
        clearOrder()
        navigate('/mis-envios')
    }

    return (
    <section>
            <h1>¿A quién le envías?</h1>

        <div className='card'>
            <p>Envías: {formatNumber(order.amount)} EUR</p>
            <p>Total con comisión: {formatNumber(order.total)} EUR</p>
            <p className='result'>
            Recibe: {formatNumber(order.received)} {order.currency}
            </p>
        </div>

        <p className='notice'>Es una demo: usa datos inventados.</p>

        <form className='card' onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField
            label='Nombre completo'
            error={errors.fullName}
            {...register('fullName', { required: 'Escribe el nombre' })}
        />
        <FormField
            label='Documento de identidad'
            error={errors.document}
            {...register('document', { required: 'Escribe el documento' })}
        />
        <FormField
            label='Teléfono'
            type='tel'
            error={errors.phone}
            {...register('phone', { required: 'Escribe el teléfono' })}
        />
        <FormField
            label='Número de cuenta'
            error={errors.account}
            {...register('account', { required: 'Escribe la cuenta' })}
        />
        <button type='submit'>Confirmar envío</button>
        </form>
    </section>
    )
}

export default Send