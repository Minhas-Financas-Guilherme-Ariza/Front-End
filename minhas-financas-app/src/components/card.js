import React from 'react'

function Card(props) {

    return (
        <div className='card md-3'>
            <h5 className='card-header' >{props.title}</h5>
            <div className='card-body'>{props.children}</div>
        </div>
    )
}
export default Card;