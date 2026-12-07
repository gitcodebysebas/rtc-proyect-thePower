export const saveOrder = (order) =>
    sessionStorage.setItem('s2l_order', JSON.stringify(order))

export const getOrder = () =>
    JSON.parse(sessionStorage.getItem('s2l_order'))

export const clearOrder = () => sessionStorage.removeItem('s2l_order')

export const getTransfers = (email) =>
    JSON.parse(localStorage.getItem(`s2l_transfers_${email}`)) ?? []

export const saveTransfer = (email, transfer) =>
    localStorage.setItem(
        `s2l_transfers_${email}`,
        JSON.stringify([transfer, ...getTransfers(email)])
    )