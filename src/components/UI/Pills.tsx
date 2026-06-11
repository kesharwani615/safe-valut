
export function Pending() {
    return (
        <div className='notHireBox'>
            <div className='hDot'></div>
            <div className='text'>Pending</div>
        </div>
    )
}

export function NotHired() {
    return (
        <div className='notHireBox'>
            <div className='hDot'></div>
            <div className='text'>Not Hired</div>
        </div>
    )
}

export function Completed() {
    return (
        <div className='completeBox'>
            <div className='cDot'></div>
            <div className='text'>Completed</div>
        </div>
    )
}


export function Active() {
    return (
        <div className='completeBox'>
            <div className='cDot'></div>
            <div className='text'>Active</div>
        </div>
    )
}

export function Paid() {
    return (
        <div className='completeBox'>
            <div className='cDot'></div>
            <div className='text'>Paid</div>
        </div>
    )
}