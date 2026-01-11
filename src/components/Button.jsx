import React from 'react';

const Button = ({text}) => {
  return (
    <div className='aa'>
        {/* この下にpropsを表示します */}
        {text}
        {/* この上にpropsを表示します */}
    </div>
  )
}

export default Button;